// src/services/api.test.js
import { getPosts, createPost } from './api';

const testAPI = async () => {
    console.log('Testing MockAPI with prefix...');
    
    try {
        // Проверяем получение постов
        const posts = await getPosts();
        console.log('Posts fetched:', posts.length);
        
        // Создаем тестовый пост
        const newPost = {
            title: 'Test Post with API Prefix',
            description: 'This post tests the API prefix functionality',
            content: 'Full content of the test post',
            author: 'Test User'
        };
        
        const created = await createPost(newPost);
        console.log('Post created:', created);
        
        return true;
    } catch (error) {
        console.error('API Test failed:', error);
        return false;
    }
};

export default testAPI;