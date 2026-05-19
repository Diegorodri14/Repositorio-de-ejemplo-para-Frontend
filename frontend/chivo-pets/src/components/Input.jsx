function Input({ type = "text", name, placeholder, value, onChange, label, as = "input" }) {
  const Control = as;

  return (
    <label className="form-label w-100">
      {label && <span>{label}</span>}
      <Control
        className="form-control"
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </label>
  );
}

export default Input;
