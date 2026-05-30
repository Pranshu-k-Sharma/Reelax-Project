import './InputField.css';

/**
 * @param {object} props Input props.
 * @param {string} props.id Field id.
 * @param {string} props.label Field label.
 * @param {string} props.value Current value.
 * @param {(event: React.ChangeEvent<HTMLInputElement>) => void} props.onChange Change handler.
 * @param {string} [props.type]
 * @param {string} [props.placeholder]
 * @param {boolean} [props.disabled]
 * @param {string} [props.className]
 * @param {boolean} [props.hideLabel]
 * @param {string} [props.errorMessage]
 * @param {React.ReactNode} [props.iconLeft]
 */
export default function InputField({
  id,
  label,
  value,
  onChange,
  type = 'text',
  placeholder = '',
  disabled = false,
  className = '',
  hideLabel = false,
  errorMessage = '',
  iconLeft,
  ...rest
}) {
  const hasError = Boolean(errorMessage);

  return (
    <div className={`field ${hasError ? 'field--invalid' : ''} ${className}`.trim()}>
      <label className={`field__label ${hideLabel ? 'field__label--sr-only' : ''}`.trim()} htmlFor={id}>
        {label}
      </label>
      <div className="field__control">
        {iconLeft ? <span className="field__icon" aria-hidden="true">{iconLeft}</span> : null}
        <input
          id={id}
          className={`field__input ${iconLeft ? 'field__input--with-icon' : ''}`.trim()}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          aria-describedby={hasError ? `${id}-error` : undefined}
          {...rest}
        />
      </div>
      {hasError ? (
        <p className="field__error" id={`${id}-error`} role="alert">
          {errorMessage}
        </p>
      ) : null}
    </div>
  );
}