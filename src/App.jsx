import React, { useState, useEffect } from 'react';
import './App.css';


const navItems = [
    { name: 'Главная', icon: './images/home.png' },
    { name: 'Поиск', icon: './images/lupa.webp' },
    { name: 'Активность', icon: './images/plus.webp' },
    { name: 'Профиль', icon: './images/human.jpg' },
    { name: 'Создать', icon: './images/settigs.jpg' },
];


const ThreadItem = ({ thread }) => {
    const avatarPath = thread.user.avatar ? `./images/human.jpg` : './images/human.jpg';
    
    const imagePath = thread.image ? `./images/fotca.webp` : './images/fotca.webp';
    
    return (
        <div className="thread-card">
            <div className="user-info">
                {/* Используем путь к аватарке, предполагая, что вы ее добавили в public/images/avatars/ */}
                <img src={avatarPath} alt={thread.user.username} className="avatar" />
                <span className="username">@{thread.user.username}</span>
                {thread.user.verified && <span className="verified">✅</span>}
                <span className="timestamp">{new Date(thread.timestamp).toLocaleDateString()}</span>
            </div>
            <p className="content">{thread.content}</p>
            {thread.image && 
                // Используем путь к изображению поста, предполагая, что вы его добавили в public/images/
                <img src={imagePath} alt="Thread image" className="thread-image" />
            }
            <div className="actions">
                <span>👍 {thread.likes}</span>
                <span>💬 {thread.comments}</span>
                <span>🔁 {thread.reposts}</span>
            </div>
        </div>
    );
};


const Sidebar = () => (
    <div className="sidebar">
        {}
        <img src="./images/logo.jpg" alt="Threads Logo" className="threads-logo"/>
        
        {}
        <nav>
            {navItems.map((item) => (
                <div key={item.name} className="nav-item">
                    {}
                    <img src={item.icon} alt={item.name} />
                    {item.name}
                </div>
            ))}
        </nav>
    </div>
);


function App() {
    const [threads, setThreads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const API_URL = 'http://localhost:3000/threads'; 

        fetch(API_URL)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.json();
            })
            .then(data => {
                setThreads(data); 
                setLoading(false);
            })
            .catch(err => {
                console.error("Fetching error: ", err);
                setError("Не удалось загрузить данные тредов. Проверьте, запущен ли JSON Server на порту 3000.");
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div className="loading-state">Загрузка тредов...</div>;
    }

    if (error) {
        return <div className="error-state">{error}</div>;
    }

    return (
       
        <div className="main-layout">
            <Sidebar />
            
            {}
            <div className="content-area">
                <div className="threads-list">
                    {threads.map(thread => (
                        <ThreadItem key={thread.id} thread={thread} />
                    ))}
                </div>
            </div>
        </div>
    );
}

export default App;