export function FormInput({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
  error,
  icon,
  ...props
}) {
  return (
    <div>
      <label htmlFor={name} className="flex items-center gap-2 text-sm font-semibold mb-2.5" style={{ color: 'var(--color-text-secondary)' }}>
        {label}
        {required && <span className="text-red-400">*</span>}
      </label>
      <div className="relative group">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none group-focus-within:text-indigo-400 transition-colors" style={{ color: 'var(--color-text-muted)' }}>
            {icon}
          </div>
        )}
        <input
          type={type}
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full px-5 py-3.5 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all ${
            icon ? 'pl-12' : ''
          } ${error ? 'border-red-500/50 focus:ring-red-500/50' : 'hover:border-opacity-80'}`}
          style={{
            backgroundColor: 'var(--form-bg)',
            color: 'var(--form-text)',
            borderColor: error ? '#ef4444' : 'var(--form-border)',
            borderWidth: '1px',
            borderStyle: 'solid'
          }}
          {...props}
        />
      </div>
      {error && <p className="mt-2 text-sm text-red-400 flex items-center gap-1.5">
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
        {error}
      </p>}
    </div>
  );
}

export function FormSelect({
  label,
  name,
  value,
  onChange,
  options,
  placeholder = 'Select an option',
  required = false,
  error,
  ...props
}) {
  return (
    <div>
      <label htmlFor={name} className="flex items-center gap-2 text-sm font-semibold mb-2.5" style={{ color: 'var(--color-text-secondary)' }}>
        {label}
        {required && <span className="text-red-400">*</span>}
      </label>
      <div className="relative">
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          className="w-full px-5 py-3.5 rounded-xl appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all font-medium hover:border-opacity-80"
          style={{
            backgroundColor: 'var(--form-bg)',
            color: value ? 'var(--form-text)' : 'var(--form-placeholder)',
            borderColor: error ? '#ef4444' : 'var(--form-border)',
            borderWidth: '1px',
            borderStyle: 'solid'
          }}
          {...props}
        >
          <option value="" style={{ backgroundColor: 'var(--color-bg-secondary)', color: 'var(--form-placeholder)' }}>
            {placeholder}
          </option>
          {options.map((option) => (
            <option
              key={option.value || option.id || option}
              value={option.value || option.id || option}
              style={{ backgroundColor: 'var(--color-bg-secondary)', color: 'var(--form-text)' }}
            >
              {option.label || option.name || option}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none" style={{ color: 'var(--color-text-tertiary)' }}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      {error && <p className="mt-2 text-sm text-red-400 flex items-center gap-1.5">
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
        {error}
      </p>}
    </div>
  );
}

export function FormTextarea({
  label,
  name,
  value,
  onChange,
  placeholder,
  required = false,
  error,
  rows = 4,
  ...props
}) {
  return (
    <div>
      <label htmlFor={name} className="flex items-center gap-2 text-sm font-semibold mb-2.5" style={{ color: 'var(--color-text-secondary)' }}>
        {label}
        {required && <span className="text-red-400">*</span>}
      </label>
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        className="w-full px-5 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all resize-none font-medium hover:border-opacity-80"
        style={{
          backgroundColor: 'var(--form-bg)',
          color: 'var(--form-text)',
          borderColor: error ? '#ef4444' : 'var(--form-border)',
          borderWidth: '1px',
          borderStyle: 'solid'
        }}
        {...props}
      />
      {error && <p className="mt-2 text-sm text-red-400 flex items-center gap-1.5">
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
        {error}
      </p>}
    </div>
  );
}

export function FormCheckboxGroup({
  label,
  name,
  options,
  selectedValues = [],
  onChange,
}) {
  const handleChange = (optionId) => {
    const newValues = selectedValues.includes(optionId)
      ? selectedValues.filter((v) => v !== optionId)
      : [...selectedValues, optionId];
    onChange({ target: { name, value: newValues } });
  };

  return (
    <div>
      <label className="block text-sm font-semibold mb-4" style={{ color: 'var(--color-text-secondary)' }}>{label}</label>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
        {options.map((option) => (
          <label
            key={option.id}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-xl cursor-pointer transition-all border ${
              selectedValues.includes(option.id)
                ? 'bg-indigo-500/20 border-indigo-500/50'
                : 'hover:bg-white/5'
            }`}
            style={{
              backgroundColor: selectedValues.includes(option.id) ? undefined : 'var(--color-bg-interactive)',
              borderColor: selectedValues.includes(option.id) ? undefined : 'var(--color-border)'
            }}
          >
            <input
              type="checkbox"
              checked={selectedValues.includes(option.id)}
              onChange={() => handleChange(option.id)}
              className="sr-only"
            />
            <div
              className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all shrink-0 ${
                selectedValues.includes(option.id)
                  ? 'bg-gradient-to-br from-indigo-500 to-purple-500 border-transparent'
                  : ''
              }`}
              style={{
                borderColor: selectedValues.includes(option.id) ? undefined : 'var(--color-border)'
              }}
            >
              {selectedValues.includes(option.id) && (
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
            </div>
            <span className="text-sm font-medium" style={{ color: 'var(--color-text-secondary)' }}>{option.name}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
