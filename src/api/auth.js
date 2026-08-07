import { apiClient } from './client';

export async function loginRequest(credentials) {
    return apiClient('/admin/login', {
        method: 'POST',
        body: credentials,
    });
}
