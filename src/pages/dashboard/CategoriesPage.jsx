import { useState } from 'react';
import { PencilSimple, Plus, Trash, X } from '@phosphor-icons/react';
import ConfirmDialog from '../../components/ConfirmDialog';
import InputField from '../../components/InputField';
import ImageUpload from '../../components/ImageUpload';
import { useCategories } from '../../hooks/useCategories';

const statusStyles = {
    active: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400',
    inactive: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
};

const CategoriesPage = () => {
    const {
        categories,
        meta,
        page,
        setPage,
        isLoading,
        error,
        createCategory,
        updateCategory,
        removeCategory,
        fetchCategory,
    } = useCategories();

    const [modalOpen, setModalOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState(null);
    const [name, setName] = useState('');
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [formError, setFormError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isFetchingCategory, setIsFetchingCategory] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [deleteError, setDeleteError] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    const resetImageState = () => {
        if (imagePreview?.startsWith('blob:')) {
            URL.revokeObjectURL(imagePreview);
        }

        setImageFile(null);
        setImagePreview(null);
    };

    const openAddModal = () => {
        setEditingCategory(null);
        setName('');
        resetImageState();
        setFormError('');
        setModalOpen(true);
    };

    const openEditModal = async (category) => {
        setFormError('');
        resetImageState();
        setModalOpen(true);
        setIsFetchingCategory(true);

        try {
            const freshCategory = await fetchCategory(category.id);
            setEditingCategory(freshCategory);
            setName(freshCategory.name ?? '');
            setImagePreview(freshCategory.image ?? null);
        } catch (err) {
            setFormError(err.message || 'Failed to load category');
            setEditingCategory(category);
            setName(category.name ?? '');
            setImagePreview(category.image ?? null);
        } finally {
            setIsFetchingCategory(false);
        }
    };

    const closeModal = (force = false) => {
        if (isSubmitting && !force) {
            return;
        }

        setModalOpen(false);
        setEditingCategory(null);
        setName('');
        resetImageState();
        setFormError('');
    };

    const handleImageChange = (file) => {
        if (imagePreview?.startsWith('blob:')) {
            URL.revokeObjectURL(imagePreview);
        }

        setImageFile(file);
        setImagePreview(URL.createObjectURL(file));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const trimmedName = name.trim();
        if (!trimmedName) {
            setFormError('Category name is required.');
            return;
        }

        setFormError('');
        setIsSubmitting(true);

        try {
            const payload = { name: trimmedName, image: imageFile };

            if (editingCategory) {
                await updateCategory(editingCategory.id, payload);
            } else {
                await createCategory(payload);
            }

            closeModal(true);
        } catch (err) {
            setFormError(err.message || 'Failed to save category');
        } finally {
            setIsSubmitting(false);
        }
    };

    const openDeleteDialog = (category) => {
        setDeleteError('');
        setDeleteTarget(category);
    };

    const closeDeleteDialog = () => {
        if (isDeleting) {
            return;
        }

        setDeleteTarget(null);
        setDeleteError('');
    };

    const confirmDelete = async () => {
        if (!deleteTarget) {
            return;
        }

        setDeleteError('');
        setIsDeleting(true);

        try {
            await removeCategory(deleteTarget.id);
            setDeleteTarget(null);
        } catch (err) {
            setDeleteError(err.message || 'Failed to delete category');
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <div className="view-section animate-fade-in block">
            <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Categories</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage your product categories.</p>
                </div>
                <button
                    type="button"
                    onClick={openAddModal}
                    className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-lg shadow-primary-500/30 transition-all flex items-center justify-center"
                >
                    <Plus size={18} className="mr-2" />
                    Add Category
                </button>
            </div>

            {error && (
                <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
                    {error}
                </div>
            )}

            <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-700 overflow-hidden">
                <div className="p-4 border-b border-gray-100 dark:border-dark-700 flex justify-between items-center">
                    {meta && (
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Showing {meta.from ?? 0}-{meta.to ?? 0} of {meta.total ?? 0} categories
                        </p>
                    )}
                </div>

                <div className="overflow-x-auto">
                    {isLoading ? (
                        <div className="flex items-center justify-center py-16">
                            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary-600 border-t-transparent" />
                        </div>
                    ) : categories.length === 0 ? (
                        <div className="py-16 text-center text-sm text-gray-500 dark:text-gray-400">
                            No categories found. Create your first category to get started.
                        </div>
                    ) : (
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50/50 dark:bg-dark-900/50 text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wider">
                                    <th className="px-6 py-4 font-medium w-16">ID</th>
                                    <th className="px-6 py-4 font-medium w-20">Image</th>
                                    <th className="px-6 py-4 font-medium">Name</th>
                                    <th className="px-6 py-4 font-medium">Slug</th>
                                    <th className="px-6 py-4 font-medium">Status</th>
                                    <th className="px-6 py-4 font-medium text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-dark-700 text-sm">
                                {categories.map((category) => (
                                    <tr key={category.id} className="hover:bg-gray-50 dark:hover:bg-dark-700/50 transition-colors">
                                        <td className="px-6 py-4 text-gray-500">{category.id}</td>
                                        <td className="px-6 py-4">
                                            <img
                                                src={category.image}
                                                alt={category.name}
                                                className="h-10 w-10 rounded-lg object-cover border border-gray-200 dark:border-dark-600"
                                            />
                                        </td>
                                        <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{category.name}</td>
                                        <td className="px-6 py-4 text-gray-500">{category.slug}</td>
                                        <td className="px-6 py-4">
                                            <span
                                                className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize ${
                                                    statusStyles[category.status] ?? statusStyles.inactive
                                                }`}
                                            >
                                                {category.status ?? 'unknown'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="inline-flex items-center gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => openEditModal(category)}
                                                    aria-label={`Edit ${category.name}`}
                                                    className="p-1.5 rounded-md text-primary-600 hover:text-primary-800 hover:bg-primary-50 dark:text-primary-400 dark:hover:text-primary-300 dark:hover:bg-primary-900/20 transition-colors"
                                                >
                                                    <PencilSimple size={18} />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => openDeleteDialog(category)}
                                                    aria-label={`Delete ${category.name}`}
                                                    className="p-1.5 rounded-md text-red-500 hover:text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:text-red-300 dark:hover:bg-red-900/20 transition-colors"
                                                >
                                                    <Trash size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

                {meta && meta.last_page > 1 && (
                    <div className="px-6 py-4 border-t border-gray-100 dark:border-dark-700 flex items-center justify-between">
                        <button
                            type="button"
                            onClick={() => setPage((current) => Math.max(current - 1, 1))}
                            disabled={page <= 1 || isLoading}
                            className="px-3 py-1.5 text-sm rounded-lg border border-gray-300 dark:border-dark-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-dark-700 transition-colors"
                        >
                            Previous
                        </button>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                            Page {meta.current_page} of {meta.last_page}
                        </span>
                        <button
                            type="button"
                            onClick={() => setPage((current) => Math.min(current + 1, meta.last_page))}
                            disabled={page >= meta.last_page || isLoading}
                            className="px-3 py-1.5 text-sm rounded-lg border border-gray-300 dark:border-dark-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-dark-700 transition-colors"
                        >
                            Next
                        </button>
                    </div>
                )}
            </div>

            {modalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <button
                        type="button"
                        aria-label="Close modal"
                        onClick={closeModal}
                        className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm"
                    />
                    <div className="relative bg-white dark:bg-dark-800 rounded-2xl text-left overflow-hidden shadow-xl w-full max-w-lg">
                        <div className="px-6 py-4 border-b border-gray-200 dark:border-dark-700 flex justify-between items-center">
                            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                                {editingCategory ? 'Edit Category' : 'Add New Category'}
                            </h3>
                            <button
                                type="button"
                                onClick={closeModal}
                                disabled={isSubmitting}
                                className="text-gray-400 hover:text-gray-500 focus:outline-none disabled:opacity-50"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="px-6 py-5">
                                {formError && (
                                    <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
                                        {formError}
                                    </div>
                                )}

                                {isFetchingCategory ? (
                                    <div className="flex items-center justify-center py-8">
                                        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary-600 border-t-transparent" />
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        <InputField
                                            label="Name"
                                            name="name"
                                            placeholder="e.g. Category 1"
                                            value={name}
                                            onChange={(event) => setName(event.target.value)}
                                            required
                                            autoFocus
                                        />
                                        <ImageUpload
                                            label="Image"
                                            previewUrl={imagePreview}
                                            onChange={handleImageChange}
                                        />
                                    </div>
                                )}
                            </div>

                            <div className="px-6 py-4 border-t border-gray-200 dark:border-dark-700 flex justify-end gap-3 bg-gray-50 dark:bg-dark-800/50">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    disabled={isSubmitting}
                                    className="px-4 py-2 bg-white dark:bg-dark-700 border border-gray-300 dark:border-dark-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-dark-600 transition-colors disabled:opacity-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSubmitting || isFetchingCategory}
                                    className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg text-sm font-medium shadow-sm transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? 'Saving...' : 'Save Category'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <ConfirmDialog
                open={Boolean(deleteTarget)}
                title="Delete Category"
                message={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
                confirmLabel="Delete"
                cancelLabel="Cancel"
                error={deleteError}
                isLoading={isDeleting}
                onConfirm={confirmDelete}
                onCancel={closeDeleteDialog}
            />
        </div>
    );
};

export default CategoriesPage;
