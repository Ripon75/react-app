import { apiClient } from './client';

const assertSuccess = (response, fallbackMessage) => {
    if (!response?.success) {
        throw new Error(response?.msg || fallbackMessage);
    }

    return response;
};

const buildCategoryFormData = ({ name, image }) => {
    const formData = new FormData();
    formData.append('name', name);

    if (image instanceof File) {
        formData.append('image', image);
    }

    return formData;
};

export async function getCategories(page = 1) {
    const response = await apiClient(`/admin/categories?page=${page}`);
    return assertSuccess(response, 'Failed to load categories');
}

export async function getCategory(id) {
    const response = await apiClient(`/admin/categories/${id}`);
    return assertSuccess(response, 'Failed to load category');
}

export async function createCategory({ name, image }) {
    const response = await apiClient('/admin/categories', {
        method: 'POST',
        body: buildCategoryFormData({ name, image }),
    });
    return assertSuccess(response, 'Failed to create category');
}

export async function updateCategory(id, { name, image }) {
    const formData = buildCategoryFormData({ name, image });
    formData.append('_method', 'PUT');

    const response = await apiClient(`/admin/categories/${id}`, {
        method: 'POST',
        body: formData,
    });
    return assertSuccess(response, 'Failed to update category');
}

export async function deleteCategory(id) {
    const response = await apiClient(`/admin/categories/${id}`, {
        method: 'DELETE',
    });
    return assertSuccess(response, 'Failed to delete category');
}
