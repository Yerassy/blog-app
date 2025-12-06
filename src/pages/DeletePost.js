import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPost, deletePost } from '../services/api';
import DeleteConfirmation from '../components/DeleteConfirmation';
import Header from '../components/Header';

const DeletePost = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const data = await getPost(id);
                setPost(data);
            } catch (error) {
                console.error('Ошибка при загрузке поста:', error);
                navigate('/');
            } finally {
                setLoading(false);
            }
        };

        fetchPost();
    }, [id, navigate]);

    const handleConfirm = async () => {
        try {
            await deletePost(id);
            navigate('/');
        } catch (error) {
            console.error('Ошибка при удалении поста:', error);
            alert('Ошибка при удалении поста');
        }
    };

    if (loading) return <div>Загрузка...</div>;
    if (!post) return <div>Пост не найден</div>;

    return (
        <>
            <Header />
            <main className="container">
                <DeleteConfirmation
                    post={post}
                    onConfirm={handleConfirm}
                />
            </main>
        </>
    );
};

export default DeletePost;