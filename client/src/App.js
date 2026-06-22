import React, { useState, useEffect, useRef } from 'react';

const API = 'https://messenger-end7.onrender.com';

function App() {
  const [screen, setScreen] = useState('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [token, setToken] = useState('');
  const [myUser, setMyUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [error, setError] = useState('');
  const messagesEnd = useRef(null);

  useEffect(() => {
    if (messagesEnd.current) {
      messagesEnd.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  useEffect(() => {
    if (selectedUser && myUser) {
      const interval = setInterval(() => loadMessages(), 2000);
      return () => clearInterval(interval);
    }
  }, [selectedUser, myUser]);

  const loadMessages = async () => {
    if (!myUser || !selectedUser) return;
    const res = await fetch(`${API}/messages/${myUser.id}/${selectedUser.id}`);
    const data = await res.json();
    setMessages(data);
  };

  const loadUsers = async () => {
    const res = await fetch(`${API}/users`);
    const data = await res.json();
    setUsers(data);
  };

  const handleRegister = async () => {
    setError('');
    const res = await fetch(`${API}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    if (data.error) return setError(data.error);
    setScreen('login');
  };

  const handleLogin = async () => {
    setError('');
    const res = await fetch(`${API}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    if (data.error) return setError(data.error);
    setToken(data.token);
    setMyUser({ username: data.username });
    const usersRes = await fetch(`${API}/users`);
    const usersData = await usersRes.json();
    setUsers(usersData);
    const me = usersData.find(u => u.username === data.username);
    setMyUser(me);
    setScreen('chat');
    loadUsers();
  };

  const handleSend = async () => {
    if (!newMessage.trim()) return;
    await fetch(`${API}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sender_id: myUser.id,
        receiver_id: selectedUser.id,
        content: newMessage,
      }),
    });
    setNewMessage('');
    loadMessages();
  };

  const styles = {
    app: { fontFamily: 'sans-serif', height: '100vh', display: 'flex', flexDirection: 'column', background: '#f0f2f5' },
    center: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', gap: 10 },
    input: { padding: '10px', borderRadius: 8, border: '1px solid #ccc', width: 250, fontSize: 16 },
    btn: { padding: '10px 20px', borderRadius: 8, background: '#0084ff', color: '#fff', border: 'none', fontSize: 16, cursor: 'pointer' },
    sidebar: { width: 250, background: '#fff', borderRight: '1px solid #ddd', overflowY: 'auto' },
    userItem: { padding: '15px', cursor: 'pointer', borderBottom: '1px solid #eee' },
    chatArea: { flex: 1, display: 'flex', flexDirection: 'column' },
    messages: { flex: 1, overflowY: 'auto', padding: 20, display: 'flex', flexDirection: 'column', gap: 8 },
    msgMine: { alignSelf: 'flex-end', background: '#0084ff', color: '#fff', padding: '8px 14px', borderRadius: 18, maxWidth: '70%' },
    msgOther: { alignSelf: 'flex-start', background: '#fff', color: '#000', padding: '8px 14px', borderRadius: 18, maxWidth: '70%', border: '1px solid #eee' },
    inputArea: { display: 'flex', padding: 10, gap: 10, background: '#fff', borderTop: '1px solid #ddd' },
    msgInput: { flex: 1, padding: 10, borderRadius: 20, border: '1px solid #ccc', fontSize: 16 },
  };

  if (screen === 'login') return (
    <div style={styles.app}>
      <div style={styles.center}>
        <h2>💬 Messenger</h2>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <input style={styles.input} placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
        <input style={styles.input} placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        <button style={styles.btn} onClick={handleLogin}>Login</button>
        <button style={{ ...styles.btn, background: '#42b883' }} onClick={() => setScreen('register')}>Register</button>
      </div>
    </div>
  );

  if (screen === 'register') return (
    <div style={styles.app}>
      <div style={styles.center}>
        <h2>📝 Register</h2>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <input style={styles.input} placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
        <input style={styles.input} placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        <button style={styles.btn} onClick={handleRegister}>Register</button>
        <button style={{ ...styles.btn, background: '#888' }} onClick={() => setScreen('login')}>Back</button>
      </div>
    </div>
  );

  return (
    <div style={{ ...styles.app, flexDirection: 'row' }}>
      <div style={styles.sidebar}>
        <div style={{ padding: 15, fontWeight: 'bold', borderBottom: '1px solid #ddd' }}>👤 {myUser?.username}</div>
        {users.filter(u => u.id !== myUser?.id).map(u => (
          <div key={u.id} style={{ ...styles.userItem, background: selectedUser?.id === u.id ? '#e7f3ff' : '#fff' }} onClick={() => { setSelectedUser(u); loadMessages(); }}>
            💬 {u.username}
          </div>
        ))}
      </div>
      <div style={styles.chatArea}>
        {!selectedUser ? (
          <div style={styles.center}><p>Выбери пользователя слева</p></div>
        ) : (
          <>
            <div style={{ padding: 15, background: '#fff', borderBottom: '1px solid #ddd', fontWeight: 'bold' }}>💬 {selectedUser.username}</div>
            <div style={styles.messages}>
              {messages.map(m => (
                <div key={m.id} style={m.sender_id === myUser?.id ? styles.msgMine : styles.msgOther}>{m.content}</div>
              ))}
              <div ref={messagesEnd} />
            </div>
            <div style={styles.inputArea}>
              <input style={styles.msgInput} placeholder="Написать сообщение..." value={newMessage} onChange={e => setNewMessage(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSend()} />
              <button style={styles.btn} onClick={handleSend}>➤</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
