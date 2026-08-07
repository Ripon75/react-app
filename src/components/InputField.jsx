const InputField = ({label, placeholder, className = "", type = "text", value, onChange, name, ...props}) => {
  return (
    <div>
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          {label}
        </label>
      )}

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full px-4 py-2 border border-gray-300 dark:border-dark-700 rounded-lg text-sm bg-white dark:bg-dark-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:text-white ${className}`}
        {...props}
      />
    </div>
  );
};

export default InputField;