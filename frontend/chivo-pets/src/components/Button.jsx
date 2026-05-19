function Button({ text, icon, onClick, type = "button", className = "btn-success" }) {
  return (
    <button type={type} onClick={onClick} className={`btn ${className}`}>
      {icon && <i className={`bi ${icon} me-2`} />}
      {text}
    </button>
  );
}

export default Button;
