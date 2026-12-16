const Field = ({ label, hint, htmlFor, optional, className = "", children }) => (
  <div className={`field ${className}`}>
    <label htmlFor={htmlFor}>
      {label}
      {optional && <span className="field__opt">Optional</span>}
    </label>
    {children}
    {hint && <div className="field__hint">{hint}</div>}
  </div>
);

export default Field;
