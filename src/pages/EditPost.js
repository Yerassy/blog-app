import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPost, updatePost } from '../services/api';
import PostForm from '../components/PostForm';
import Header from '../components/Header';

const EditPost = () => {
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

    const handleSubmit = async (formData) => {
        try {
            await updatePost(id, formData);
            navigate(`/post/${id}`);
        } catch (error) {
            console.error('Ошибка при обновлении поста:', error);
            alert('Ошибка при обновлении поста');
        }
    };

    if (loading) return <div>Загрузка...</div>;

    return (
        <>
            <Header />
            <main className="container">
                {post && (
                    <PostForm
                        post={post}
                        onSubmit={handleSubmit}
                        isEdit={true}
                    />
                )}
            </main>
        </>
    );
};

export default EditPost;