// Satu baris form: label + input/select + pesan error. `form` = hasil useForm().
export default function Field({ form, name, label, as = 'input', children, ...rest }) {
  const error = form.errorOf(name)
  const value = form.getIn(form.values, name)
  const props = {
    id: name,
    name,
    value: value ?? '',
    onChange: form.handleChange,
    onBlur: form.handleBlur,
    className: error ? 'invalid' : '',
    'aria-invalid': !!error,
    ...rest,
  }
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      {as === 'select' ? <select {...props}>{children}</select> : <input {...props} />}
      {error && <small className="err">{error}</small>}
    </div>
  )
}
