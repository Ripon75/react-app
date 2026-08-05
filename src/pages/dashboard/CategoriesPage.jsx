import { useState } from 'react';
import { PencilSimple, Plus, Trash, X } from '@phosphor-icons/react';
import InputField from '../../components/InputField';
import SelectField from '../../components/SelectField';

const initialCategories = [
    { id: 1, name: 'Electronics', slug: 'electronics', status: 'active' },
    { id: 2, name: 'Clothing', slug: 'clothing', status: 'active' },
];

const CategoriesPage = () => {
    const [categories, setCategories] = useState(initialCategories);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState(null);

    const openAddModal = () => {
        setEditingCategory(null);
        setModalOpen(true);
    };

    const openEditModal = (category) => {
        setEditingCategory(category);
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
        setEditingCategory(null);
    };

    const handleDelete = (category) => {
        if (window.confirm(`Delete "${category.name}"?`)) {
            setCategories((prev) => prev.filter((item) => item.id !== category.id));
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

            <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-700 overflow-hidden">
                <div className="p-4 border-b border-gray-100 dark:border-dark-700 flex justify-between items-center"></div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50/50 dark:bg-dark-900/50 text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wider">
                                <th className="px-6 py-4 font-medium w-16">ID</th>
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
                                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{category.name}</td>
                                    <td className="px-6 py-4 text-gray-500">{category.slug}</td>
                                    <td className="px-6 py-4">
                                        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">
                                            Active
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
                                                onClick={() => handleDelete(category)}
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
                </div>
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
                                className="text-gray-400 hover:text-gray-500 focus:outline-none"
                            >
                                <X size={20} />
                            </button>
                        </div>
                        <div className="px-6 py-5">
                            <form>
                                <div className="space-y-4">
                                    <InputField
                                        label="Name"
                                        name="name"
                                        placeholder="e.g. Electronics"
                                        defaultValue={editingCategory?.name ?? ''}
                                    />
                                    <InputField
                                        label="Slug"
                                        name="slug"
                                        placeholder="e.g. electronics"
                                        defaultValue={editingCategory?.slug ?? ''}
                                    />
                                    <SelectField
                                        label="Status"
                                        name="status"
                                        defaultValue={editingCategory?.status ?? 'active'}
                                        options={[
                                            { value: 'active', label: 'Active' },
                                            { value: 'inactive', label: 'Inactive' },
                                        ]}
                                    />
                                </div>
                            </form>
                        </div>
                        <div className="px-6 py-4 border-t border-gray-200 dark:border-dark-700 flex justify-end gap-3 bg-gray-50 dark:bg-dark-800/50">
                            <button
                                type="button"
                                onClick={closeModal}
                                className="px-4 py-2 bg-white dark:bg-dark-700 border border-gray-300 dark:border-dark-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-dark-600 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={closeModal}
                                className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg text-sm font-medium shadow-sm transition-colors"
                            >
                                Save Category
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CategoriesPage;
