import React from 'react';
import { Link } from 'react-router-dom';
import './PostCard.css';

const PostCard = ({ post }) => {
    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('ru-RU', options);
    };

    return (
        <section className="post-card glass-panel">
            <Link to={`/post/${post.id}`}>
                <div className="post-meta">
                    <time>{formatDate(post.createdAt || post.date)}</time>
                </div>
                <h2 className="post-title">{post.title}</h2>
                <p className="post-description">{post.description}</p>
            </Link>
        </section>
    );
};

export default PostCard;