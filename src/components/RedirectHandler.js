import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const RedirectHandler = ({ shortenedUrls, setShortenedUrls, logEvent }) => {
  const { shortcode } = useParams();
  const navigate = useNavigate();

  // Get location information (simplified - in real app you'd use IP geolocation API)
  const getLocationInfo = () => {
    // This is a simplified location detection
    // In a production app, you'd use an IP geolocation service
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const language = navigator.language || navigator.userLanguage;
    
    if (timezone.includes('America')) return 'North America';
    if (timezone.includes('Europe')) return 'Europe';
    if (timezone.includes('Asia')) return 'Asia';
    if (timezone.includes('Africa')) return 'Africa';
    if (timezone.includes('Australia')) return 'Australia';
    if (timezone.includes('Pacific')) return 'Pacific';
    
    return `${timezone} (${language})`;
  };

  useEffect(() => {
    const urlData = shortenedUrls.find(url => url.shortcode === shortcode);

    if (urlData) {
      const now = new Date();
      if (new Date(urlData.expiryDate) < now) {
        alert('This link has expired.');
        logEvent('LINK_EXPIRED', { shortcode });
        navigate('/'); // Redirect to home on expiration
        return;
      }

      // Avoid double-count if we already counted from list click very recently (within 2s)
      let shouldIncrement = true;
      try {
        const marker = localStorage.getItem(`recentClick_${shortcode}`);
        if (marker && Date.now() - Number(marker) < 2000) {
          shouldIncrement = false;
        }
      } catch {}

      if (shouldIncrement) {
        const updatedUrls = shortenedUrls.map(url => {
          if (url.shortcode === shortcode) {
            const clickInfo = {
              timestamp: now.toISOString(),
              source: document.referrer || 'direct',
              location: getLocationInfo()
            };
            return {
              ...url,
              clickCount: url.clickCount + 1,
              clickData: [...url.clickData, clickInfo]
            };
          }
          return url;
        });
        setShortenedUrls(updatedUrls);
      }
      logEvent('LINK_CLICKED', { shortcode, urlData });

      // Clear recent marker so future clicks count again
      try { localStorage.removeItem(`recentClick_${shortcode}`); } catch {}

      // Redirect the user
      window.location.href = urlData.originalUrl;
    } else {
      logEvent('LINK_NOT_FOUND', { shortcode });
      navigate('/'); // Redirect to home if link not found
    }
  }, [shortcode, shortenedUrls, setShortenedUrls, navigate, logEvent]);

  return null; // This component doesn't render anything, it just handles the logic
};

export default RedirectHandler;