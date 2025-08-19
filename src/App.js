import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Header from './components/Header';
import UrlForm from './components/UrlForm';
import StatisticsPage from './components/StatisticsPage';
import RedirectHandler from './components/RedirectHandler';
import logger from './utils/logger';
import './App.css';

const App = () => {
  const [shortenedUrls, setShortenedUrls] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('shortenedUrls');
      if (stored) setShortenedUrls(JSON.parse(stored));
    } catch (e) {
      logger.error('Failed to load shortened URLs from storage', e);
    }
    logger.info('Application started');
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('shortenedUrls', JSON.stringify(shortenedUrls));
    } catch (e) {
      logger.error('Failed to save shortened URLs to storage', e);
    }
  }, [shortenedUrls]);

  const logEvent = (eventName, data) => {
    logger.info(`Event: ${eventName}`, data);
  };

  // Defer rendering routes until local data is loaded
  if (!isLoaded) {
    return (
      <div className="App" style={{ padding: 16 }}>
        <h2>Loading...</h2>
      </div>
    );
  }

  return (
    <Router>
      <div className="App">
        <h1>URL Shortener</h1>
        <Routes>
          <Route
            path="/"
            element={
              <UrlForm
                shortenedUrls={shortenedUrls}
                setShortenedUrls={setShortenedUrls}
                logEvent={logEvent}
              />
            }
          />
          <Route
            path="/statistics"
            element={<StatisticsPage shortenedUrls={shortenedUrls} logEvent={logEvent} />}
          />
          <Route
            path="/:shortcode"
            element={
              <RedirectHandler
                shortenedUrls={shortenedUrls}
                setShortenedUrls={setShortenedUrls}
                logEvent={logEvent}
              />
            }
          />
        </Routes>
      </div>
    </Router>
  );
};

export default App;