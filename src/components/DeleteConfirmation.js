import React from 'react';
import { Link } from 'react-router-dom';
import './DeleteConfirmation.css';

const DeleteConfirmation = ({ post, onConfirm }) => {
    return (
        <div className="delete-confirmation">
            <h2>Подтверждение удаления</h2>
            <p>Вы уверены, что хотите навсегда удалить этот пост?</p>
            <h3 className="post-title">"{post.title}"</h3>
            <div className="post-actions">
                <Link to={`/post/${post.id}`} className="btn btn-secondary">
                    Отмена
                </Link>
                <button onClick={onConfirm} className="btn btn-danger">
                    Да, удалить пост
                </button>
            </div>
        </div>
    );
};

export default DeleteConfirmation;