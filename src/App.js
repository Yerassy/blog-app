import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import PostPage from './pages/PostPage';
import AddPost from './pages/AddPost';
import EditPost from './pages/EditPost';
import DeletePost from './pages/DeletePost';
import './styles/App.css';

function App() {
    return (
        <Router>
            <div className="App">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/post/:id" element={<PostPage />} />
                    <Route path="/add" element={<AddPost />} />
                    <Route path="/edit/:id" element={<EditPost />} />
                    <Route path="/delete/:id" element={<DeletePost />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;