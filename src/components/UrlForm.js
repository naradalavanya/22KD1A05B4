import React, { useState } from 'react';
import {
  Container,
  TextField,
  Button,
  Box,
  Typography,
  Card,
  CardContent,
  Grid
} from '@mui/material';
import UrlList from './UrlList';

const UrlForm = ({ shortenedUrls, setShortenedUrls, logEvent }) => {
  const [originalUrl, setOriginalUrl] = useState('');
  const [validity, setValidity] = useState('');
  const [shortcode, setShortcode] = useState('');

  const generateShortcode = () => {
    return Math.random().toString(36).substring(2, 8);
  };

  const isShortcodeUnique = (code) => {
    return !shortenedUrls.some(url => url.shortcode === code);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Client-side validation
    const urlRegex = /^(ftp|http|https):\/\/[^ "]+$/;
    if (!urlRegex.test(originalUrl)) {
      alert('Please enter a valid URL starting with http://, https://, or ftp://');
      return;
    }

    if (shortenedUrls.length >= 5) {
      alert('You can only shorten up to 5 URLs concurrently. Please remove some existing URLs first.');
      return;
    }

    let finalShortcode = shortcode.trim() || generateShortcode();

    // Validate custom shortcode format
    if (shortcode) {
      const shortcodeRegex = /^[a-zA-Z0-9]{3,20}$/;
      if (!shortcodeRegex.test(finalShortcode)) {
        alert('Custom shortcode must be 3-20 characters long and contain only letters and numbers.');
        return;
      }
    }

    // Handle custom shortcode uniqueness
    if (shortcode && !isShortcodeUnique(finalShortcode)) {
      alert('This shortcode is already in use. Please choose another.');
      return;
    }
    
    // Default validity is 30 minutes
    const validityInMinutes = validity ? parseInt(validity, 10) : 30;
    if (isNaN(validityInMinutes) || validityInMinutes <= 0) {
      alert('Validity must be a positive number.');
      return;
    }

    // Ensure uniqueness for auto-generated shortcodes
    while (!shortcode && !isShortcodeUnique(finalShortcode)) {
      finalShortcode = generateShortcode();
    }

    const creationDate = new Date();
    const expiryDate = new Date(creationDate.getTime() + validityInMinutes * 60000);

    const newShortUrl = {
      originalUrl,
      shortcode: finalShortcode,
      creationDate: creationDate.toISOString(),
      expiryDate: expiryDate.toISOString(),
      clickCount: 0,
      clickData: []
    };

    setShortenedUrls([...shortenedUrls, newShortUrl]);
    logEvent('URL_SHORTENED', newShortUrl);

    // Reset form fields
    setOriginalUrl('');
    setValidity('');
    setShortcode('');
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Shorten Your URL
      </Typography>
      <Card sx={{ p: 3, mb: 4 }}>
        <CardContent>
          <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
            <TextField
              margin="normal"
              required
              fullWidth
              label="Original URL"
              name="url"
              value={originalUrl}
              onChange={(e) => setOriginalUrl(e.target.value)}
            />
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  margin="normal"
                  fullWidth
                  label="Validity (minutes)"
                  type="number"
                  name="validity"
                  value={validity}
                  onChange={(e) => setValidity(e.target.value)}
                  placeholder="Defaults to 30"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  margin="normal"
                  fullWidth
                  label="Custom Shortcode (optional)"
                  name="shortcode"
                  value={shortcode}
                  onChange={(e) => setShortcode(e.target.value)}
                  placeholder="e.g., mylink123"
                />
              </Grid>
            </Grid>
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
            >
              Shorten URL
            </Button>
          </Box>
        </CardContent>
      </Card>
      
      <UrlList 
        shortenedUrls={shortenedUrls} 
        setShortenedUrls={setShortenedUrls}
        logEvent={logEvent}
      />
    </Container>
  );
};

export default UrlForm;