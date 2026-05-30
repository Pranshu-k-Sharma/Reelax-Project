import './SelectField.css';

/**
 * @param {object} props Select props.
 * @param {string} props.id Field id.
 * @param {string} props.label Field label.
 * @param {string} props.value Current value.
 * @param {(event: React.ChangeEvent<HTMLSelectElement>) => void} props.onChange Change handler.
 * @param {Array<{value: string, label: string}>} props.options Select options.
 * @param {string} [props.placeholder]
 * @param {boolean} [props.disabled]
 * @param {string} [props.errorMessage]
 */
export default function SelectField({
  id,
  label,
  value,
  onChange,
  options,
  placeholder = 'Select an option',
  disabled = false,
  className = '',
  errorMessage = '',
  ...rest
}) {
  const hasError = Boolean(errorMessage);

  return (
    <div className={`field ${hasError ? 'field--invalid' : ''} ${className}`.trim()}>
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      <select
        id={id}
        className="field__select"
        value={value}
        onChange={onChange}
        disabled={disabled}
        aria-invalid={hasError || undefined}
        aria-describedby={hasError ? `${id}-error` : undefined}
        {...rest}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {hasError ? (
        <p className="field__error" id={`${id}-error`} role="alert">
          {errorMessage}
        </p>
      ) : null}
    </div>
  );
}