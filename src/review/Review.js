import React, { useState } from 'react';
import './Review.css'

// Пример данных статей
const articlesMock = [
  {
    id: 1,
    title: 'Machine Learning Advances in 2025',
    author: 'Sarah Johnson',
    date: 'May 4, 2025',
    category: 'Technology',
    status: 'Pending Review',
    avatar: 'https://ui-avatars.com/api/?name=Sarah+Johnson&background=eee&color=333',
  },
  {
    id: 2,
    title: 'Blockchain in Healthcare',
    author: 'Michael Chen',
    date: 'May 3, 2025',
    category: 'Healthcare',
    status: 'In Progress',
    avatar: 'https://ui-avatars.com/api/?name=Michael+Chen&background=eee&color=333',
  },
  {
    id: 3,
    title: 'Sustainable Energy Solutions',
    author: 'Emma Watson',
    date: 'May 2, 2025',
    category: 'Environment',
    status: 'Reviewed',
    avatar: 'https://ui-avatars.com/api/?name=Emma+Watson&background=eee&color=333',
  },
];

// Вкладки
const tabs = [
  { key: 'profile', label: 'Profile' },
  { key: 'my', label: 'My Articles' },
  { key: 'submit', label: 'Submit Article' },
  { key: 'review', label: 'Review Articles' },
];

function AuthorDashboard() {
  const [activeTab, setActiveTab] = useState('review');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All Articles');
  const [currentPage, setCurrentPage] = useState(1);

  // Фильтрация и поиск
  const filteredArticles = articlesMock.filter(article => {
    const matchesFilter = filter === 'All Articles' || article.category === filter;
    const matchesSearch = article.title.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  // Пагинация
  const pageSize = 3;
  const totalPages = Math.ceil(filteredArticles.length / pageSize);
  const paginatedArticles = filteredArticles.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  // Статусы
  const statusStyles = {
    'Pending Review': { background: '#f7fafc', color: '#888' },
    'In Progress': { background: '#e7f3ff', color: '#1976d2' },
    'Reviewed': { background: '#eafbe7', color: '#2e7d32' },
  };

  // Список категорий для фильтра
  const categories = ['All Articles', ...Array.from(new Set(articlesMock.map(a => a.category)))];

  return (
    <div className="author-dashboard-container">
      {/* Заголовок профиля */}
      <div className="profile-header">
        <img
          src="https://ui-avatars.com/api/?name=John+Doe&background=ddd&color=333&size=80"
          alt="Avatar"
          className="profile-avatar"
        />
        <div>
          <h2>John Doe</h2>
          <div className="profile-role">Technology Writer</div>
        </div>
      </div>

      {/* Содержимое вкладок */}
      <div className="tab-content">
        <div className='review'>
          <div style={{ padding: '24px 0' }}>
            <h3 style={{ marginBottom: 18 }}>Articles Under Review</h3>
            <div style={{ display: 'flex', gap: 12, marginBottom: 18 }}>
              <select
                value={filter}
                onChange={e => { setFilter(e.target.value); setCurrentPage(1); }}
                style={{ padding: '6px 12px', borderRadius: 5, border: '1px solid #ccc' }}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Search articles..."
                value={search}
                onChange={e => { setSearch(e.target.value); setCurrentPage(1); }}
                style={{ padding: '6px 12px', borderRadius: 5, border: '1px solid #ccc', flex: 1 }}
              />
            </div>
            <div>
              {paginatedArticles.map(article => (
                <div key={article.id} className="article-card">
                  <img src={article.avatar} alt="" className="article-avatar" />
                  <div className="article-main">
                    <div className="article-title">{article.title}</div>
                    <div className="article-meta">
                      by {article.author} &nbsp;|&nbsp;
                      <span className="article-date">
                        <span role="img" aria-label="calendar">📅</span> Submitted: {article.date}
                      </span>
                      &nbsp;|&nbsp;
                      <span className="article-category">{article.category}</span>
                    </div>
                  </div>
                  <div className="article-status">
                    <span
                      className="status-pill"
                      style={statusStyles[article.status] || {}}
                    >
                      {article.status}
                    </span>
                    <button className="view-details-btn">View Details</button>
                  </div>
                </div>
              ))}
              {paginatedArticles.length === 0 && (
                <div style={{ color: '#aaa', padding: 32, textAlign: 'center' }}>No articles found.</div>
              )}
            </div>
            {/* Пагинация */}
            <div className="pagination">
              <button
                className="page-btn"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(p => p - 1)}
              >&#60;</button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i + 1}
                  className={`page-btn${currentPage === i + 1 ? ' active' : ''}`}
                  onClick={() => setCurrentPage(i + 1)}
                >{i + 1}</button>
              ))}
              <button
                className="page-btn"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(p => p + 1)}
              >&#62;</button>
              </div>
            </div>
          </div>
        </div>
    </div>
  );
}

export default AuthorDashboard;
