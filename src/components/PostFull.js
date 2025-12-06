import React from 'react';
import { Link } from 'react-router-dom';
import './PostFull.css';

const PostFull = ({ post, onDelete }) => {
    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('ru-RU', options);
    };

    return (
        <article className="post-full">
            <div className="post-meta">
                <time>{formatDate(post.createdAt || post.date)}</time>
            </div>
            <h1 className="post-title">{post.title}</h1>
            <div className="post-content">
                <p>{post.content}</p>
            </div>
            <div className="post-actions">
                <Link to={`/edit/${post.id}`} className="btn btn-secondary">
                    Редактировать
                </Link>
                <Link to={`/delete/${post.id}`} className="btn btn-danger">
                    Удалить
                </Link>
            </div>
        </article>
    );
};

export default PostFull;