import Navbar from '../components/Navbar/Navbar';
import BillingForm from '../components/BillingForm/BillingForm';
import OrderSummary from '../components/OrderSummary/OrderSummary';
import { useState } from 'react';
import { formatCurrency } from '../utils/formatCurrency';
import './CheckoutPage.css';

export default function CheckoutPage() {
  const [statusMessage, setStatusMessage] = useState('');

  function handleBillingSubmit(formState) {
    setStatusMessage(`Billing details saved for ${formState.companyName || 'your account'}.`);
  }

  function handleBillingCancel() {
    setStatusMessage('Billing form reset.');
  }

  function handleProceedToPayment(summary) {
    setStatusMessage(`Proceeding to payment for ₹${formatCurrency(summary.total)}.`);
  }

  function handleUpgradePlan() {
    setStatusMessage('Opening the Growth Plan upgrade flow.');
  }

  function handleMyProfile() {
    setStatusMessage('Opening My Profile.');
  }

  return (
    <div className="checkout-page">
      <Navbar onMyProfile={handleMyProfile} />
      <main className="checkout-page__main">
        <a className="checkout-page__back-link" href="/" onClick={(event) => event.preventDefault()}>
          ← Back to plans
        </a>

        {statusMessage ? <div className="checkout-page__status" role="status">{statusMessage}</div> : null}

        <div className="checkout-page__layout">
          <BillingForm onSubmit={handleBillingSubmit} onCancel={handleBillingCancel} />
          <OrderSummary onProceed={handleProceedToPayment} onUpgradePlan={handleUpgradePlan} />
        </div>
      </main>
    </div>
  );
}