import React, { useState, useEffect, useRef } from 'react';

const API = 'https://messenger-end7.onrender.com';
const COLORS = ['#a855f7','#ec4899','#3b82f6','#10b981','#f59e0b','#ef4444','#06b6d4','#fff'];

const S = {
  app: { fontFamily: 'sans-serif', height: '100dvh', width: '100vw', background: '#0d0d1a', color: '#fff', overflow: 'hidden', position: 'fixed', top: 0, left: 0 },
  center: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100dvh', gap: 12, background: '#0d0d1a', padding: '0 24px', boxSizing: 'border-box' },
  title: { fontSize: 38, fontWeight: 'bold', color: '#a855f7', marginBottom: 4 },
  subtitle: { color: '#666', marginBottom: 16, fontSize: 14 },
  input: { padding: '13px 16px', borderRadius: 12, border: '1px solid #3b1f6e', background: '#1a1a2e', color: '#fff', width: '100%', maxWidth: 340, fontSize: 16, outline: 'none', boxSizing: 'border-box' },
  btn: { padding: '13px', borderRadius: 12, background: 'linear-gradient(135deg, #7c3aed, #a855f7)', color: '#fff', border: 'none', fontSize: 16, cursor: 'pointer', width: '100%', maxWidth: 340 },
  btnSecondary: { padding: '13px', borderRadius: 12, background: 'transparent', color: '#a855f7', border: '1px solid #a855f7', fontSize: 16, cursor: 'pointer', width: '100%', maxWidth: 340 },
  btnDanger: { padding: '13px', borderRadius: 12, background: 'transparent', color: '#ef4444', border: '1px solid #ef4444', fontSize: 16, cursor: 'pointer', width: '100%', maxWidth: 340 },
  error: { color: '#f87171', fontSize: 13 },
  screen: { position: 'fixed', top: 0, left: 0, width: '100vw', height: '100dvh', background: '#0d0d1a', display: 'flex', flexDirection: 'column' },
  header: { padding: '12px 16px', background: '#111127', borderBottom: '1px solid #2d1b69', display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0, paddingTop: 'max(12px, env(safe-area-inset-top))' },
  headerTitle: { color: '#a855f7', fontWeight: 'bold', fontSize: 20, flex: 1 },
  backBtn: { width: 36, height: 36, borderRadius: '50%', background: '#1a1a2e', border: 'none', color: '#a855f7', fontSize: 22, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  searchBox: { padding: '10px 14px', borderBottom: '1px solid #2d1b69' },
  searchInput: { width: '100%', padding: '10px 14px', borderRadius: 20, border: '1px solid #3b1f6e', background: '#1a1a2e', color: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box' },
  folderTabs: { display: 'flex', padding: '8px 14px', gap: 8, borderBottom: '1px solid #2d1b69', overflowX: 'auto' },
  folderTab: { padding: '5px 14px', borderRadius: 16, background: '#1a1a2e', color: '#888', fontSize: 13, cursor: 'pointer', whiteSpace: 'nowrap', border: '1px solid #2d1b69', flexShrink: 0 },
  folderTabActive: { padding: '5px 14px', borderRadius: 16, background: '#7c3aed', color: '#fff', fontSize: 13, cursor: 'pointer', whiteSpace: 'nowrap', border: 'none', flexShrink: 0 },
  chatList: { flex: 1, overflowY: 'auto' },
  chatItem: { padding: '12px 16px', cursor: 'pointer', borderBottom: '1px solid #1a1a2e', display: 'flex', alignItems: 'center', gap: 12 },
  avatar: { width: 48, height: 48, borderRadius: '50%', background: 'linear-gradient(135deg, #7c3aed, #a855f7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: 20, flexShrink: 0, position: 'relative', overflow: 'hidden' },
  onlineDot: { position: 'absolute', bottom: 2, right: 2, width: 12, height: 12, borderRadius: '50%', background: '#22c55e', border: '2px solid #0d0d1a', zIndex: 2 },
  offlineDot: { position: 'absolute', bottom: 2, right: 2, width: 12, height: 12, borderRadius: '50%', background: '#555', border: '2px solid #0d0d1a', zIndex: 2 },
  chatInfo: { flex: 1, minWidth: 0 },
  chatName: { fontSize: 15, fontWeight: '500', marginBottom: 2 },
  chatSub: { color: '#666', fontSize: 13 },
  unreadBadge: { background: '#a855f7', color: '#fff', borderRadius: 10, minWidth: 22, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 'bold', padding: '0 6px' },
  menuDot: { width: 28, height: 28, borderRadius: '50%', background: '#1a1a2e', border: '1px solid #3b1f6e', color: '#a855f7', fontSize: 16, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  folderManager: { padding: '10px 14px', borderTop: '1px solid #2d1b69' },
  addFolderBtn: { width: '100%', padding: '9px', borderRadius: 10, background: 'transparent', color: '#a855f7', border: '1px dashed #7c3aed', fontSize: 13, cursor: 'pointer' },
  chatHeader: { padding: '12px 16px', background: '#111127', borderBottom: '1px solid #2d1b69', display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0, paddingTop: 'max(12px, env(safe-area-inset-top))' },
  onlineStatus: { color: '#22c55e', fontSize: 12 },
  offlineStatus: { color: '#555', fontSize: 12 },
  messages: { flex: 1, overflowY: 'auto', padding: '14px 12px', display: 'flex', flexDirection: 'column', gap: 8 },
  msgMine: { alignSelf: 'flex-end', background: 'linear-gradient(135deg, #7c3aed, #a855f7)', color: '#fff', padding: '10px 14px', borderRadius: '18px 18px 4px 18px', maxWidth: '78%', fontSize: 15, wordBreak: 'break-word' },
  msgOther: { alignSelf: 'flex-start', background: '#1e1b4b', color: '#fff', padding: '10px 14px', borderRadius: '18px 18px 18px 4px', maxWidth: '78%', fontSize: 15, border: '1px solid #2d1b69', wordBreak: 'break-word' },
  msgTime: { fontSize: 11, opacity: 0.6, marginTop: 4, textAlign: 'right' },
  inputArea: { display: 'flex', padding: '10px 12px', gap: 8, background: '#111127', borderTop: '1px solid #2d1b69', alignItems: 'center', paddingBottom: 'max(10px, env(safe-area-inset-bottom))' },
  msgInput: { flex: 1, padding: '11px 16px', borderRadius: 24, border: '1px solid #3b1f6e', background: '#1a1a2e', color: '#fff', fontSize: 15, outline: 'none' },
  sendBtn: { width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg, #7c3aed, #a855f7)', color: '#fff', border: 'none', fontSize: 20, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  overlay: { position: 'fixed', top: 0, left: 0, width: '100vw', height: '100dvh', background: 'rgba(0,0,0,0.7)', zIndex: 200, display: 'flex', alignItems: 'flex-end' },
  bottomSheet: { background: '#1a1a2e', width: '100%', borderRadius: '20px 20px 0 0', padding: '20px 16px', border: '1px solid #3b1f6e', maxHeight: '80dvh', overflowY: 'auto' },
  sheetTitle: { color: '#888', fontSize: 13, marginBottom: 12, textAlign: 'center' },
  sheetItem: { padding: '13px 16px', borderRadius: 10, cursor: 'pointer', color: '#fff', fontSize: 15, display: 'flex', alignItems: 'center', gap: 10 },
  searchResults: { background: '#111127', borderBottom: '1px solid #2d1b69' },
  searchResult: { padding: '12px 16px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12, borderBottom: '1px solid #1a1a2e' },
  profilePage: { flex: 1, overflowY: 'auto', padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: 16 },
  profileAvatar: { width: 90, height: 90, borderRadius: '50%', background: 'linear-gradient(135deg, #7c3aed, #a855f7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: 36, margin: '0 auto', cursor: 'pointer', overflow: 'hidden', position: 'relative' },
  profileCard: { background: '#111127', borderRadius: 16, padding: 16, border: '1px solid #2d1b69' },
  profileLabel: { color: '#666', fontSize: 12, marginBottom: 4 },
  profileValue: { fontSize: 15, color: '#fff' },
  profileInput: { width: '100%', padding: '11px 14px', borderRadius: 10, border: '1px solid #3b1f6e', background: '#0d0d1a', color: '#fff', fontSize: 15, outline: 'none', boxSizing: 'border-box' },
  colorPicker: { display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 8 },
  colorDot: { width: 28, height: 28, borderRadius: '50%', cursor: 'pointer', border: '2px solid transparent' },
};

function Avatar({ profile, username, size = 48, fontSize = 20 }) {
  const style = { ...S.avatar, width: size, height: size, fontSize };
  if (profile?.avatar) {
    return <div style={style}><img src={profile.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>;
  }
  return <div style={{ ...style, background: `linear-gradient(135deg, ${profile?.name_color || '#7c3aed'}, #1a1a2e)` }}>{username?.[0]?.toUpperCase()}</div>;
}

function App() {
  const [screen, setScreen] = useState('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [myUser, setMyUser] = useState(null);
  const [myProfile, setMyProfile] = useState(null);
  const [users, setUsers] = useState([]);
  const [profiles, setProfiles] = useState({});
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
  const [menuUser, setMenuUser] = useState(null);
  const [viewProfile, setViewProfile] = useState(null);
  const [editName, setEditName] = useState('');
  const [editBio, setEditBio] = useState('');
  const [editColor, setEditColor] = useState('#a855f7');
  const [editAvatar, setEditAvatar] = useState('');
  const messagesEnd = useRef(null);
  const fileRef = useRef(null);

  const getFolderKey = (uid) => `salfetka_folders_${uid}`;
  const getFolderChatsKey = (uid) => `salfetka_folderchats_${uid}`;

  useEffect(() => {
    if (myUser) {
      const f = JSON.parse(localStorage.getItem(getFolderKey(myUser.id)) || '["Все"]');
      const fc = JSON.parse(localStorage.getItem(getFolderChatsKey(myUser.id)) || '{}');
      setFolders(f);
      setFolderChats(fc);
    }
  }, [myUser]);

  const saveFolders = (f, fc, uid) => {
    localStorage.setItem(getFolderKey(uid), JSON.stringify(f));
    localStorage.setItem(getFolderChatsKey(uid), JSON.stringify(fc));
  };

  useEffect(() => { if (messagesEnd.current) messagesEnd.current.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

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

  const loadProfile = async (userId) => {
    if (profiles[userId]) return profiles[userId];
    const res = await fetch(`${API}/profile/${userId}`);
    const data = await res.json();
    if (data) setProfiles(p => ({ ...p, [userId]: data }));
    return data;
  };

  const handleSearch = (q) => {
    setSearchQuery(q);
    if (!q) { setSearchResults([]); return; }
    setSearchResults(users.filter(u => u.username.toLowerCase().includes(q.toLowerCase()) && u.id !== myUser?.id));
  };

  const openChat = async (u) => {
    setSelectedUser(u);
    setSearchQuery('');
    setSearchResults([]);
    if (!activeChats.find(c => c.id === u.id)) setActiveChats(p => [...p, u]);
    await loadProfile(u.id);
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
    const prof = await (await fetch(`${API}/profile/${me.id}`)).json();
    setMyProfile(prof);
    if (prof) { setEditName(prof.display_name || ''); setEditBio(prof.bio || ''); setEditColor(prof.name_color || '#a855f7'); setEditAvatar(prof.avatar || ''); }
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

  const saveProfile = async () => {
    const res = await fetch(`${API}/profile`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ user_id: myUser.id, display_name: editName, bio: editBio, name_color: editColor, avatar: editAvatar }) });
    const data = await res.json();
    setMyProfile(data);
    setProfiles(p => ({ ...p, [myUser.id]: data }));
    setScreen('list');
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setEditAvatar(ev.target.result);
    reader.readAsDataURL(file);
  };

  const addFolder = () => {
    if (!newFolderName.trim()) return;
    if (folders.filter(f => f !== 'Все').length >= 3) { alert('Максимум 3 папки!'); return; }
    if (folders.includes(newFolderName.trim())) return;
    const newF = [...folders, newFolderName.trim()];
    const newFC = { ...folderChats, [newFolderName.trim()]: [] };
    setFolders(newF);
    setFolderChats(newFC);
    saveFolders(newF, newFC, myUser.id);
    setNewFolderName('');
    setShowFolderInput(false);
  };

  const deleteFolder = (folder) => {
    const newF = folders.filter(f => f !== folder);
    const newFC = { ...folderChats };
    delete newFC[folder];
    setFolders(newF);
    setFolderChats(newFC);
    saveFolders(newF, newFC, myUser.id);
    if (activeFolder === folder) setActiveFolder('Все');
    setMenuUser(null);
  };

  const addToFolder = (folder, userId) => {
    const newFC = { ...folderChats, [folder]: [...new Set([...(folderChats[folder] || []), userId])] };
    setFolderChats(newFC);
    saveFolders(folders, newFC, myUser.id);
    setMenuUser(null);
  };

  const getVisibleChats = () => activeFolder === 'Все' ? activeChats : activeChats.filter(u => (folderChats[activeFolder] || []).includes(u.id));
  const isOnline = (id) => onlineUsers[id] && Date.now() - onlineUsers[id] < 30000;
  const formatTime = (iso) => new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const getProfile = (id) => profiles[id];
  const getDisplayName = (u) => { const p = getProfile(u.id); return p?.display_name || u.username; };
  const getNameColor = (u) => { const p = getProfile(u.id); return p?.name_color || '#fff'; };

  if (screen === 'login') return (
    <div style={S.app}><div style={S.center}>
      <div style={S.title}>✦ Salfetka</div>
      <div style={S.subtitle}>Войди в аккаунт</div>
      {error && <div style={S.error}>{error}</div>}
      <input style={S.input} placeholder="Юзернейм" value={username} onChange={e => setUsername(e.target.value)} />
      <input style={S.input} placeholder="Пароль" type="password" value={password} onChange={e => setPassword(e.target.value)} />
      <button style={S.btn} onClick={handleLogin}>Войти</button>
      <button style={S.btnSecondary} onClick={() => setScreen('register')}>Регистрация</button>
    </div></div>
  );

  if (screen === 'register') return (
    <div style={S.app}><div style={S.center}>
      <div style={S.title}>✦ Salfetka</div>
      <div style={S.subtitle}>Создай аккаунт</div>
      {error && <div style={S.error}>{error}</div>}
      <input style={S.input} placeholder="Юзернейм" value={username} onChange={e => setUsername(e.target.value)} />
      <input style={S.input} placeholder="Пароль" type="password" value={password} onChange={e => setPassword(e.target.value)} />
      <button style={S.btn} onClick={handleRegister}>Создать аккаунт</button>
      <button style={S.btnSecondary} onClick={() => setScreen('login')}>Уже есть аккаунт</button>
    </div></div>
  );

  if (screen === 'editProfile') return (
    <div style={S.screen}>
      <div style={S.header}>
        <button style={S.backBtn} onClick={() => setScreen('list')}>‹</button>
        <div style={{ ...S.headerTitle }}>Мой профиль</div>
        <button style={{ ...S.btn, width: 'auto', padding: '8px 16px', fontSize: 14 }} onClick={saveProfile}>Сохранить</button>
      </div>
      <div style={S.profilePage}>
        <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleAvatarChange} />
        <div style={{ textAlign: 'center' }}>
          <div style={{ ...S.profileAvatar, margin: '0 auto' }} onClick={() => fileRef.current.click()}>
            {editAvatar ? <img src={editAvatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <span style={{ fontSize: 36 }}>{myUser?.username?.[0]?.toUpperCase()}</span>}
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(0,0,0,0.5)', fontSize: 11, padding: '4px 0', color: '#fff' }}>Изменить</div>
          </div>
        </div>
        <div style={S.profileCard}>
          <div style={S.profileLabel}>Имя (отображаемое)</div>
          <input style={S.profileInput} placeholder="Введи имя..." value={editName} onChange={e => setEditName(e.target.value)} />
        </div>
        <div style={S.profileCard}>
          <div style={S.profileLabel}>Юзернейм</div>
          <div style={{ ...S.profileValue, color: '#666' }}>@{myUser?.username}</div>
        </div>
        <div style={S.profileCard}>
          <div style={S.profileLabel}>О себе</div>
          <textarea style={{ ...S.profileInput, minHeight: 80, resize: 'none' }} placeholder="Расскажи о себе..." value={editBio} onChange={e => setEditBio(e.target.value)} />
        </div>
        <div style={S.profileCard}>
          <div style={S.profileLabel}>Цвет имени</div>
          <div style={S.colorPicker}>
            {COLORS.map(c => (
              <div key={c} style={{ ...S.colorDot, background: c, borderColor: editColor === c ? '#fff' : 'transparent', transform: editColor === c ? 'scale(1.2)' : 'scale(1)' }} onClick={() => setEditColor(c)} />
            ))}
          </div>
          <div style={{ marginTop: 8, color: editColor, fontWeight: 'bold', fontSize: 15 }}>{editName || myUser?.username}</div>
        </div>
      </div>
    </div>
  );

  if (screen === 'viewProfile') return (
    <div style={S.screen}>
      <div style={S.header}>
        <button style={S.backBtn} onClick={() => setScreen(viewProfile?.id === myUser?.id ? 'list' : 'chat')}>‹</button>
        <div style={S.headerTitle}>Профиль</div>
      </div>
      <div style={S.profilePage}>
        <div style={{ textAlign: 'center', paddingTop: 10 }}>
          <div style={{ ...S.profileAvatar, width: 100, height: 100, fontSize: 40, margin: '0 auto' }}>
            {profiles[viewProfile?.id]?.avatar
              ? <img src={profiles[viewProfile?.id]?.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              : viewProfile?.username?.[0]?.toUpperCase()}
          </div>
          <div style={{ fontSize: 22, fontWeight: 'bold', color: profiles[viewProfile?.id]?.name_color || '#fff', marginTop: 12 }}>
            {profiles[viewProfile?.id]?.display_name || viewProfile?.username}
          </div>
          <div style={{ color: '#666', fontSize: 14, marginTop: 4 }}>@{viewProfile?.username}</div>
          <div style={{ marginTop: 6 }}>
            <span style={{ color: isOnline(viewProfile?.id) ? '#22c55e' : '#555', fontSize: 13 }}>
              {isOnline(viewProfile?.id) ? '● в сети' : '● не в сети'}
            </span>
          </div>
        </div>
        {profiles[viewProfile?.id]?.bio && (
          <div style={S.profileCard}>
            <div style={S.profileLabel}>О себе</div>
            <div style={S.profileValue}>{profiles[viewProfile?.id]?.bio}</div>
          </div>
        )}
        {viewProfile?.id !== myUser?.id && (
          <button style={S.btn} onClick={() => { openChat(viewProfile); }}>Написать сообщение</button>
        )}
        {viewProfile?.id === myUser?.id && (
          <button style={S.btnSecondary} onClick={() => setScreen('editProfile')}>Редактировать профиль</button>
        )}
      </div>
    </div>
  );

  if (screen === 'list') return (
    <div style={S.screen}>
      <div style={S.header}>
        <div style={{ cursor: 'pointer' }} onClick={() => { setViewProfile(myUser); loadProfile(myUser.id); setScreen('viewProfile'); }}>
          <Avatar profile={myProfile} username={myUser?.username} size={36} fontSize={16} />
        </div>
        <div style={S.headerTitle}>✦ Salfetka</div>
        <div style={{ color: '#888', fontSize: 13 }}>@{myUser?.username}</div>
      </div>
      <div style={S.searchBox}>
        <input style={S.searchInput} placeholder="🔍 Найти пользователя..." value={searchQuery} onChange={e => handleSearch(e.target.value)} />
      </div>
      {searchResults.length > 0 && (
        <div style={S.searchResults}>
          {searchResults.map(u => (
            <div key={u.id} style={S.searchResult} onClick={() => openChat(u)}>
              <div style={{ position: 'relative' }}>
                <Avatar profile={getProfile(u.id)} username={u.username} size={38} fontSize={16} />
                <div style={isOnline(u.id) ? { ...S.onlineDot, position: 'absolute' } : { ...S.offlineDot, position: 'absolute' }} />
              </div>
              <div>
                <div style={{ ...S.chatName, color: getNameColor(u) }}>{getDisplayName(u)}</div>
                <div style={{ color: '#666', fontSize: 12 }}>@{u.username}</div>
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
            <div style={{ position: 'relative', flexShrink: 0 }} onClick={() => openChat(u)}>
              <Avatar profile={getProfile(u.id)} username={u.username} />
              <div style={isOnline(u.id) ? S.onlineDot : S.offlineDot} />
            </div>
            <div style={S.chatInfo} onClick={() => openChat(u)}>
              <div style={{ ...S.chatName, color: getNameColor(u) }}>{getDisplayName(u)}</div>
              <div style={S.chatSub}>@{u.username} · {isOnline(u.id) ? 'в сети' : 'не в сети'}</div>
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
          folders.filter(f => f !== 'Все').length < 3 && <button style={S.addFolderBtn} onClick={() => setShowFolderInput(true)}>+ Новая папка</button>
        )}
      </div>

      {menuUser && (
        <div style={S.overlay} onClick={() => setMenuUser(null)}>
          <div style={S.bottomSheet} onClick={e => e.stopPropagation()}>
            <div style={S.sheetTitle}>@{menuUser.username}</div>
            <div style={S.sheetItem} onClick={() => { setViewProfile(menuUser); loadProfile(menuUser.id); setMenuUser(null); setScreen('viewProfile'); }}>
              👤 Посмотреть профиль
            </div>
            {folders.filter(f => f !== 'Все').map(f => (
              <div key={f} style={S.sheetItem} onClick={() => addToFolder(f, menuUser.id)}>
                📁 Добавить в «{f}»
              </div>
            ))}
            {folders.filter(f => f !== 'Все').length === 0 && <div style={{ color: '#666', textAlign: 'center', padding: 8, fontSize: 13 }}>Создай папку сначала</div>}
            <div style={{ borderTop: '1px solid #2d1b69', marginTop: 8, paddingTop: 8 }}>
              {folders.filter(f => f !== 'Все').map(f => (
                <div key={f} style={{ ...S.sheetItem, color: '#ef4444' }} onClick={() => deleteFolder(f)}>
                  🗑 Удалить папку «{f}»
                </div>
              ))}
            </div>
            <div style={{ ...S.sheetItem, color: '#888' }} onClick={() => setMenuUser(null)}>✕ Закрыть</div>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div style={S.screen}>
      <div style={S.chatHeader}>
        <button style={S.backBtn} onClick={() => setScreen('list')}>‹</button>
        <div style={{ position: 'relative', cursor: 'pointer' }} onClick={() => { setViewProfile(selectedUser); setScreen('viewProfile'); }}>
          <Avatar profile={getProfile(selectedUser?.id)} username={selectedUser?.username} size={38} fontSize={16} />
          <div style={isOnline(selectedUser?.id) ? { ...S.onlineDot, position: 'absolute' } : { ...S.offlineDot, position: 'absolute' }} />
        </div>
        <div style={{ cursor: 'pointer', flex: 1 }} onClick={() => { setViewProfile(selectedUser); setScreen('viewProfile'); }}>
          <div style={{ color: getNameColor(selectedUser), fontWeight: 'bold', fontSize: 16 }}>{getDisplayName(selectedUser)}</div>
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
