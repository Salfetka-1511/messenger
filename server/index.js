const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const supabase = createClient(
  'https://rhktjmfxrhevtdlzyibj.supabase.co',
  'sb_publishable_uLwpI_cKAvoC9wgATfuQIg_G4zKUHGn'
);

const JWT_SECRET = 'mysecretkey123';
const onlineUsers = {};

app.post('/register', async (req, res) => {
  const { username, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  const { data, error } = await supabase
    .from('users')
    .insert([{ username, password: hashed }])
    .select();
  if (error) return res.status(400).json({ error: error.message });
  res.json({ message: 'Registered!' });
});

app.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('username', username)
    .single();
  if (error || !data) return res.status(400).json({ error: 'User not found' });
  const valid = await bcrypt.compare(password, data.password);
  if (!valid) return res.status(400).json({ error: 'Wrong password' });
  const token = jwt.sign({ id: data.id, username: data.username }, JWT_SECRET);
  res.json({ token, username: data.username });
});

app.get('/users', async (req, res) => {
  const { data, error } = await supabase.from('users').select('id, username');
  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
});

app.post('/messages', async (req, res) => {
  const { sender_id, receiver_id, content } = req.body;
  const { data, error } = await supabase
    .from('messages')
    .insert([{ sender_id, receiver_id, content }])
    .select();
  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
});

app.get('/messages/:user1/:user2', async (req, res) => {
  const { user1, user2 } = req.params;
  const { data, error } = await supabase
    .from('messages')
    .select('*')
    .or(`and(sender_id.eq.${user1},receiver_id.eq.${user2}),and(sender_id.eq.${user2},receiver_id.eq.${user1})`)
    .order('created_at');
  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
});

app.post('/online', (req, res) => {
  const { userId } = req.body;
  if (userId) onlineUsers[userId] = Date.now();
  res.json({ ok: true });
});

app.get('/online', (req, res) => {
  res.json(onlineUsers);
});

app.listen(3000, () => console.log('Server running on port 3000'));
