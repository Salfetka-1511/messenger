import React, { useState, useEffect, useRef } from 'react';

const API = 'https://messenger-end7.onrender.com';

const S = {
  app: { fontFamily: 'sans-serif', height: '100dvh', width: '100vw', display: 'flex', flexDirection: 'column', background: '#0d0d1a', color: '#fff', overflow: 'hidden', position: 'fixed', top: 0, left: 0 },
  center: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100dvh', width: '100vw', gap: 12, background: '#0d0d1a', padding: '0 20px', boxSizing: 'border-box' },
  title: { fontSize: 36, fontWeight: 'bold', color: '#a855f7', marginBottom: 4 },
  subtitle: { color: '#666', marginBottom: 12, fontSize: 14 },
  input: { padding: '13px 16px', borderRadius: 12, border: '1px solid #3b1f6e', background: '#1a1a2e', color: '#fff', width: '100%', maxWidth: 320, fontSize: 16, outline: 'none', boxSizing: 'border-box' },
  btn: { padding: '13px 24px', borderRadius: 12, background: 'linear-gradient(135deg, #7c3aed, #a855f7)', color: '#fff', border: 'none', fontSize: 16, cursor: 'pointer', width: '100%', maxWidth: 320 },
  btnSecondary: { padding: '13px 24px', borderRadius: 12, background: 'transparent', color: '#a855f7', border: '1px solid #a855f7', fontSize: 16, cursor: 'pointer', width: '100%', maxWidth: 320 },
  error: { color: '#f87171', fontSize: 13 },
  layout: { display: 'flex', height: '100dvh', width: '100vw', overflow: 'hidden' },
  sidebar: { width: '100%', maxWidth: 300, background: '#111127', borderRight: '1px solid #2d1b69', display: 'flex', flexDirection: 'column', flexShrink: 0 },
  sidebarHeader: { padding: '14px 16px', borderBottom: '1px solid #2d1b69', display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  sidebarTitle: { color: '#a855f7', fontWeight: 'bold', fontSize: 20 },
  usernameText: { color: '#aaa', fontSize: 12 },
  searchBox: { padding: '10px 12px', borderBottom: '1px solid #2d1b69', position: 'relative' },
  searchInput: { width: '100%', padding: '9px 12px', borderRadius: 20, border: '1px solid #3b1f6e', background: '#1a1a2e', color: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box' },
  folderTabs: { display: 'flex', padding: '8px 12px', gap: 6, borderBottom: '1px solid #2d1b69', overflowX: 'auto' },
  folderTab: { padding: '4px 12px', borderRadius: 16, background: '#1a1a2e', color: '#888', fontSize: 12, cursor: 'pointer', whiteSpace: 'nowrap', border: '1px solid #2d1b69', flexShrink: 0 },
  folderTabActive: { padding: '4px 12px', borderRadius: 16, background: '#7c3aed', color: '#fff', fontSize: 12, cursor: 'pointer', whiteSpace: 'nowrap', border: '1px solid #7c3aed', flexShrink: 0 },
  chatList: { flex: 1, overflowY: 'auto' },
  chatItem: { padding: '11px 14px', cursor: 'pointer', borderBottom: '1px solid #1a1a2e', display: 'flex', alignItems: 'center', gap: 10 },
  chatItemActive: { padding: '11px 14px', cursor: 'pointer', borderBottom: '1px solid #1a1a2e', display: 'flex', alignItems: 'center', gap: 10, background: '#1e1b4b' },
  avatar: { width: 42, height: 42, borderRadius: '50%', background: 'linear-gradient(135deg, #7c3aed, #a855f7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: 17, flexShrink: 0, position: 'relative' },
  onlineDot: { position: 'absolute', bottom: 1, right: 1, width: 11, height: 11, borderRadius: '50%', background: '#22c55e', border: '2px solid #111127' },
  offlineDot: { position: 'absolute', bottom: 1, right: 1, width: 11, height: 11, borderRadius: '50%', background: '#666', border: '2px solid #111127' },
  chatInfo: { flex: 1, minWidth: 0 },
  chatName: { color: '#fff', fontSize: 14, fontWeight: '500' },
  chatPreview: { color: '#666', fontSize: 12, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  unreadBadge: { background: '#a855f7', color: '#fff', borderRadius: 10, minWidth: 20, height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 'bold', flexShrink: 0, padding: '0 5px' },
  chatArea: { flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 },
  chatHeader: { padding: '13px 16px', background: '#111127', borderBottom: '1px solid #2d1b69', display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 },
  chatHeaderName: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  onlineStatus: { color: '#22c55e', fontSize: 12 },
  offlineStatus: { color: '#666', fontSize: 12 },
  messages: { flex: 1, overflowY: 'auto', padding: '14px', display: 'flex', flexDirection: 'column', gap: 8 },
  msgMine: { alignSelf: 'flex-end', background: 'linear-gradient(135deg, #7c3aed, #a855f7)', color: '#fff', padding: '9px 13px', borderRadius: '18px 18px 4px 18px', maxWidth: '75%', fontSize: 14, wordBreak: 'break-word' },
  msgOther: { alignSelf: 'flex-start', background: '#1e1b4b', color: '#fff', padding: '9px 13px', borderRadius: '18px 18px 18px 4px', maxWidth: '75%', fontSize: 14, border: '1px solid #2d1b69', wordBreak: 'break-word' },
  msgTime: { fontSize: 10, opacity: 0.6, marginTop: 3, textAlign: 'right' },
  inputArea: { display: 'flex', padding: '10px 14px', gap: 8, background: '#111127', borderTop: '1px solid #2d1b69', alignItems: 'center', flexShrink: 0 },
  msgInput: { flex: 1, padding: '10px 14px', borderRadius: 24, border: '1px solid #3b1f6e', background: '#1a1a2e', color: '#fff', fontSize: 15, outline: 'none' },
  sendBtn: { width: 42, height: 42, borderRadius: '50%', background: 'linear-gradient(135deg, #7c3aed, #a855f7)', color: '#fff', border: 'none', fontSize: 18, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  emptyChat: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#444' },
  folderManager: { padding: '8px 12px', borderTop: '1px solid #2d1b69' },
  addFolderBtn: { width: '100%', padding: '8px', borderRadius: 8, background: 'transparent', color: '#a855f7', border: '1px dashed #7c3aed', fontSize: 13, cursor: 'pointer' },
  searchResults: { position: 'absolute', top: '100%', left: 12, right: 12, background: '#1a1a2e', border: '1px solid #3b1f6e', borderRadius: 8, zIndex: 100, maxHeight: 200, overflowY: 'auto' },
  searchResult: { padding: '10px 14px', cursor: 'pointer', color: '#fff', fontSize: 14, borderBottom: '1px solid #2d1b69', display: 'flex', alignItems: 'center', gap: 8 },
  addToFolderBtn: { fontSize: 11, color: '#a855f7', cursor: 'pointer', marginLeft: 'auto', padding: '2px 8px', border: '1px solid #7c3aed', borderRadius: 8 },
};

function App() {
  const [screen, setScreen] = useState('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [myUser, setMyUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [activeChats, setActiveChats] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [unreadCounts, setUnreadCounts] = useState({});
  const [lastSeen, setLastSeen] = useState({});
  const [onlineUsers, setOnlineUsers] = useState({});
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
      const interval = setInterval(loadMessages, 2000);
      return () => clearInterval(interval);
    }
  }, [selectedUser, myUser]);

  useEffect(() => {
    if (myUser) {
      pingOnline();
      const interval = setInterval(pingOnline, 10000);
      return () => clearInterval(interval);
    }
  }, [myUser]);

  useEffect(() => {
    if (myUser && activeChats.length > 0) {
      checkUnread();
      const interval = setInterval(checkUnread, 3000);
      return () => clearInterval(interval);
    }
  }, [myUser, activeChats]);

  const pingOnline = async () => {
    try {
      await fetch(`${API}/online`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ userId: myUser.id }) });
      const res = await fetch(`${API}/online`);
      const data = await res.json();
      setOnlineUsers(data);
    } catch {}
  };

  const checkUnread = async () => {
    if (!myUser) return;
    const counts = {};
    for (const u of activeChats) {
      try {
        const res = await fetch(`${API}/messages/${myUser.id}/${u.id}`);
        const msgs = await res.json();
        const last = lastSeen[u.id] || 0;
        counts[u.id] = msgs.filter(m => m.sender_id === u.id && new Date(m.created_at) > new Date(last)).length;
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

  const handleSearch = (q) => {
    setSearchQuery(q);
    if (q.length < 1) { setSearchResults([]); return; }
    setSearchResults(users.filter(u => u.username.toLowerCase().includes(q.toLowerCase()) && u.id !== myUser?.id));
  };

  const openChat = (u) => {
    setSelectedUser(u);
    setSearchQuery('');
    setSearchResults([]);
    if (!activeChats.find(c => c.id === u.id)) setActiveChats(prev => [...prev, u]);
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
      setFolderChats(prev => ({ ...prev, [newFolderName.trim()]: [] }));
      setNewFolderName('');
      setShowFolderInput(false);
    }
  };

  const addChatToFolder = (folder, userId) => {
    setFolderChats(prev => ({ ...prev, [folder]: [...new Set([...(prev[folder] || []), userId])] }));
  };

  const getVisibleChats = () => {
    if (activeFolder === 'Все') return activeChats;
    return activeChats.filter(u => (folderChats[activeFolder] || []).includes(u.id));
  };

  const formatTime = (iso) => new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const isOnline = (userId) => onlineUsers[userId] && (Date.now() - onlineUsers[userId] < 30000);

  if (screen === 'login') return (
    <div style={S.app}>
      <div style={S.center}>
        <div style={S.title}>✦ Salfetka</div>
        <div style={S.subtitle}>Войди в свой аккаунт</div>
        {error && <div style={S.error}>{error}</div>}
        <input style={S.input} placeholder="Юзернейм" value={username} onChange={e => setUsername(e.target.value)} />
        <input style={S.input} placeholder="Пароль" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        <button style={S.btn} onClick={handleLogin}>Войти</button>
        <button style={S.btnSecondary} onClick={() => setScreen('register')}>Регистрация</button>
      </div>
    </div>
  );

  if (screen === 'register') return (
    <div style={S.app}>
      <div style={S.center}>
        <div style={S.title}>✦ Salfetka</div>
        <div style={S.subtitle}>Создай аккаунт</div>
        {error && <div style={S.error}>{error}</div>}
        <input style={S.input} placeholder="Юзернейм" value={username} onChange={e => setUsername(e.target.value)} />
        <input style={S.input} placeholder="Пароль" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        <button style={S.btn} onClick={handleRegister}>Создать аккаунт</button>
        <button style={S.btnSecondary} onClick={() => setScreen('login')}>Уже есть аккаунт</button>
      </div>
    </div>
  );

  return (
    <div style={S.layout}>
      <div style={S.sidebar}>
        <div style={S.sidebarHeader}>
          <div>
            <div style={S.sidebarTitle}>✦ Salfetka</div>
            <div style={S.usernameText}>@{myUser?.username}</div>
          </div>
        </div>
        <div style={S.searchBox}>
          <input style={S.searchInput} placeholder="🔍 Найти пользователя..." value={searchQuery} onChange={e => handleSearch(e.target.value)} />
          {searchResults.length > 0 && (
            <div style={S.searchResults}>
              {searchResults.map(u => (
                <div key={u.id} style={S.searchResult} onClick={() => openChat(u)}>
                  <div style={{ ...S.avatar, width: 28, height: 28, fontSize: 13 }}>{u.username[0].toUpperCase()}</div>
                  @{u.username}
                  {isOnline(u.id) && <span style={{ color: '#22c55e', fontSize: 11 }}>● онлайн</span>}
                </div>
              ))}
            </div>
          )}
        </div>
        <div style={S.folderTabs}>
          {folders.map(f => (
            <div key={f} style={activeFolder === f ? S.folderTabActive : S.folderTab} onClick={() => setActiveFolder(f)}>{f}</div>
          ))}
        </div>
        <div style={S.chatList}>
          {getVisibleChats().map(u => (
            <div key={u.id} style={selectedUser?.id === u.id ? S.chatItemActive : S.chatItem} onClick={() => openChat(u)}>
              <div style={S.avatar}>
                {u.username[0].toUpperCase()}
                <div style={isOnline(u.id) ? S.onlineDot : S.offlineDot} />
              </div>
              <div style={S.chatInfo}>
                <div style={S.chatName}>@{u.username}</div>
                <div style={S.chatPreview}>{isOnline(u.id) ? 'в сети' : 'не в сети'}</div>
              </div>
              {unreadCounts[u.id] > 0 && <div style={S.unreadBadge}>{unreadCounts[u.id]}</div>}
            </div>
          ))}
          {getVisibleChats().length === 0 && (
            <div style={{ padding: 20, color: '#444', fontSize: 13, textAlign: 'center' }}>
              {activeFolder === 'Все' ? 'Найди пользователя выше 👆' : 'Нет чатов в этой папке'}
            </div>
          )}
        </div>
        <div style={S.folderManager}>
          {showFolderInput ? (
            <div style={{ display: 'flex', gap: 6 }}>
              <input style={{ ...S.searchInput, flex: 1 }} placeholder="Название папки" value={newFolderName} onChange={e => setNewFolderName(e.target.value)} onKeyDown={e => e.key === 'Enter' && addFolder()} />
              <button style={{ ...S.sendBtn, width: 36, height: 36, fontSize: 14 }} onClick={addFolder}>+</button>
            </div>
          ) : (
            <button style={S.addFolderBtn} onClick={() => setShowFolderInput(true)}>+ Новая папка</button>
          )}
        </div>
      </div>
      <div style={S.chatArea}>
        {!selectedUser ? (
          <div style={S.emptyChat}>
            <div style={{ fontSize: 52, marginBottom: 12 }}>✦</div>
            <div style={{ fontSize: 20, color: '#a855f7', marginBottom: 8 }}>Salfetka</div>
            <div style={{ fontSize: 14 }}>Найди пользователя через поиск</div>
          </div>
        ) : (
          <>
            <div style={S.chatHeader}>
              <div style={S.avatar}>
                {selectedUser.username[0].toUpperCase()}
                <div style={isOnline(selectedUser.id) ? S.onlineDot : S.offlineDot} />
              </div>
              <div>
                <div style={S.chatHeaderName}>@{selectedUser.username}</div>
                <div style={isOnline(selectedUser.id) ? S.onlineStatus : S.offlineStatus}>
                  {isOnline(selectedUser.id) ? '● в сети' : '● не в сети'}
                </div>
              </div>
              {folders.length > 1 && (
                <select onChange={e => e.target.value && addChatToFolder(e.target.value, selectedUser.id)} style={{ marginLeft: 'auto', background: '#1a1a2e', color: '#a855f7', border: '1px solid #7c3aed', borderRadius: 8, padding: '4px 8px', fontSize: 12 }}>
                  <option value="">+ В папку</option>
                  {folders.filter(f => f !== 'Все').map(f => <option key={f} value={f}>{f}</option>)}
                </select>
              )}
            </div>
            <div style={S.messages}>
              {messages.map(m => (
                <div key={m.id} style={m.sender_id === myUser?.id ? S.msgMine : S.msgOther}>
                  {m.content}
                  <div style={S.msgTime}>{formatTime(m.created_at)}</div>
                </div>
              ))}
              <div ref={messagesEnd} />
            </div>
            <div style={S.inputArea}>
              <input style={S.msgInput} placeholder="Написать сообщение..." value={newMessage} onChange={e => setNewMessage(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSend()} />
              <button style={S.sendBtn} onClick={handleSend}>➤</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
