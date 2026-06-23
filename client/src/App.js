import React, { useState, useEffect, useRef } from 'react';

const API = 'https://messenger-end7.onrender.com';

const styles = {
  app: { fontFamily: 'sans-serif', height: '100vh', display: 'flex', flexDirection: 'column', background: '#0d0d1a', color: '#fff' },
  center: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', gap: 12, background: '#0d0d1a' },
  title: { fontSize: 32, fontWeight: 'bold', color: '#a855f7', marginBottom: 8 },
  subtitle: { color: '#888', marginBottom: 16, fontSize: 14 },
  input: { padding: '12px 16px', borderRadius: 12, border: '1px solid #3b1f6e', background: '#1a1a2e', color: '#fff', width: 280, fontSize: 16, outline: 'none' },
  btn: { padding: '12px 24px', borderRadius: 12, background: 'linear-gradient(135deg, #7c3aed, #a855f7)', color: '#fff', border: 'none', fontSize: 16, cursor: 'pointer', width: 308 },
  btnSecondary: { padding: '12px 24px', borderRadius: 12, background: 'transparent', color: '#a855f7', border: '1px solid #a855f7', fontSize: 16, cursor: 'pointer', width: 308 },
  error: { color: '#f87171', fontSize: 14 },
  layout: { display: 'flex', height: '100vh', background: '#0d0d1a' },
  sidebar: { width: 280, background: '#111127', borderRight: '1px solid #2d1b69', display: 'flex', flexDirection: 'column' },
  sidebarHeader: { padding: '16px', borderBottom: '1px solid #2d1b69', display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  sidebarTitle: { color: '#a855f7', fontWeight: 'bold', fontSize: 20 },
  username: { color: '#ccc', fontSize: 13 },
  searchBox: { padding: '10px 16px', borderBottom: '1px solid #2d1b69' },
  searchInput: { width: '100%', padding: '8px 12px', borderRadius: 20, border: '1px solid #3b1f6e', background: '#1a1a2e', color: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box' },
  folderTabs: { display: 'flex', padding: '8px 16px', gap: 8, borderBottom: '1px solid #2d1b69', overflowX: 'auto' },
  folderTab: { padding: '4px 12px', borderRadius: 16, background: '#1a1a2e', color: '#888', fontSize: 12, cursor: 'pointer', whiteSpace: 'nowrap', border: '1px solid #2d1b69' },
  folderTabActive: { padding: '4px 12px', borderRadius: 16, background: '#7c3aed', color: '#fff', fontSize: 12, cursor: 'pointer', whiteSpace: 'nowrap', border: '1px solid #7c3aed' },
  chatList: { flex: 1, overflowY: 'auto' },
  chatItem: { padding: '12px 16px', cursor: 'pointer', borderBottom: '1px solid #1a1a2e', display: 'flex', alignItems: 'center', gap: 10 },
  chatItemActive: { padding: '12px 16px', cursor: 'pointer', borderBottom: '1px solid #1a1a2e', display: 'flex', alignItems: 'center', gap: 10, background: '#1e1b4b' },
  avatar: { width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg, #7c3aed, #a855f7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: 16, flexShrink: 0 },
  chatInfo: { flex: 1, minWidth: 0 },
  chatName: { color: '#fff', fontSize: 14, fontWeight: '500' },
  chatPreview: { color: '#888', fontSize: 12, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  unreadBadge: { background: '#a855f7', color: '#fff', borderRadius: '50%', width: 20, height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 'bold', flexShrink: 0 },
  chatArea: { flex: 1, display: 'flex', flexDirection: 'column' },
  chatHeader: { padding: '16px', background: '#111127', borderBottom: '1px solid #2d1b69', display: 'flex', alignItems: 'center', gap: 12 },
  chatHeaderName: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  messages: { flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: 8 },
  msgMine: { alignSelf: 'flex-end', background: 'linear-gradient(135deg, #7c3aed, #a855f7)', color: '#fff', padding: '10px 14px', borderRadius: '18px 18px 4px 18px', maxWidth: '70%', fontSize: 14 },
  msgOther: { alignSelf: 'flex-start', background: '#1e1b4b', color: '#fff', padding: '10px 14px', borderRadius: '18px 18px 18px 4px', maxWidth: '70%', fontSize: 14, border: '1px solid #2d1b69' },
  msgTime: { fontSize: 10, opacity: 0.6, marginTop: 4, textAlign: 'right' },
  inputArea: { display: 'flex', padding: '12px 16px', gap: 10, background: '#111127', borderTop: '1px solid #2d1b69', alignItems: 'center' },
  msgInput: { flex: 1, padding: '10px 16px', borderRadius: 24, border: '1px solid #3b1f6e', background: '#1a1a2e', color: '#fff', fontSize: 15, outline: 'none' },
  sendBtn: { width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg, #7c3aed, #a855f7)', color: '#fff', border: 'none', fontSize: 20, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  emptyChat: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#444' },
  folderManager: { padding: '8px 16px', borderTop: '1px solid #2d1b69' },
  addFolderBtn: { width: '100%', padding: '8px', borderRadius: 8, background: 'transparent', color: '#a855f7', border: '1px dashed #a855f7', fontSize: 13, cursor: 'pointer' },
  searchResults: { position: 'absolute', top: '100%', left: 0, right: 0, background: '#1a1a2e', border: '1px solid #3b1f6e', borderRadius: 8, zIndex: 100, maxHeight: 200, overflowY: 'auto' },
  searchResult: { padding: '10px 16px', cursor: 'pointer', color: '#fff', fontSize: 14, borderBottom: '1px solid #2d1b69' },
};

function App() {
  const [screen, setScreen] = useState('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [myUser, setMyUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [unreadCounts, setUnreadCounts] = useState({});
  const [lastSeen, setLastSeen] = useState({});
  const [folders, setFolders] = useState(['Все']);
  const [activeFolder, setActiveFolder] = useState('Все');
  const [folderChats, setFolderChats] = useState({});
  const [showFolderInput, setShowFolderInput] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const messagesEnd = useRef(null);

  useEffect(() => {
    if (messagesEnd.current) messagesEnd.current.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (selectedUser && myUser) {
      loadMessages();
      const interval = setInterval(() => loadMessages(), 2000);
      return () => clearInterval(interval);
    }
  }, [selectedUser, myUser]);

  useEffect(() => {
    if (myUser) {
      const interval = setInterval(() => checkUnread(), 3000);
      return () => clearInterval(interval);
    }
  }, [myUser, users, lastSeen]);

  const checkUnread = async () => {
    if (!myUser) return;
    const counts = {};
    for (const u of users) {
      if (u.id === myUser.id) continue;
      try {
        const res = await fetch(`${API}/messages/${myUser.id}/${u.id}`);
        const msgs = await res.json();
        const last = lastSeen[u.id] || 0;
        const unread = msgs.filter(m => m.sender_id === u.id && new Date(m.created_at) > new Date(last)).length;
        counts[u.id] = unread;
      } catch {}
    }
    setUnreadCounts(counts);
  };

  const loadMessages = async () => {
    if (!myUser || !selectedUser) return;
    const res = await fetch(`${API}/messages/${myUser.id}/${selectedUser.id}`);
    const data = await res.json();
    setMessages(data);
    setLastSeen(prev => ({ ...prev, [selectedUser.id]: new Date().toISOString() }));
    setUnreadCounts(prev => ({ ...prev, [selectedUser.id]: 0 }));
  };

  const handleSearch = async (q) => {
    setSearchQuery(q);
    if (q.length < 1) { setSearchResults([]); return; }
    const filtered = users.filter(u => u.username.toLowerCase().includes(q.toLowerCase()) && u.id !== myUser?.id);
    setSearchResults(filtered);
  };

  const handleRegister = async () => {
    setError('');
    const res = await fetch(`${API}/register`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username, password }) });
    const data = await res.json();
    if (data.error) return setError(data.error);
    setScreen('login');
  };

  const handleLogin = async () => {
    setError('');
    const res = await fetch(`${API}/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username, password }) });
    const data = await res.json();
    if (data.error) return setError(data.error);
    const usersRes = await fetch(`${API}/users`);
    const usersData = await usersRes.json();
    setUsers(usersData);
    const me = usersData.find(u => u.username === data.username);
    setMyUser(me);
    setScreen('chat');
  };

  const handleSend = async () => {
    if (!newMessage.trim()) return;
    await fetch(`${API}/messages`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sender_id: myUser.id, receiver_id: selectedUser.id, content: newMessage }) });
    setNewMessage('');
    loadMessages();
  };

  const addFolder = () => {
    if (newFolderName.trim()) {
      setFolders(prev => [...prev, newFolderName.trim()]);
      setNewFolderName('');
      setShowFolderInput(false);
    }
  };

  const addToFolder = (folder, userId) => {
    setFolderChats(prev => ({ ...prev, [folder]: [...(prev[folder] || []), userId] }));
  };

  const getVisibleUsers = () => {
    if (activeFolder === 'Все') return users.filter(u => u.id !== myUser?.id);
    return users.filter(u => (folderChats[activeFolder] || []).includes(u.id));
  };

  const formatTime = (iso) => {
    const d = new Date(iso);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (screen === 'login') return (
    <div style={styles.app}>
      <div style={styles.center}>
        <div style={styles.title}>✦ Salfetka</div>
        <div style={styles.subtitle}>Войди в свой аккаунт</div>
        {error && <div style={styles.error}>{error}</div>}
        <input style={styles.input} placeholder="Юзернейм" value={username} onChange={e => setUsername(e.target.value)} />
        <input style={styles.input} placeholder="Пароль" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        <button style={styles.btn} onClick={handleLogin}>Войти</button>
        <button style={styles.btnSecondary} onClick={() => setScreen('register')}>Регистрация</button>
      </div>
    </div>
  );

  if (screen === 'register') return (
    <div style={styles.app}>
      <div style={styles.center}>
        <div style={styles.title}>✦ Salfetka</div>
        <div style={styles.subtitle}>Создай аккаунт</div>
        {error && <div style={styles.error}>{error}</div>}
        <input style={styles.input} placeholder="Юзернейм" value={username} onChange={e => setUsername(e.target.value)} />
        <input style={styles.input} placeholder="Пароль" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        <button style={styles.btn} onClick={handleRegister}>Создать аккаунт</button>
        <button style={styles.btnSecondary} onClick={() => setScreen('login')}>Уже есть аккаунт</button>
      </div>
    </div>
  );

  return (
    <div style={styles.layout}>
      <div style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <div>
            <div style={styles.sidebarTitle}>✦ Salfetka</div>
            <div style={styles.username}>@{myUser?.username}</div>
          </div>
        </div>
        <div style={{ ...styles.searchBox, position: 'relative' }}>
          <input style={styles.searchInput} placeholder="🔍 Найти пользователя..." value={searchQuery} onChange={e => handleSearch(e.target.value)} />
          {searchResults.length > 0 && (
            <div style={styles.searchResults}>
              {searchResults.map(u => (
                <div key={u.id} style={styles.searchResult} onClick={() => { setSelectedUser(u); setSearchQuery(''); setSearchResults([]); loadMessages(); }}>
                  @{u.username}
                </div>
              ))}
            </div>
          )}
        </div>
        <div style={styles.folderTabs}>
          {folders.map(f => (
            <div key={f} style={activeFolder === f ? styles.folderTabActive : styles.folderTab} onClick={() => setActiveFolder(f)}>{f}</div>
          ))}
        </div>
        <div style={styles.chatList}>
          {getVisibleUsers().map(u => (
            <div key={u.id} style={selectedUser?.id === u.id ? styles.chatItemActive : styles.chatItem} onClick={() => { setSelectedUser(u); loadMessages(); }}>
              <div style={styles.avatar}>{u.username[0].toUpperCase()}</div>
              <div style={styles.chatInfo}>
                <div style={styles.chatName}>@{u.username}</div>
                <div style={styles.chatPreview}>Нажми чтобы написать</div>
              </div>
              {unreadCounts[u.id] > 0 && <div style={styles.unreadBadge}>{unreadCounts[u.id]}</div>}
            </div>
          ))}
        </div>
        <div style={styles.folderManager}>
          {showFolderInput ? (
            <div style={{ display: 'flex', gap: 4 }}>
              <input style={{ ...styles.searchInput, flex: 1 }} placeholder="Название папки" value={newFolderName} onChange={e => setNewFolderName(e.target.value)} onKeyDown={e => e.key === 'Enter' && addFolder()} />
              <button style={{ ...styles.sendBtn, width: 36, height: 36, fontSize: 14 }} onClick={addFolder}>+</button>
            </div>
          ) : (
            <button style={styles.addFolderBtn} onClick={() => setShowFolderInput(true)}>+ Новая папка</button>
          )}
        </div>
      </div>
      <div style={styles.chatArea}>
        {!selectedUser ? (
          <div style={styles.emptyChat}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>✦</div>
            <div style={{ fontSize: 18, color: '#a855f7' }}>Salfetka</div>
            <div style={{ marginTop: 8 }}>Найди пользователя или выбери чат</div>
          </div>
        ) : (
          <>
            <div style={styles.chatHeader}>
              <div style={styles.avatar}>{selectedUser.username[0].toUpperCase()}</div>
              <div style={styles.chatHeaderName}>@{selectedUser.username}</div>
            </div>
            <div style={styles.messages}>
              {messages.map(m => (
                <div key={m.id} style={m.sender_id === myUser?.id ? styles.msgMine : styles.msgOther}>
                  {m.content}
                  <div style={styles.msgTime}>{formatTime(m.created_at)}</div>
                </div>
              ))}
              <div ref={messagesEnd} />
            </div>
            <div style={styles.inputArea}>
              <input style={styles.msgInput} placeholder="Написать сообщение..." value={newMessage} onChange={e => setNewMessage(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSend()} />
              <button style={styles.sendBtn} onClick={handleSend}>➤</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
