import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchQuote } from '../redux/actions/quoteActions';
import './Home.css';

const Home = () => {
  const dispatch = useDispatch();
  const { quote, loading, error } = useSelector((state) => state.quote);

  useEffect(() => {
    dispatch(fetchQuote());
  }, [dispatch]);

  return (
    <div className="home-page">
      <div className="intro">
        <h1>Welcome!</h1>
        <h2>I'm Mohamed Fathy</h2>
        <p>Full-Stack Web Developer | React Enthusiast</p>
      </div>

      <div className="quote-section">
        <h3>💬 Random Quote</h3>
        {loading && <p>Loading...</p>}
        {error && <p className="error">Failed to load quote.</p>}
        {quote && (
          <div className="quote-card">
            <p>"{quote.content}"</p>
            <small>- {quote.author}</small>
          </div>
        )}
        <button onClick={() => dispatch(fetchQuote())}>Get New Quote</button>
      </div>
    </div>
  );
};

export default Home;