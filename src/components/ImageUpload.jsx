import { useRef } from 'react';

const ImageUpload = ({
    label,
    accept = 'image/*',
    helperText = 'PNG, JPG, GIF up to 2MB',
    previewUrl,
    onChange,
    className = '',
}) => {
    const inputRef = useRef(null);

    const handleClick = () => {
        inputRef.current?.click();
    };

    const handleChange = (event) => {
        const file = event.target.files?.[0];

        if (file && onChange) {
            onChange(file);
        }
    };

    return (
        <div>
            {label && (
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {label}
                </label>
            )}

            <input
                ref={inputRef}
                type="file"
                accept={accept}
                className="hidden"
                onChange={handleChange}
            />

            {previewUrl ? (
                <div className="mb-3 flex items-center gap-4">
                    <img
                        src={previewUrl}
                        alt="Preview"
                        className="h-20 w-20 rounded-lg object-cover border border-gray-200 dark:border-dark-600"
                    />
                    <button
                        type="button"
                        onClick={handleClick}
                        className="text-sm font-medium text-primary-600 hover:text-primary-500 dark:text-primary-400"
                    >
                        Change image
                    </button>
                </div>
            ) : (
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

                        <p className="text-xs text-gray-500">{helperText}</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ImageUpload;
