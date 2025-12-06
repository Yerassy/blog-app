import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
    return (
        <header className="main-header">
            <div className="container">
                <Link to="/" className="logo">NEONBLOG</Link>
                <nav className="main-nav">
                    <Link to="/add">Новый пост</Link>
                </nav>
            </div>
        </header>
    );
};

export default Header;