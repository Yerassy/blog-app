import React, { useState } from 'react';
import './PostForm.css';

const PostForm = ({ post = {}, onSubmit, isEdit = false }) => {
    const [formData, setFormData] = useState({
        title: post.title || '',
        description: post.description || '',
        content: post.content || ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <section className="glass-panel">
            <h1 className="post-title">
                {isEdit ? 'Редактировать пост' : 'Создать новую запись'}
            </h1>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="title">Заголовок</label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        className="form-control"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Название вашей истории..."
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="description">Краткое описание</label>
                    <textarea
                        id="description"
                        name="description"
                        rows="3"
                        className="form-control"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Несколько слов о главном..."
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="content">Полное содержание</label>
                    <textarea
                        id="content"
                        name="content"
                        rows="10"
                        className="form-control"
                        value={formData.content}
                        onChange={handleChange}
                        placeholder="Расскажите обо всем в деталях..."
                        required
                    />
                </div>

                <button type="submit" className="btn btn-primary">
                    {isEdit ? 'Сохранить изменения' : 'Опубликовать'}
                </button>
            </form>
        </section>
    );
};

export default PostForm;