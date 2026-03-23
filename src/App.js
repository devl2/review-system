import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from 'react-router-dom';
import ProfileTab from './Profile/ProfileTab';
import AuthorDashboard from './review/Review';

const API_URL = 'http://localhost:4000/api';

// Компонент входа и регистрации
function Auth({ setToken, setRole, setUsername, setUserId }) {
  const [showRegister, setShowRegister] = useState(false);
  const [form, setForm] = useState({ email: '', password: '', username: '', role: 'author' });
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const register = async () => {
    try {
      await axios.post(API_URL + '/register', form);
      alert('Регистрация успешна! Теперь войдите.');
      setShowRegister(false);
    } catch (e) {
      alert(e.response?.data?.message || 'Ошибка регистрации');
    }
  };

  const login = async () => {
    try {
      const res = await axios.post(API_URL + '/login', loginForm);
      setToken(res.data.token);
      setRole(res.data.role);
      setUsername(res.data.username);
      setUserId(res.data.userId);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.role);
      localStorage.setItem('username', res.data.username);
      localStorage.setItem('userId', res.data.userId);
      navigate('/profile');
    } catch (e) {
      alert(e.response?.data?.message || 'Ошибка входа');
    }
  };

  const loginAsAdmin = async () => {
    try {
      const adminEmail = 'admin@example.com';
      const adminPassword = 'adminpassword';

      const res = await axios.post(API_URL + '/login', {
        email: adminEmail,
        password: adminPassword,
      });
      setToken(res.data.token);
      setRole(res.data.role);
      setUsername(res.data.username);
      setUserId(res.data.userId);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.role);
      localStorage.setItem('username', res.data.username);
      localStorage.setItem('userId', res.data.userId);
      navigate('/profile');
    } catch (e) {
      alert(e.response?.data?.message || 'Ошибка входа как админ');
    }
  };

  // --- Новое: вход как гость (без регистрации)
  const enterAsGuest = () => {
    setToken(''); // Нет токена
    setRole('guest');
    setUsername('Гость');
    setUserId('');
    localStorage.setItem('role', 'guest');
    localStorage.setItem('username', 'Гость');
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    // Переход на профиль
    navigate('/profile');
  };

  return (
    <div style={{ padding: 20, maxWidth: 400, margin: 'auto' }}>
      {!showRegister ? (
        <>
          <h2>Вход</h2>
          <input
            placeholder="Email"
            value={loginForm.email}
            onChange={e => setLoginForm({ ...loginForm, email: e.target.value })}
          />
          <input
            type="password"
            placeholder="Пароль"
            value={loginForm.password}
            onChange={e => setLoginForm({ ...loginForm, password: e.target.value })}
          />
          <button onClick={login}>Войти</button>

          <button
            style={{
              marginTop: '10px',
              backgroundColor: '#d9534f',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              padding: '8px 12px',
              borderRadius: '4px',
              width: '100%',
              maxWidth: '400px',
            }}
            onClick={loginAsAdmin}
          >
            Войти как админ (тест(не работает))
          </button>

          {/* --- Новая кнопка --- */}
          <button
            style={{
              marginTop: '10px',
              backgroundColor: '#118bee',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              padding: '8px 12px',
              borderRadius: '4px',
              width: '100%',
              maxWidth: '400px',
            }}
            onClick={enterAsGuest}
          >
            Перейти на сайт без регистрации(тест)
          </button>

          <p style={{ fontSize: '0.9rem', marginTop: 10 }}>
            Нет аккаунта?{' '}
            <span
              style={{ color: '#118bee', cursor: 'pointer', textDecoration: 'underline' }}
              onClick={() => setShowRegister(true)}
            >
              Зарегистрируйтесь
            </span>
          </p>
        </>
      ) : (
        <>
          <h2>Регистрация</h2>
          <input
            placeholder="Имя"
            value={form.username}
            onChange={e => setForm({ ...form, username: e.target.value })}
          />
          <input
            placeholder="Email"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
          />
          <input
            type="password"
            placeholder="Пароль"
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
          />
          <select value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>
            <option value="author">Автор</option>
            <option value="reviewer">Рецензент</option>
            <option value="admin">Админ</option>
          </select>
          <button onClick={register}>Зарегистрироваться</button>
          <p style={{ fontSize: '0.9rem', marginTop: 10 }}>
            Уже есть аккаунт?{' '}
            <span
              style={{ color: '#118bee', cursor: 'pointer', textDecoration: 'underline' }}
              onClick={() => setShowRegister(false)}
            >
              Войдите
            </span>
          </p>
        </>
      )}
    </div>
  );
}

// Компонент профиля с функционалом по ролям
function Profile({ token, role, username, userId, logout }) {
  const [articles, setArticles] = useState([]);
  const [assignedArticles, setAssignedArticles] = useState([]);
  const [allArticles, setAllArticles] = useState([]);
  const [newArticle, setNewArticle] = useState({ title: '', content: '' });
  const [reviewContent, setReviewContent] = useState('');
  const [selectedArticleId, setSelectedArticleId] = useState(null);
  const [assignReviewerIds, setAssignReviewerIds] = useState('');

  const headers = { Authorization: 'Bearer ' + token };

  const loadMyArticles = async () => {
    try {
      const res = await axios.get(API_URL + '/articles/mine', { headers });
      setArticles(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  const loadAssignedArticles = async () => {
    try {
      const res = await axios.get(API_URL + '/articles/assigned', { headers });
      setAssignedArticles(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  const loadAllArticles = async () => {
    try {
      const res = await axios.get(API_URL + '/articles', { headers });
      setAllArticles(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    if (role === 'author') loadMyArticles();
    if (role === 'reviewer') loadAssignedArticles();
    if (role === 'admin') loadAllArticles();
    if (role === 'guest') loadAllArticles();
  }, [role]);

  const createArticle = async () => {
    try {
      await axios.post(API_URL + '/articles', newArticle, { headers });
      setNewArticle({ title: '', content: '' });
      loadMyArticles();
    } catch (e) {
      alert(e.response?.data?.message || 'Ошибка создания статьи');
    }
  };

  const submitReview = async (articleId) => {
    try {
      await axios.post(API_URL + `/articles/${articleId}/review`, { content: reviewContent }, { headers });
      setReviewContent('');
      setSelectedArticleId(null);
      loadAssignedArticles();
    } catch (e) {
      alert(e.response?.data?.message || 'Ошибка отправки рецензии');
    }
  };

  const assignReviewers = async (articleId) => {
    try {
      const ids = assignReviewerIds.split(',').map(id => id.trim());
      await axios.post(API_URL + `/articles/${articleId}/assign`, { reviewerIds: ids }, { headers });
      setAssignReviewerIds('');
      loadAllArticles();
    } catch (e) {
      alert(e.response?.data?.message || 'Ошибка назначения рецензентов');
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Привет, {username} ({role})</h2>
      <button onClick={logout}>Выйти</button>

      {role === 'author' && (
        <>
          <h3>Создать статью</h3>
          <input
            placeholder="Заголовок"
            value={newArticle.title}
            onChange={e => setNewArticle({ ...newArticle, title: e.target.value })}
          />
          <textarea
            placeholder="Текст статьи"
            value={newArticle.content}
            onChange={e => setNewArticle({ ...newArticle, content: e.target.value })}
          />
          <button onClick={createArticle}>Отправить статью</button>

          <h3>Мои статьи и отзывы</h3>
          {articles.map(a => (
            <div key={a._id} className="article-card">
              <b>{a.title}</b> - Статус: {a.status}
              <p>{a.content}</p>
              <h4>Отзывы:</h4>
              {a.reviews.length === 0 && <p>Нет отзывов</p>}
              {a.reviews.map(r => (
                <div key={r._id} className="review">
                  <b>{r.reviewerId?.username || 'Рецензент'}</b>: {r.content}
                </div>
              ))}
            </div>
          ))}
        </>
      )}

      {role === 'reviewer' && (
        <>
          <h3>Назначенные статьи</h3>
          {assignedArticles.map(a => (
            <div key={a._id} className="article-card">
              <b>{a.title}</b> от {a.authorId?.username}
              <p>{a.content}</p>
              {selectedArticleId === a._id ? (
                <>
                  <textarea
                    placeholder="Ваш отзыв"
                    value={reviewContent}
                    onChange={e => setReviewContent(e.target.value)}
                  />
                  <button onClick={() => submitReview(a._id)}>Отправить отзыв</button>
                  <button onClick={() => setSelectedArticleId(null)}>Отмена</button>
                </>
              ) : (
                <button onClick={() => setSelectedArticleId(a._id)}>Написать отзыв</button>
              )}
            </div>
          ))}
        </>
      )}

      {/* --- Новое: режим гостя --- */}
      {role === 'guest' && (
        <>
          <h3>Все статьи (только просмотр)</h3>
          {allArticles.map(a => (
            <div key={a._id} className="article-card">
              <b>{a.title}</b> от {a.authorId?.username} - Статус: {a.status}
              <p>{a.content}</p>
              <h4>Отзывы:</h4>
              {a.reviews.length === 0 && <p>Нет отзывов</p>}
              {a.reviews.map(r => (
                <div key={r._id} className="review">
                  <b>{r.reviewerId?.username || 'Рецензент'}</b>: {r.content}
                </div>
              ))}
            </div>
          ))}
          <p style={{ color: '#888', marginTop: 20 }}>В режиме гостя вы можете только просматривать статьи и отзывы.</p>
        </>
      )}

      {role === 'admin' && (
        <>
          <h3>Все статьи</h3>
          {allArticles.map(a => (
            <div key={a._id} className="article-card">
              <b>{a.title}</b> от {a.authorId?.username} - Статус: {a.status}
              <p>{a.content}</p>
              <p>Рецензенты: {a.assignedReviewers.map(r => r.username).join(', ') || 'Нет'}</p>
              <input
                placeholder="ID рецензентов через запятую"
                value={assignReviewerIds}
                onChange={e => setAssignReviewerIds(e.target.value)}
              />
              <button onClick={() => assignReviewers(a._id)}>Назначить рецензентов</button>
            </div>
          ))}
          <p>Чтобы назначить рецензентов, введите их userId через запятую (можно получить из базы данных или логов)</p>
        </>
      )}
    </div>
  );
}

// Приватный маршрут - если нет токена и не гость, перенаправляет на вход
function PrivateRoute({ token, children }) {
  const role = localStorage.getItem('role');
  if (!token && role !== 'guest') {
    return <Navigate to="/" />;
  }
  return children;
}

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [role, setRole] = useState(localStorage.getItem('role') || '');
  const [username, setUsername] = useState(localStorage.getItem('username') || '');
  const [userId, setUserId] = useState(localStorage.getItem('userId') || '');

  const logout = () => {
    setToken('');
    setRole('');
    setUsername('');
    setUserId('');
    localStorage.clear();
  };

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            token || role === 'guest' ? (
              <Navigate to="/profile" />
            ) : (
              <Auth setToken={setToken} setRole={setRole} setUsername={setUsername} setUserId={setUserId} />
            )
          }
        />
        <Route path="/profile" element={<ProfileTab />} />
        <Route path="/review" element={<AuthorDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
