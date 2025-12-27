const base = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_URL) ? String(import.meta.env.VITE_API_URL) : '/api';
const API_URL = base.endsWith('/api') ? base : `${base}/api`;

const getHeaders = () => {
    const headers: Record<string, string> = {
        'Content-Type': 'application/json',
    };
    const token = localStorage.getItem('token');
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
};

export const getMinistries = async () => {
    const response = await fetch(`${API_URL}/ministries`, {
        headers: getHeaders()
    });
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    return response.json();
};

export const createMinistry = async (data: any) => {
    const response = await fetch(`${API_URL}/ministries`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(data),
    });
    if (!response.ok) {
        throw new Error('Failed to create ministry');
    }
    return response.json();
};

export const createLeaderRequest = async (data: any) => {
    const response = await fetch(`${API_URL}/leader-requests`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(data),
    });
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    return response.json();
};

export const getLeaderRequests = async () => {
    const response = await fetch(`${API_URL}/leader-requests`, {
        headers: getHeaders()
    });
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    return response.json();
};

export const updateLeaderRequestStatus = async (id: string, status: 'approved' | 'rejected') => {
    const response = await fetch(`${API_URL}/leader-requests/${id}/status`, {
        method: 'PATCH',
        headers: getHeaders(),
        body: JSON.stringify({ status }),
    });
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    return response.json();
};

export const getUsers = async () => {
    const response = await fetch(`${API_URL}/users`, {
        headers: getHeaders()
    });
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    return response.json();
};

export const updateUserRole = async (id: string, role: string, pastorType?: string) => {
    const response = await fetch(`${API_URL}/users/${id}/role`, {
        method: 'PATCH',
        headers: getHeaders(),
        body: JSON.stringify({ role, pastorType }),
    });
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    return response.json();
};

export const createUser = async (data: any) => {
    const response = await fetch(`${API_URL}/users`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(data),
    });
    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to create user');
    }
    return response.json();
};

export const updateActivity = async (id: string) => {
    try {
        await fetch(`${API_URL}/users/activity`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify({ id }),
        });
    } catch (e) {
        // silent
    }
};

export const sendAnonymousHeartbeat = async (sessionId: string) => {
    try {
        await fetch(`${API_URL}/anonymous/heartbeat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }, // Anonymous doesn't use auth token
            body: JSON.stringify({ sessionId }),
        });
    } catch (e) {
        // silent
    }
};

export const getAnonymousCount = async () => {
    try {
        const response = await fetch(`${API_URL}/anonymous/count`, {
             headers: getHeaders() // Maybe protect this too?
        });
        if (!response.ok) return { count: 0 };
        return response.json();
    } catch (e) {
        return { count: 0 };
    }
};
