import { WarningCircle, X } from '@phosphor-icons/react';

const ConfirmDialog = ({
    open,
    title = 'Are you sure?',
    message,
    confirmLabel = 'Confirm',
    cancelLabel = 'Cancel',
    error,
    isLoading = false,
    onConfirm,
    onCancel,
}) => {
    if (!open) {
        return null;
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <button
                type="button"
                aria-label="Close dialog"
                onClick={onCancel}
                disabled={isLoading}
                className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm"
            />

            <div
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="confirm-dialog-title"
                aria-describedby="confirm-dialog-message"
                className="relative bg-white dark:bg-dark-800 rounded-2xl text-left overflow-hidden shadow-xl w-full max-w-md"
            >
                <div className="px-6 py-5">
                    <div className="flex items-start gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30">
                            <WarningCircle size={24} className="text-red-600 dark:text-red-400" weight="fill" />
                        </div>

                        <div className="flex-1">
                            <div className="flex items-start justify-between gap-3">
                                <h3 id="confirm-dialog-title" className="text-lg font-medium text-gray-900 dark:text-white">
                                    {title}
                                </h3>
                                <button
                                    type="button"
                                    onClick={onCancel}
                                    disabled={isLoading}
                                    className="text-gray-400 hover:text-gray-500 focus:outline-none disabled:opacity-50"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <p id="confirm-dialog-message" className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                                {message}
                            </p>

                            {error && (
                                <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
                                    {error}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="px-6 py-4 border-t border-gray-200 dark:border-dark-700 flex justify-end gap-3 bg-gray-50 dark:bg-dark-800/50">
                    <button
                        type="button"
                        onClick={onCancel}
                        disabled={isLoading}
                        className="px-4 py-2 bg-white dark:bg-dark-700 border border-gray-300 dark:border-dark-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-dark-600 transition-colors disabled:opacity-50"
                    >
                        {cancelLabel}
                    </button>
                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={isLoading}
                        className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium shadow-sm transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {isLoading ? 'Deleting...' : confirmLabel}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmDialog;
