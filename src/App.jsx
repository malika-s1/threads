import React, { useState, useEffect } from 'react';
import { Home, Search, PlusSquare, Heart, User, MessageCircle, Repeat2, Send, MoreHorizontal } from 'lucide-react';
import data from './threads.json';

const ThreadCard = ({ thread }) => {
  const [likes, setLikes] = useState(thread.likes);
  const [isLiked, setIsLiked] = useState(false);
  const [reposts, setReposts] = useState(thread.reposts || 0);
  const [isReposted, setIsReposted] = useState(false);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(prev => isLiked ? prev - 1 : prev + 1);
  };

  const handleRepost = () => {
    setIsReposted(!isReposted);
    setReposts(prev => isReposted ? prev - 1 : prev + 1);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(thread.media || "Ссылка на пост");
    alert("Ссылка скопирована в буфер обмена! ✅");
  };

  return (
    <div style={s.card}>
      <div style={s.cardHeader}>
        <div style={s.userInfo}>
          <img src={thread.avatar} style={s.avatar} alt="u" />
          <span style={s.username}>{thread.user}</span>
        </div>
        <MoreHorizontal size={20} color="#4D4D4D" />
      </div>
      <p style={s.postText}>{thread.content}</p>
      {thread.media && (
        <div style={s.mediaBox}>
          {thread.type === 'video' ? (
            <video src={thread.media} controls style={s.media} />
          ) : (
            <img src={thread.media} style={s.media} alt="p" />
          )}
        </div>
      )}
      <div style={s.actions}>
        <button onClick={handleLike} style={{...s.actionBtn, color: isLiked ? '#FF3040' : '#F3F5F7'}}>
          <Heart size={22} fill={isLiked ? '#FF3040' : 'none'} />
          <span>{likes}</span>
        </button>
        <button onClick={() => alert('Комментарии скоро будут!')} style={s.actionBtn}>
            <MessageCircle size={22} color="#F3F5F7" />
        </button>
        <button onClick={handleRepost} style={{...s.actionBtn, color: isReposted ? '#00D166' : '#F3F5F7'}}>
            <Repeat2 size={22} />
            <span>{reposts}</span>
        </button>
        <button onClick={handleShare} style={s.actionBtn}>
            <Send size={22} color="#F3F5F7" />
        </button>
      </div>
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    document.body.style.backgroundColor = '#101010';
    document.body.style.margin = '0';
  }, []);

  // Функция для отрисовки контента в зависимости от выбранной вкладки
  const renderContent = () => {
    switch(activeTab) {
      case 'home':
        return data.threads.map(post => <ThreadCard key={post.id} thread={post} />);
      case 'search':
        return <div style={s.pageText}>Поиск пользователей и постов... 🔍</div>;
      case 'post':
        return <div style={s.pageText}>Создать новый тред... ✍️</div>;
      case 'heart':
        return <div style={s.pageText}>Здесь будет ваша активность ❤️</div>;
      case 'profile':
        return <div style={s.pageText}>Ваш профиль 👤</div>;
      default:
        return null;
    }
  };

  const menuItems = [
    { id: 'home', icon: <Home size={28} /> },
    { id: 'search', icon: <Search size={28} /> },
    { id: 'post', icon: <PlusSquare size={28} /> },
    { id: 'heart', icon: <Heart size={28} /> },
    { id: 'profile', icon: <User size={28} /> },
  ];

  return (
    <div style={s.layout}>
      {/* ЛЕВОЕ МЕНЮ */}
      <aside style={s.sidebar}>
        <div style={{fontSize: '30px', color: 'white', marginBottom: '30px', cursor: 'pointer'}} onClick={() => setActiveTab('home')}>@</div>
        <nav style={s.nav}>
          {menuItems.map((item) => (
            <div 
              key={item.id} 
              onClick={() => setActiveTab(item.id)}
              style={{...s.navItem, color: activeTab === item.id ? 'white' : '#4D4D4D'}}
            >
              {item.icon}
            </div>
          ))}
        </nav>
        <MoreHorizontal size={28} color="#4D4D4D" />
      </aside>

      {/* ЦЕНТРАЛЬНАЯ ЛЕНТА */}
      <main style={s.mainContainer}>
        <header style={s.feedHeader}>
          <h3 style={{color: 'white', margin: 0}}>{activeTab === 'home' ? 'Для вас' : activeTab.toUpperCase()}</h3>
        </header>
        <div style={{paddingTop: '60px'}}>
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

const s = {
  layout: { display: 'flex', justifyContent: 'center', minHeight: '100vh', background: '#101010', fontFamily: 'sans-serif' },
  sidebar: { position: 'fixed', left: '50px', top: '0', height: '100vh', width: '80px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', padding: '30px 0', zIndex: 100 },
  nav: { display: 'flex', flexDirection: 'column', gap: '35px' },
  navItem: { cursor: 'pointer', transition: '0.2s transform' },
  mainContainer: { width: '100%', maxWidth: '600px', borderLeft: '1px solid #262626', borderRight: '1px solid #262626', background: '#101010' },
  feedHeader: { position: 'fixed', top: 0, width: '100%', maxWidth: '600px', background: 'rgba(16, 16, 16, 0.9)', backdropFilter: 'blur(10px)', padding: '15px 0', textAlign: 'center', zIndex: 50, borderBottom: '1px solid #262626' },
  card: { padding: '20px', borderBottom: '1px solid #262626' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: '12px' },
  userInfo: { display: 'flex', alignItems: 'center', gap: '12px' },
  avatar: { width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' },
  username: { fontWeight: '600', color: 'white' },
  postText: { color: 'white', fontSize: '15px', lineHeight: '1.4', marginBottom: '15px' },
  mediaBox: { borderRadius: '10px', overflow: 'hidden', border: '1px solid #262626' },
  media: { width: '100%', maxHeight: '550px', display: 'block', objectFit: 'cover', background: '#000' },
  actions: { display: 'flex', gap: '20px', marginTop: '15px' },
  actionBtn: { background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', padding: '5px' },
  pageText: { color: 'white', textAlign: 'center', marginTop: '50px', fontSize: '20px' }
};