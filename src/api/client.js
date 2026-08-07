const API_URL = import.meta.env.VITE_API_URL;

const getToken = () => localStorage.getItem('auth_token');

export async function apiClient(endpoint, options = {}) {
    const { body, headers = {}, ...rest } = options;
    const isFormData = body instanceof FormData;

    const config = {
        ...rest,
        headers: {
            Accept: 'application/json',
            ...(body !== undefined && !isFormData ? { 'Content-Type': 'application/json' } : {}),
            ...headers,
        },
    };

    const token = getToken();
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    if (body !== undefined) {
        config.body = isFormData ? body : JSON.stringify(body);
    }

    const response = await fetch(`${API_URL}${endpoint}`, config);

    let data;

    try {
        data = await response.json();
    } catch {
        data = null;
    }

    if (!response.ok) {
        const message = data?.msg;
        throw new Error(message);
    }

    return data;
}
