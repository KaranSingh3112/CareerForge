function FormField({ label, name, error, ...inputProps }) {
  return (
    <div className="mt-4">
      <label htmlFor={name} className="block font-medium">{label}</label>
      <input
        id={name}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className="mt-1 w-full rounded-lg border border-accent/30 bg-white px-4 py-2"
        {...inputProps}
      />
      {error && (
        <p id={`${name}-error`} className="mt-1 text-sm text-accent">{error}</p>
      )}
    </div>
  );
}

export default FormField;