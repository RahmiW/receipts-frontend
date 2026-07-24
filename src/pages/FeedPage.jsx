import { useEffect, useState } from 'react';
import { getHotTakeFeed } from '../lib/api';
import { SPORTS } from '../lib/sports';
import './FeedPage.css';

function sportLabel(tag) {
  return SPORTS.find((sport) => sport.value === tag)?.label ?? tag;
}

function TakeCard({ take }) {
  return (
    <li className="take-card">
      <div className="take-card__header">
        <span className="take-card__author">{take.authorName}</span>
        <span className="take-card__tag">{sportLabel(take.tag)}</span>
      </div>
      <p className="take-card__content">{take.content}</p>
      <div className="take-card__reactions">
        <span className="take-card__reaction take-card__reaction--heat">🔥 {take.heatCount}</span>
        <span className="take-card__reaction take-card__reaction--cold">🧊 {take.coldCount}</span>
      </div>
    </li>
  );
}

function FeedPage() {
  const [takes, setTakes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isCancelled = false;

    async function loadFeed() {
      setIsLoading(true);
      setError('');
      try {
        const data = await getHotTakeFeed();
        if (!isCancelled) setTakes(data);
      } catch (err) {
        if (!isCancelled) setError(err.message);
      } finally {
        if (!isCancelled) setIsLoading(false);
      }
    }

    loadFeed();
    return () => {
      isCancelled = true;
    };
  }, []);

  return (
    <div className="feed-page">
      <div className="feed-container">
        <h1>Feed</h1>
        {isLoading && <p className="feed-status">Loading feed...</p>}
        {!isLoading && error && (
          <p className="feed-error" role="alert">
            {error}
          </p>
        )}
        {!isLoading && !error && takes.length === 0 && (
          <p className="feed-status">No takes yet.</p>
        )}
        {!isLoading && !error && takes.length > 0 && (
          <ul className="take-list">
            {takes.map((take) => (
              <TakeCard key={take.id} take={take} />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default FeedPage;
