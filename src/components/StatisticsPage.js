import React, { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Paper,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Box,
  List,
  ListItem,
  ListItemText,
  Chip,
  Grid,
  Card,
  CardContent,
  Alert
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LinkIcon from '@mui/icons-material/Link';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

const StatisticsPage = ({ shortenedUrls, logEvent }) => {
  const [stats, setStats] = useState({
    totalUrls: 0,
    activeUrls: 0,
    expiredUrls: 0,
    totalClicks: 0,
    averageClicks: 0
  });

  useEffect(() => {
    logEvent('VIEWING_STATS');
    
    // Calculate statistics
    const now = new Date();
    const activeUrls = shortenedUrls.filter(url => new Date(url.expiryDate) > now);
    const expiredUrls = shortenedUrls.filter(url => new Date(url.expiryDate) <= now);
    const totalClicks = shortenedUrls.reduce((sum, url) => sum + url.clickCount, 0);
    
    setStats({
      totalUrls: shortenedUrls.length,
      activeUrls: activeUrls.length,
      expiredUrls: expiredUrls.length,
      totalClicks,
      averageClicks: shortenedUrls.length > 0 ? (totalClicks / shortenedUrls.length).toFixed(1) : 0
    });
  }, [shortenedUrls, logEvent]);

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        URL Shortener Statistics
      </Typography>
      
      {/* Statistics Overview Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={2.4}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <LinkIcon color="primary" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h4" component="div">
                {stats.totalUrls}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Total URLs
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <AccessTimeIcon color="success" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h4" component="div">
                {stats.activeUrls}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Active URLs
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <AccessTimeIcon color="warning" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h4" component="div">
                {stats.expiredUrls}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Expired URLs
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <TrendingUpIcon color="info" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h4" component="div">
                {stats.totalClicks}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Total Clicks
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <TrendingUpIcon color="secondary" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h4" component="div">
                {stats.averageClicks}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Avg. Clicks
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {shortenedUrls.length === 0 ? (
        <Paper elevation={3} sx={{ p: 3 }}>
          <Typography variant="body1" color="text.secondary">
            No shortened URLs to display statistics for.
          </Typography>
        </Paper>
      ) : (
        shortenedUrls.map((url, index) => (
          <Accordion key={index} sx={{ mb: 2 }}>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls={`panel${index}-content`}
              id={`panel${index}-header`}
            >
              <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                  <Typography variant="h6">{window.location.origin}/{url.shortcode}</Typography>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    {new Date(url.expiryDate) <= new Date() && (
                      <Chip label="Expired" size="small" color="warning" />
                    )}
                    <Chip label={`${url.clickCount} clicks`} size="small" color="primary" variant="outlined" />
                  </Box>
                </Box>
                <Typography variant="body2" color="text.secondary" noWrap>
                  {url.originalUrl}
                </Typography>
              </Box>
            </AccordionSummary>
            <AccordionDetails>
              <Paper elevation={1} sx={{ p: 2, mb: 2 }}>
                <Typography variant="body1">
                  <strong>Original URL:</strong> {url.originalUrl}
                </Typography>
                <Typography variant="body1">
                  <strong>Created:</strong> {new Date(url.creationDate).toLocaleString()}
                </Typography>
                <Typography variant="body1">
                  <strong>Expires:</strong> {new Date(url.expiryDate).toLocaleString()}
                </Typography>
              </Paper>
              <Typography variant="subtitle1" gutterBottom>
                Detailed Click Data:
              </Typography>
              {url.clickData.length === 0 ? (
                <Typography variant="body2" color="text.secondary">
                  No click data available.
                </Typography>
              ) : (
                <List>
                  {url.clickData.map((click, i) => (
                    <ListItem key={i} divider>
                      <ListItemText
                        primary={`${new Date(click.timestamp).toLocaleString()}`}
                        secondary={
                          <Box>
                            <Typography component="span" variant="body2" color="text.secondary">
                              Source: {click.source}
                            </Typography>
                            <br />
                            <Typography component="span" variant="body2" color="text.secondary">
                              Location: {click.location}
                            </Typography>
                          </Box>
                        }
                      />
                    </ListItem>
                  ))}
                </List>
              )}
            </AccordionDetails>
          </Accordion>
        ))
      )}
    </Container>
  );
};

export default StatisticsPage;