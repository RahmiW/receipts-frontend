import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signupUser, loginUser } from '../lib/api';
import { saveSession } from '../lib/auth';
import { SPORTS } from '../lib/sports';
import './AuthPage.css';

function SignupPage() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [bio, setBio] = useState('');
  const [selectedSports, setSelectedSports] = useState([]);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  function toggleSport(sport) {
    setSelectedSports((prev) =>
      prev.includes(sport) ? prev.filter((s) => s !== sport) : [...prev, sport]
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      await signupUser({ userName, password, bio, preferredTags: selectedSports });
      const { token, user } = await loginUser(userName, password);
      saveSession(token, user);
      navigate('/feed', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card auth-card--wide">
        <h1>Sign Up</h1>
        <form onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="userName">Username</label>
            <input
              id="userName"
              name="userName"
              type="text"
              autoComplete="username"
              autoFocus
              value={userName}
              onChange={(event) => setUserName(event.target.value)}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="bio">Bio (optional)</label>
            <textarea
              id="bio"
              name="bio"
              value={bio}
              onChange={(event) => setBio(event.target.value)}
            />
          </div>
          <div className="field">
            <label>Preferred Sports (optional)</label>
            <p className="field-hint">Skip this and we&apos;ll show you everything.</p>
            <div className="tag-grid">
              {SPORTS.map((sport) => {
                const isSelected = selectedSports.includes(sport.value);
                return (
                  <button
                    key={sport.value}
                    type="button"
                    className={`tag-chip${isSelected ? ' is-selected' : ''}`}
                    aria-pressed={isSelected}
                    onClick={() => toggleSport(sport.value)}
                  >
                    {sport.label}
                  </button>
                );
              })}
            </div>
          </div>
          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" className="auth-submit" disabled={isSubmitting}>
            {isSubmitting ? 'Creating account…' : 'Sign Up'}
          </button>
        </form>
        <p className="auth-switch">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </div>
  );
}

export default SignupPage;
