import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPost } from '../services/api';
import PostFull from '../components/PostFull';
import Header from '../components/Header';

const PostPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                setLoading(true);
                const data = await getPost(id);
                setPost(data);
            } catch (err) {
                setError('Пост не найден');
                console.error(err);
                navigate('/');
            } finally {
                setLoading(false);
            }
        };

        fetchPost();
    }, [id, navigate]);

    if (loading) return <div>Загрузка...</div>;
    if (error) return <div>{error}</div>;

    return (
        <>
            <Header />
            <main className="container">
                {post && <PostFull post={post} />}
            </main>
        </>
    );
};

export default PostPage;