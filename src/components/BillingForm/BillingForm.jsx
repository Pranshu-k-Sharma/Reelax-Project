import { useMemo, useState } from 'react';
import Button from '../common/Button';
import InputField from '../common/InputField';
import SelectField from '../common/SelectField';
import { INDIAN_STATES, getCitiesForState } from '../../data/indiaLocations';
import './BillingForm.css';

const initialState = {
  companyName: '',
  email: '',
  gstNumber: '',
  panNumber: '',
  premise: '',
  street: '',
  state: '',
  city: '',
  country: 'India',
  pinCode: '',
};

function getTouchedDefaults() {
  return {
    companyName: false,
    email: false,
    gstNumber: false,
    panNumber: false,
    premise: false,
    street: false,
    state: false,
    city: false,
    country: false,
    pinCode: false,
  };
}

function validateField(name, value, formState) {
  const trimmedValue = String(value ?? '').trim();

  switch (name) {
    case 'companyName':
      return trimmedValue ? '' : 'Company name is required.';
    case 'email':
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValue) ? '' : 'Enter a valid email address.';
    case 'premise':
      return trimmedValue ? '' : 'Premise or house number is required.';
    case 'street':
      return trimmedValue ? '' : 'Street is required.';
    case 'state':
      return trimmedValue ? '' : 'Please select a state.';
    case 'city':
      return trimmedValue ? '' : 'Please select a city.';
    case 'pinCode':
      return /^[1-9][0-9]{5}$/.test(trimmedValue) ? '' : 'Enter a valid 6-digit pin code.';
    case 'country':
      return formState.country ? '' : 'Country is required.';
    default:
      return '';
  }
}

function validateForm(formState) {
  return ['companyName', 'email', 'premise', 'street', 'state', 'city', 'pinCode']
    .reduce((accumulator, field) => {
      const errorMessage = validateField(field, formState[field], formState);
      if (errorMessage) accumulator[field] = errorMessage;
      return accumulator;
    }, {});
}

export default function BillingForm({ onSubmit, onCancel }) {
  const [formState, setFormState] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState(getTouchedDefaults());
  const [submitAttempted, setSubmitAttempted] = useState(false);

  const cityOptions = useMemo(
    () => getCitiesForState(formState.state).map((city) => ({ value: city, label: city })),
    [formState.state],
  );

  function updateField(field) {
    return (event) => {
      const value = event.target.value;

      setFormState((current) => {
        const nextState = {
          ...current,
          [field]: value,
          ...(field === 'state' ? { city: '' } : null),
        };

        if (field === 'state') {
          setErrors((currentErrors) => ({
            ...currentErrors,
            state: validateField('state', value, nextState),
            city: validateField('city', '', nextState),
          }));
        } else if (touched[field] || submitAttempted) {
          setErrors((currentErrors) => ({
            ...currentErrors,
            [field]: validateField(field, value, nextState),
          }));
        }

        return nextState;
      });
    };
  }

  function handleBlur(field) {
    return () => {
      setTouched((current) => ({ ...current, [field]: true }));
      setErrors((currentErrors) => ({
        ...currentErrors,
        [field]: validateField(field, formState[field], formState),
      }));
    };
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateForm(formState);

    setSubmitAttempted(true);
    setTouched(getTouchedDefaults());
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0 && typeof onSubmit === 'function') {
      onSubmit(formState);
    }
  }

  function handleCancel() {
    setFormState(initialState);
    setErrors({});
    setTouched(getTouchedDefaults());
    setSubmitAttempted(false);

    if (typeof onCancel === 'function') {
      onCancel();
    }
  }

  function shouldShowError(field) {
    return Boolean(errors[field] && (touched[field] || submitAttempted));
  }

  return (
    <section className="billing-card" aria-labelledby="billing-title">
      <form className="billing-form" onSubmit={handleSubmit} noValidate>
        <header className="billing-form__header">
          <div className="billing-form__eyebrow">Checkout details</div>
          <h1 id="billing-title" className="billing-form__title">Review your details</h1>
          <h2 className="billing-form__section-title">Billing Information</h2>
          <p className="billing-form__subtitle">Complete the required fields to save billing details and continue to payment.</p>
        </header>

        <div className="billing-form__grid">
          <InputField id="companyName" label="Company Name" value={formState.companyName} onChange={updateField('companyName')} onBlur={handleBlur('companyName')} placeholder="Enter company name" errorMessage={shouldShowError('companyName') ? errors.companyName : ''} />
          <InputField id="email" label="Email" type="email" value={formState.email} onChange={updateField('email')} onBlur={handleBlur('email')} placeholder="name@company.com" errorMessage={shouldShowError('email') ? errors.email : ''} />
          <InputField id="gstNumber" label="GST Number (Optional)" value={formState.gstNumber} onChange={updateField('gstNumber')} onBlur={handleBlur('gstNumber')} placeholder="Enter GST number" />
          <InputField id="panNumber" label="PAN Number (Optional)" value={formState.panNumber} onChange={updateField('panNumber')} onBlur={handleBlur('panNumber')} placeholder="Enter PAN number" />
          <InputField id="premise" label="Premise/House no." value={formState.premise} onChange={updateField('premise')} onBlur={handleBlur('premise')} placeholder="House / flat number" errorMessage={shouldShowError('premise') ? errors.premise : ''} />
          <InputField id="street" label="Street" value={formState.street} onChange={updateField('street')} onBlur={handleBlur('street')} placeholder="Street name" errorMessage={shouldShowError('street') ? errors.street : ''} />
          <SelectField id="state" label="State" value={formState.state} onChange={updateField('state')} onBlur={handleBlur('state')} options={INDIAN_STATES.map((state) => ({ value: state, label: state }))} placeholder="Select state" errorMessage={shouldShowError('state') ? errors.state : ''} />
          <SelectField id="city" label="City" value={formState.city} onChange={updateField('city')} onBlur={handleBlur('city')} options={cityOptions} placeholder={formState.state ? 'Select city' : 'Select state first'} disabled={!formState.state} errorMessage={shouldShowError('city') ? errors.city : ''} />
          <InputField id="country" label="Country" value={formState.country} onChange={updateField('country')} onBlur={handleBlur('country')} disabled />
          <InputField id="pinCode" label="Pin Code" inputMode="numeric" value={formState.pinCode} onChange={updateField('pinCode')} onBlur={handleBlur('pinCode')} placeholder="Enter pin code" errorMessage={shouldShowError('pinCode') ? errors.pinCode : ''} />
        </div>

        <div className="billing-form__footer-divider" aria-hidden="true" />

        <div className="billing-form__actions">
          <Button type="button" variant="secondary" onClick={handleCancel}>Cancel</Button>
          <Button type="submit" variant="primary">Save Details</Button>
        </div>
      </form>
    </section>
  );
}