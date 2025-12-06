import axios from 'axios';

// Конфигурация из переменных окружения
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'https://69342b654090fe3bf01f272f.mockapi.io';
const API_PREFIX = process.env.REACT_APP_API_PREFIX || '/api/v1';

const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
});

// Все эндпоинты
const ENDPOINTS = {
    POSTS: `${API_PREFIX}/posts`,
    POST: (id) => `${API_PREFIX}/posts/${id}`,
    COMMENTS: `${API_PREFIX}/comments`,
    USERS: `${API_PREFIX}/users`,
};

// CRUD операции для постов
export const getPosts = async () => {
    try {
        const response = await api.get(ENDPOINTS.POSTS);
        return response.data;
    } catch (error) {
        console.error('Error fetching posts:', error);
        throw error;
    }
};

export const getPost = async (id) => {
    try {
        const response = await api.get(ENDPOINTS.POST(id));
        return response.data;
    } catch (error) {
        console.error(`Error fetching post ${id}:`, error);
        throw error;
    }
};

export const createPost = async (postData) => {
    try {
        const response = await api.post(ENDPOINTS.POSTS, {
            ...postData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            views: 0,
            likes: 0
        });
        return response.data;
    } catch (error) {
        console.error('Error creating post:', error);
        throw error;
    }
};

export const updatePost = async (id, postData) => {
    try {
        const response = await api.put(ENDPOINTS.POST(id), {
            ...postData,
            updatedAt: new Date().toISOString()
        });
        return response.data;
    } catch (error) {
        console.error(`Error updating post ${id}:`, error);
        throw error;
    }
};

export const deletePost = async (id) => {
    try {
        const response = await api.delete(ENDPOINTS.POST(id));
        return response.data;
    } catch (error) {
        console.error(`Error deleting post ${id}:`, error);
        throw error;
    }
};

// Дополнительные методы
export const searchPosts = async (query) => {
    try {
        const response = await api.get(ENDPOINTS.POSTS, {
            params: { search: query }
        });
        return response.data;
    } catch (error) {
        console.error('Error searching posts:', error);
        throw error;
    }
};

export const apiService = api;
export { ENDPOINTS };