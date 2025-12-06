import React, { useState, useEffect } from 'react';
import { getPosts } from '../services/api';
import PostCard from '../components/PostCard';
import Header from '../components/Header';
import '../styles/App.css';

const Home = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                setLoading(true);
                const data = await getPosts();
                setPosts(data);
            } catch (err) {
                setError('Ошибка при загрузке постов');
                console.error('API Error:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    return (
        <>
            <Header />
            <main className="container">
                {loading && (
                    <div className="loading">
                        <p>Загрузка постов...</p>
                    </div>
                )}
                
                {error && (
                    <div className="error-message glass-panel">
                        <p>{error}</p>
                        <button 
                            onClick={() => window.location.reload()} 
                            className="btn btn-primary"
                        >
                            Попробовать снова
                        </button>
                    </div>
                )}
                
                {!loading && !error && posts.length === 0 && (
                    <div className="empty-state glass-panel">
                        <h2>Пока нет постов</h2>
                        <p>Создайте первый пост, нажав на кнопку "Новый пост"</p>
                    </div>
                )}
                
                {posts.map(post => (
                    <PostCard key={post.id} post={post} />
                ))}
            </main>
        </>
    );
};

export default Home;