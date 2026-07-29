import { useRef } from "react";

const ImageUpload = ({label, accept = "image/*", helperText = "PNG, JPG, GIF up to 2MB", onChange, className = ""}) => {
  const inputRef = useRef(null);

  const handleClick = () => {
    inputRef.current.click();
  };

  const handleChange = (e) => {
    const file = e.target.files[0];

    if (file && onChange) {
      onChange(file);
    }
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
        {label}
      </label>

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={handleChange}
      />

      <div
        onClick={handleClick}
        className={`mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 dark:border-dark-600 border-dashed rounded-lg hover:border-primary-500 transition-colors cursor-pointer ${className}`}
      >
        <div className="space-y-1 text-center">
          <i className="ph ph-upload-simple text-3xl text-gray-400 mb-2"></i>

          <div className="flex text-sm text-gray-600 dark:text-gray-400 justify-center">
            <span className="text-primary-600 hover:text-primary-500 font-semibold">
              Upload a file
            </span>
            <p className="pl-1">or drag and drop</p>
          </div>

          <p className="text-xs text-gray-500">
            {helperText}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ImageUpload;