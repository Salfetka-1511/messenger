import React, { useState, useEffect, useRef } from 'react';

const API = 'https://messenger-end7.onrender.com';

const S = {
  app: { fontFamily: 'sans-serif', height: '100dvh', width: '100vw', background: '#0d0d1a', color: '#fff', overflow: 'hidden', position: 'fixed', top: 0, left: 0 },
  center: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100dvh', gap: 12, background: '#0d0d1a', padding: '0 24px', boxSizing: 'border-box' },
  title: { fontSize: 38, fontWeight: 'bold', color: '#a855f7', marginBottom: 4 },
  subtitle: { color: '#666', marginBottom: 16, fontSize: 14 },
  input: { padding: '13px 16px', borderRadius: 12, border: '1px solid #3b1f6e', background: '#1a1a2e', color: '#fff', width: '100%', maxWidth: 340, fontSize: 16, outline: 'none', boxSizing: 'border-box' },
  btn: { padding: '13px', borderRadius: 12, background: 'linear-gradient(135deg, #7c3aed, #a855f7)', color: '#fff', border: 'none', fontSize: 16, cursor: 'pointer', width: '100%', maxWidth: 340 },
  btnSecondary: { padding: '13px', borderRadius: 12, background: 'transparent', color: '#a855f7', border: '1px solid #a855f7', fontSize: 16, cursor: 'pointer', width: '100%', maxWidth: 340 },
  error: { color: '#f87171', fontSize: 13 },
  screen: { position: 'fixed', top: 0, left: 0, width: '100vw', height: '100dvh', background: '#0d0d1a', display: 'flex', flexDirection: 'column', transition: 'transform 0.3s ease' },
  header: { padding: '12px 16px', background: '#111127', borderBottom: '1px solid #2d1b69', display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0, paddingTop: 'max(12px, env(safe-area-inset-top))' },
  headerTitle: { color: '#a855f7', fontWeight: 'bold', fontSize: 20, flex: 1 },
  headerUsername: { color: '#888', fontSize: 13 },
  backBtn: { width: 36, height: 36, borderRadius: '50%', background: '#1a1a2e', border: 'none', color: '#a855f7', fontSize: 20, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  searchBox: { padding: '10px 14px', borderBottom: '1px solid #2d1b69' },
  searchInput: { width: '100%', padding: '10px 14px', borderRadius: 20, border: '1px solid #3b1f6e', background: '#1a1a2e', color: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box' },
  folderTabs: { display: 'flex', padding: '8px 14px', gap: 8, borderBottom: '1px solid #2d1b69', overflowX: 'auto' },
  folderTab: { padding: '5px 14px', borderRadius: 16, background: '#1a1a2e', color: '#888', fontSize: 13, cursor: 'pointer', whiteSpace: 'nowrap', border: '1px solid #2d1b69', flexShrink: 0 },
  folderTabActive: { padding: '5px 14px', borderRadius: 16, background: '#7c3aed', color: '#fff', fontSize: 13, cursor: 'pointer', whiteSpace: 'nowrap', border: 'none', flexShrink: 0 },
  chatList: { flex: 1, overflowY: 'auto' },
  chatItem: { padding: '12px 16px', cursor: 'pointer', borderBottom: '1px solid #1a1a2e', display: 'flex', alignItems: 'center', gap: 12 },
  avatar: { width: 48, height: 48, borderRadius: '50%', background: 'linear-gradient(135deg, #7c3aed, #a855f7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: 20, flexShrink: 0, position: 'relative' },
  onlineDot: { position: 'absolute', bottom: 2, right: 2, width: 12, height: 12, borderRadius: '50%', background: '#22c55e', border: '2px solid #0d0d1a' },
  offlineDot: { position: 'absolute', bottom: 2, right: 2, width: 12, height: 12, borderRadius: '50%', background: '#555', border: '2px solid #0d0d1a' },
  chatInfo: { flex: 1, minWidth: 0 },
  chatName: { color: '#fff', fontSize: 15, fontWeight: '500', marginBottom: 2 },
  chatSub: { color: '#666', fontSize: 13, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  unreadBadge: { background: '#a855f7', color: '#fff', borderRadius: 10, minWidth: 22, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 'bold', padding: '0 6px' },
  menuDot: { width: 28, height: 28, borderRadius: '50%', background: '#1a1a2e', border: '1px solid #3b1f6e', color: '#a855f7', fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  folderManager: { padding: '10px 14px', borderTop: '1px solid #2d1b69' },
  addFolderBtn: { width: '100%', padding: '9px', borderRadius: 10, background: 'transparent', color: '#a855f7', border: '1px dashed #7c3aed', fontSize: 13, cursor: 'pointer' },
  chatHeader: { padding: '12px 16px', background: '#111127', borderBottom: '1px solid #2d1b69', display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0, paddingTop: 'max(12px, env(safe-area-inset-top))' },
  chatHeaderName: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  onlineStatus: { color: '#22c55e', fontSize: 12 },
  offlineStatus: { color: '#555', fontSize: 12 },
  messages: { flex: 1, overflowY: 'auto', padding: '14px 12px', display: 'flex', flexDirection: 'column', gap: 8 },
  msgMine: { alignSelf: 'flex-end', background: 'linear-gradient(135deg, #7c3aed, #a855f7)', color: '#fff', padding: '10px 14px', borderRadius: '18px 18px 4px 18px', maxWidth: '78%', fontSize: 15, wordBreak: 'break-word' },
  msgOther: { alignSelf: 'flex-start', background: '#1e1b4b', color: '#fff', padding: '10px 14px', borderRadius: '18px 18px 18px 4px', maxWidth: '78%', fontSize: 15, border: '1px solid #2d1b69', wordBreak: 'break-word' },
  msgTime: { fontSize: 11, opacity: 0.6, marginTop: 4, textAlign: 'right' },
  inputArea: { display: 'flex', padding: '10px 12px', gap: 8, background: '#111127', borderTop: '1px solid #2d1b69', alignItems: 'center', paddingBottom: 'max(10px, env(safe-area-inset-bottom))' },
  msgInput: { flex: 1, padding: '11px 16px', borderRadius: 24, border: '1px solid #3b1f6e', background: '#1a1a2e', color: '#fff', fontSize: 15, outline: 'none' },
  sendBtn: { width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg, #7c3aed, #a855f7)', color: '#fff', border: 'none', fontSize: 20, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  overlay: { position: 'fixed', top: 0, left: 0, width: '100vw', height: '100dvh', background: 'rgba(0,0,0,0.6)', zIndex: 200, display: 'flex', alignItems: 'flex-end' },
  bottomSheet: { background: '#1a1a2e', width: '100%', borderRadius: '20px 20px 0 0', padding: '20px 16px', border: '1px solid #3b1f6e' },
  sheetTitle: { color: '#888', fontSize: 13, marginBottom: 12, textAlign: 'center' },
  sheetItem: { padding: '13px 16px', borderRadius: 10, cursor: 'pointer', color: '#fff', fontSize: 15, display: 'flex', alignItems: 'center', gap: 10 },
  searchResults: { background: '#111127', borderBottom: '1px solid #2d1b69' },
  searchResult: { padding: '12px 16px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12, borderBottom: '1px solid #1a1a2e' },
};

const FOLDERS_KEY = 'salfetka_folders';
const FOLDER_CHATS_KEY = 'salfetka_folder_chats';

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
  const [folders, setFolders] = useState(() => JSON.parse(localStorage.getItem(FOLDERS_KEY) || '["Все"]'));
  const [activeFolder, setActiveFolder] = useState('Все');
  const [folderChats, setFolderChats] = useState(() => JSON.parse(localStorage.getItem(FOLDER_CHATS_KEY) || '{}'));
  const [showFolderInput, setShowFolderInput] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [menuUser, setMenuUser] = useState(null);
  const messagesEnd = useRef(null);

  useEffect(() => { localStorage.setItem(FOLDERS_KEY, JSON.stringify(folders)); }, [folders]);
  useEffect(() => { localStorage.setItem(FOLDER_CHATS_KEY, JSON.stringify(folderChats)); }, [folderChats]);

  useEffect(() => {
    if (messagesEnd.current) messagesEnd.current.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (selectedUser && myUser) {
      loadMessages();
      const i = setInterval(loadMessages, 2000);
      return () => clearInterval(i);
    }
  }, [selectedUser, myUser]);

  useEffect(() => {
    if (myUser) {
      pingOnline();
      const i = setInterval(pingOnline, 10000);
      return () => clearInterval(i);
    }
  }, [myUser]);

  useEffect(() => {
    if (myUser && activeChats.length > 0) {
      checkUnread();
      const i = setInterval(checkUnread, 3000);
      return () => clearInterval(i);
    }
  }, [myUser, activeChats, lastSeen]);

  const pingOnline = async () => {
    try {
      await fetch(`${API}/online`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ userId: myUser.id }) });
      const res = await fetch(`${API}/online`);
      setOnlineUsers(await res.json());
    } catch {}
  };

  const checkUnread = async () => {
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
    setMessages(Array.isArray(data) ? data : []);
    setLastSeen(p => ({ ...p, [selectedUser.id]: new Date().toISOString() }));
    setUnreadCounts(p => ({ ...p, [selectedUser.id]: 0 }));
  };

  const handleSearch = (q) => {
    setSearchQuery(q);
    if (!q) { setSearchResults([]); return; }
    setSearchResults(users.filter(u => u.username.toLowerCase().includes(q.toLowerCase()) && u.id !== myUser?.id));
  };

  const openChat = (u) => {
    setSelectedUser(u);
    setSearchQuery('');
    setSearchResults([]);
    if (!activeChats.find(c => c.id === u.id)) setActiveChats(p => [...p, u]);
    setScreen('chat');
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
    setScreen('list');
  };

  const handleRegister = async () => {
    setError('');
    const res = await fetch(`${API}/register`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username, password }) });
    const data = await res.json();
    if (data.error) return setError(data.error);
    setScreen('login');
  };

  const handleSend = async () => {
    if (!newMessage.trim()) return;
    await fetch(`${API}/messages`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sender_id: myUser.id, receiver_id: selectedUser.id, content: newMessage }) });
    setNewMessage('');
    loadMessages();
  };

  const addFolder = () => {
    if (newFolderName.trim() && !folders.includes(newFolderName.trim())) {
      setFolders(p => [...p, newFolderName.trim()]);
      setFolderChats(p => ({ ...p, [newFolderName.trim()]: [] }));
    }
    setNewFolderName('');
    setShowFolderInput(false);
  };

  const addToFolder = (folder, userId) => {
    setFolderChats(p => ({ ...p, [folder]: [...new Set([...(p[folder] || []), userId])] }));
    setMenuUser(null);
  };

  const getVisibleChats = () => {
    if (activeFolder === 'Все') return activeChats;
    return activeChats.filter(u => (folderChats[activeFolder] || []).includes(u.id));
  };

  const isOnline = (id) => onlineUsers[id] && Date.now() - onlineUsers[id] < 30000;
  const formatTime = (iso) => new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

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

  if (screen === 'list') return (
    <div style={S.screen}>
      <div style={S.header}>
        <div style={S.headerTitle}>✦ Salfetka</div>
        <div style={S.headerUsername}>@{myUser?.username}</div>
      </div>
      <div style={S.searchBox}>
        <input style={S.searchInput} placeholder="🔍 Найти пользователя..." value={searchQuery} onChange={e => handleSearch(e.target.value)} />
      </div>
      {searchResults.length > 0 && (
        <div style={S.searchResults}>
          {searchResults.map(u => (
            <div key={u.id} style={S.searchResult} onClick={() => openChat(u)}>
              <div style={{ ...S.avatar, width: 38, height: 38, fontSize: 16 }}>
                {u.username[0].toUpperCase()}
                <div style={isOnline(u.id) ? S.onlineDot : S.offlineDot} />
              </div>
              <div>
                <div style={S.chatName}>@{u.username}</div>
                <div style={isOnline(u.id) ? S.onlineStatus : S.offlineStatus}>{isOnline(u.id) ? '● в сети' : '● не в сети'}</div>
              </div>
            </div>
          ))}
        </div>
      )}
      <div style={S.folderTabs}>
        {folders.map(f => (
          <div key={f} style={activeFolder === f ? S.folderTabActive : S.folderTab} onClick={() => setActiveFolder(f)}>{f}</div>
        ))}
      </div>
      <div style={S.chatList}>
        {getVisibleChats().map(u => (
          <div key={u.id} style={S.chatItem}>
            <div style={S.avatar} onClick={() => openChat(u)}>
              {u.username[0].toUpperCase()}
              <div style={isOnline(u.id) ? S.onlineDot : S.offlineDot} />
            </div>
            <div style={S.chatInfo} onClick={() => openChat(u)}>
              <div style={S.chatName}>@{u.username}</div>
              <div style={S.chatSub}>{isOnline(u.id) ? 'в сети' : 'не в сети'}</div>
            </div>
            {unreadCounts[u.id] > 0 && <div style={S.unreadBadge}>{unreadCounts[u.id]}</div>}
            <div style={S.menuDot} onClick={() => setMenuUser(u)}>⋯</div>
          </div>
        ))}
        {getVisibleChats().length === 0 && (
          <div style={{ padding: 30, color: '#444', textAlign: 'center', fontSize: 14 }}>
            {activeFolder === 'Все' ? '🔍 Найди пользователя через поиск' : 'Нет чатов в этой папке'}
          </div>
        )}
      </div>
      <div style={S.folderManager}>
        {showFolderInput ? (
          <div style={{ display: 'flex', gap: 8 }}>
            <input style={{ ...S.searchInput, flex: 1 }} placeholder="Название папки" value={newFolderName} onChange={e => setNewFolderName(e.target.value)} onKeyDown={e => e.key === 'Enter' && addFolder()} autoFocus />
            <button style={{ ...S.sendBtn, width: 40, height: 40 }} onClick={addFolder}>+</button>
          </div>
        ) : (
          <button style={S.addFolderBtn} onClick={() => setShowFolderInput(true)}>+ Новая папка</button>
        )}
      </div>

      {menuUser && (
        <div style={S.overlay} onClick={() => setMenuUser(null)}>
          <div style={S.bottomSheet} onClick={e => e.stopPropagation()}>
            <div style={S.sheetTitle}>@{menuUser.username}</div>
            {folders.filter(f => f !== 'Все').map(f => (
              <div key={f} style={S.sheetItem} onClick={() => addToFolder(f, menuUser.id)}>
                <span>📁</span> Добавить в «{f}»
              </div>
            ))}
            {folders.filter(f => f !== 'Все').length === 0 && (
              <div style={{ color: '#666', textAlign: 'center', padding: 12, fontSize: 14 }}>Сначала создай папку</div>
            )}
            <div style={{ ...S.sheetItem, color: '#f87171' }} onClick={() => setMenuUser(null)}>✕ Закрыть</div>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div style={S.screen}>
      <div style={S.chatHeader}>
        <button style={S.backBtn} onClick={() => setScreen('list')}>‹</button>
        <div style={{ ...S.avatar, width: 38, height: 38, fontSize: 16 }}>
          {selectedUser?.username[0].toUpperCase()}
          <div style={isOnline(selectedUser?.id) ? S.onlineDot : S.offlineDot} />
        </div>
        <div>
          <div style={S.chatHeaderName}>@{selectedUser?.username}</div>
          <div style={isOnline(selectedUser?.id) ? S.onlineStatus : S.offlineStatus}>
            {isOnline(selectedUser?.id) ? '● в сети' : '● не в сети'}
          </div>
        </div>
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
    </div>
  );
}

export default App;
