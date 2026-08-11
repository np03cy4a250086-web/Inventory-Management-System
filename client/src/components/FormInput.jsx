export default function FormInput({
  label,
  name,
  type = 'text',
  value,
  onChange,
  error,
  as = 'input',
  children,
  ...rest
}) {
  const fieldClass = `form-${as === 'select' ? 'select' : as === 'textarea' ? 'textarea' : 'input'}${
    error ? ' has-error' : ''
  }`;

  return (
    <div className="form-group">
      {label && (
        <label className="form-label" htmlFor={name}>
          {label}
        </label>
      )}
      {as === 'select' ? (
        <select id={name} name={name} value={value} onChange={onChange} className={fieldClass} {...rest}>
          {children}
        </select>
      ) : as === 'textarea' ? (
        <textarea id={name} name={name} value={value} onChange={onChange} className={fieldClass} {...rest} />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          className={fieldClass}
          {...rest}
        />
      )}
      {error && <div className="form-error">{error}</div>}
    </div>
  );
}
