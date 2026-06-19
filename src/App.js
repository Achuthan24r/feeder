import { useEffect, useMemo, useState } from 'react';
import './App.css';

const initialUser = {
  name: '',
  email: '',
  city: '',
  interest: '',
};

const morningFeeds = [
  {
    id: 1,
    category: 'World',
    title: 'Global markets open higher after strong job data.',
    time: '7:15 AM',
    summary: 'Investors are reacting positively to better-than-expected hiring numbers and easing inflation expectations.',
  },
  {
    id: 2,
    category: 'Technology',
    title: 'AI startups announce new tools for education and productivity.',
    time: '7:40 AM',
    summary: 'New products focus on personalized learning, coding assistance, and smarter automation for small businesses.',
  },
  {
    id: 3,
    category: 'Health',
    title: 'Experts share simple routines to improve morning energy.',
    time: '8:00 AM',
    summary: 'Morning hydration, light exercise, and balanced breakfasts remain the top habits recommended by health coaches.',
  },
  {
    id: 4,
    category: 'Lifestyle',
    title: 'City councils launch new weekend programs for families.',
    time: '8:25 AM',
    summary: 'Community events and outdoor activities aim to encourage local participation and safer public spaces.',
  },
];

function App() {
  const [formData, setFormData] = useState(initialUser);
  const [savedUser, setSavedUser] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const storedUser = localStorage.getItem('user-profile');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setSavedUser(parsedUser);
        setFormData(parsedUser);
      } catch (error) {
        localStorage.removeItem('user-profile');
      }
    }
  }, []);

  const today = useMemo(() => {
    return new Intl.DateTimeFormat('en', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date());
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedUser = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      city: formData.city.trim(),
      interest: formData.interest.trim(),
    };

    if (!trimmedUser.name || !trimmedUser.email || !trimmedUser.city) {
      setMessage('Please fill in your name, email, and city.');
      return;
    }

    setSavedUser(trimmedUser);
    localStorage.setItem('user-profile', JSON.stringify(trimmedUser));
    setMessage(`Welcome back, ${trimmedUser.name}! Your profile is saved.`);
  };

  return (
    <div className="app-shell">
      <header className="top-bar">
        <div>
          <p className="eyebrow">Daily briefing</p>
          <h1>
            Good morning{savedUser?.name ? `, ${savedUser.name}` : ''}
          </h1>
        </div>
        <div className="top-bar-meta">
          <span>{today}</span>
          <span>24°C · Sunny</span>
        </div>
      </header>

      <main className="dashboard">
        <section className="profile-panel">
          <div>
            <p className="section-label">Your profile</p>
            <h2>Save your details</h2>
          </div>

          <form className="profile-form" onSubmit={handleSubmit}>
            <label>
              Full name
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Jordan Lee"
              />
            </label>
            <label>
              Email
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="jordan@email.com"
              />
            </label>
            <label>
              City
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="New York"
              />
            </label>
            <label>
              Interest
              <input
                type="text"
                name="interest"
                value={formData.interest}
                onChange={handleChange}
                placeholder="Technology"
              />
            </label>
            <button type="submit">Save profile</button>
          </form>

          {message && <p className="message">{message}</p>}

          {savedUser && (
            <div className="saved-card">
              <p className="section-label">Saved info</p>
              <h3>{savedUser.name}</h3>
              <p>{savedUser.email}</p>
              <p>{savedUser.city}</p>
              {savedUser.interest && <span>{savedUser.interest}</span>}
            </div>
          )}
        </section>

        <section className="news-panel">
          <div className="news-header">
            <div>
              <p className="section-label">Morning feed</p>
              <h2>Top headlines</h2>
            </div>
            <span>Updated 8:30 AM</span>
          </div>

          <div className="news-list">
            {morningFeeds.map((feed) => (
              <article className="news-card" key={feed.id}>
                <p className="news-category">{feed.category}</p>
                <h3>{feed.title}</h3>
                <p className="news-time">{feed.time}</p>
                <p>{feed.summary}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
