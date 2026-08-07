import { useCallback, useEffect, useState } from 'react';
import {
    createCategory as createCategoryRequest,
    deleteCategory as deleteCategoryRequest,
    getCategories,
    getCategory,
    updateCategory as updateCategoryRequest,
} from '../api/categories';

export function useCategories() {
    const [categories, setCategories] = useState([]);
    const [meta, setMeta] = useState(null);
    const [page, setPage] = useState(1);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchCategories = useCallback(async (pageNumber = page) => {
        setIsLoading(true);
        setError(null);

        try {
            const response = await getCategories(pageNumber);
            setCategories(response.result?.data ?? []);
            setMeta(response.result?.meta ?? null);
        } catch (err) {
            setError(err.message || 'Failed to load categories');
            setCategories([]);
            setMeta(null);
        } finally {
            setIsLoading(false);
        }
    }, [page]);

    useEffect(() => {
        fetchCategories(page);
    }, [fetchCategories, page]);

    const createCategory = useCallback(async (payload) => {
        const response = await createCategoryRequest(payload);
        await fetchCategories(page);
        return response.result;
    }, [fetchCategories, page]);

    const updateCategory = useCallback(async (id, payload) => {
        const response = await updateCategoryRequest(id, payload);
        await fetchCategories(page);
        return response.result;
    }, [fetchCategories, page]);

    const removeCategory = useCallback(async (id) => {
        await deleteCategoryRequest(id);
        await fetchCategories(page);
    }, [fetchCategories, page]);

    const fetchCategory = useCallback(async (id) => {
        const response = await getCategory(id);
        return response.result;
    }, []);

    return {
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
        refetch: fetchCategories,
    };
}
