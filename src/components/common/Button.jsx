import './Button.css';

/**
 * @param {object} props Button props.
 * @param {React.ReactNode} props.children Button content.
 * @param {'button'|'submit'|'reset'} [props.type]
 * @param {'primary'|'secondary'|'outline'|'orange'|'ghost'|'link'} [props.variant]
 * @param {boolean} [props.fullWidth]
 * @param {boolean} [props.iconOnly]
 * @param {React.ReactNode} [props.iconLeft]
 */
export default function Button({
  children,
  type = 'button',
  variant = 'primary',
  fullWidth = false,
  iconOnly = false,
  iconLeft,
  className = '',
  ...rest
}) {
  const classes = ['button', `button--${variant}`];

  if (fullWidth) classes.push('button--full');
  if (iconOnly) classes.push('button--icon-only');
  if (className) classes.push(className);

  return (
    <button type={type} className={classes.join(' ')} {...rest}>
      {iconLeft ? <span className="button__icon" aria-hidden="true">{iconLeft}</span> : null}
      {!iconOnly ? <span className="button__label">{children}</span> : null}
    </button>
  );
}