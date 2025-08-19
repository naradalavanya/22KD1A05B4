import React from 'react';
import { 
  Typography, 
  List, 
  ListItem, 
  ListItemText, 
  Paper, 
  Link, 
  IconButton, 
  Box,
  Chip,
  Alert
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

const UrlList = ({ shortenedUrls, setShortenedUrls, logEvent }) => {
  const getLocationInfo = () => {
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

  const handleLinkClick = (clickedUrl) => {
    const now = new Date();
    const clickInfo = {
      timestamp: now.toISOString(),
      source: 'list-click',
      location: getLocationInfo()
    };

    const updated = shortenedUrls.map((u) =>
      u.shortcode === clickedUrl.shortcode
        ? { ...u, clickCount: (u.clickCount || 0) + 1, clickData: [...(u.clickData || []), clickInfo] }
        : u
    );
    setShortenedUrls(updated);
    logEvent('LINK_CLICKED_FROM_LIST', { shortcode: clickedUrl.shortcode });

    // Mark recent click to avoid double-count in RedirectHandler
    try {
      localStorage.setItem(`recentClick_${clickedUrl.shortcode}`, String(Date.now()));
    } catch {}
  };
  const handleDelete = (index) => {
    const urlToDelete = shortenedUrls[index];
    const newUrls = shortenedUrls.filter((_, i) => i !== index);
    setShortenedUrls(newUrls);
    logEvent('URL_DELETED', urlToDelete);
  };

  const isExpired = (expiryDate) => {
    return new Date(expiryDate) < new Date();
  };

  return (
    <Paper elevation={3} sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h5" component="h2">
          Shortened URLs
        </Typography>
        <Chip 
          label={`${shortenedUrls.length}/5 URLs`} 
          color={shortenedUrls.length >= 5 ? "error" : "primary"}
          variant="outlined"
        />
      </Box>
      
      {shortenedUrls.length >= 5 && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          You have reached the maximum limit of 5 URLs. Delete some URLs to create new ones.
        </Alert>
      )}
      
      {shortenedUrls.length === 0 ? (
        <Typography variant="body1" color="text.secondary">
          No URLs have been shortened yet.
        </Typography>
      ) : (
        <List>
          {shortenedUrls.map((url, index) => (
            <ListItem 
              key={index} 
              divider
              sx={{
                backgroundColor: isExpired(url.expiryDate) ? '#fff3e0' : 'transparent',
                border: isExpired(url.expiryDate) ? '1px solid #ff9800' : 'none'
              }}
            >
              <ListItemText
                primary={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Link
                      href={`/${url.shortcode}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleLinkClick(url)}
                    >
                      {window.location.origin}/{url.shortcode}
                    </Link>
                    {isExpired(url.expiryDate) && (
                      <Chip label="Expired" size="small" color="warning" />
                    )}
                  </Box>
                }
                secondary={
                  <React.Fragment>
                    <Typography component="span" variant="body2" color="text.primary">
                      Original: {url.originalUrl}
                    </Typography>
                    <br />
                    <Typography component="span" variant="body2" color="text.secondary">
                      Created: {new Date(url.creationDate).toLocaleString()}
                    </Typography>
                    <br />
                    <Typography component="span" variant="body2" color="text.secondary">
                      Expires: {new Date(url.expiryDate).toLocaleString()}
                    </Typography>
                    <br />
                    <Typography component="span" variant="body2" color="text.secondary">
                      Clicks: {url.clickCount}
                    </Typography>
                  </React.Fragment>
                }
              />
              <IconButton 
                edge="end" 
                aria-label="delete" 
                onClick={() => handleDelete(index)}
                color="error"
              >
                <DeleteIcon />
              </IconButton>
            </ListItem>
          ))}
        </List>
      )}
    </Paper>
  );
};

export default UrlList;