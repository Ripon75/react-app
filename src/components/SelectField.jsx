const SelectField = ({label, options = [], placeholder, className = "", ...props}) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
        {label}
      </label>

      <select
        {...props}
        className={`w-full px-4 py-2 border border-gray-300 dark:border-dark-700 rounded-lg text-sm bg-white dark:bg-dark-900 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white ${className}`}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectField;