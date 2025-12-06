import React from 'react';
import { useNavigate } from 'react-router-dom';
import { createPost } from '../services/api';
import PostForm from '../components/PostForm';
import Header from '../components/Header';

const AddPost = () => {
    const navigate = useNavigate();

    const handleSubmit = async (formData) => {
        try {
            await createPost({
                ...formData,
                createdAt: new Date().toISOString()
            });
            navigate('/');
        } catch (error) {
            console.error('Ошибка при создании поста:', error);
            alert('Ошибка при создании поста');
        }
    };

    return (
        <>
            <Header />
            <main className="container">
                <PostForm onSubmit={handleSubmit} />
            </main>
        </>
    );
};

export default AddPost;