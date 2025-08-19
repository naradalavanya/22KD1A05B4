// Logging Middleware - Replaces console.log as per requirements
class Logger {
  constructor() {
    this.logs = [];
    this.maxLogs = 1000; // Keep last 1000 logs in memory
  }

  log(level, message, data = null) {
    const timestamp = new Date().toISOString();
    const logEntry = {
      timestamp,
      level,
      message,
      data,
      sessionId: this.getSessionId()
    };

    this.logs.push(logEntry);
    
    // Keep only the last maxLogs entries
    if (this.logs.length > this.maxLogs) {
      this.logs = this.logs.slice(-this.maxLogs);
    }

    // Store in localStorage for persistence across sessions
    this.persistLogs();
  }

  info(message, data = null) {
    this.log('INFO', message, data);
  }

  warn(message, data = null) {
    this.log('WARN', message, data);
  }

  error(message, data = null) {
    this.log('ERROR', message, data);
  }

  debug(message, data = null) {
    this.log('DEBUG', message, data);
  }

  getSessionId() {
    if (!this.sessionId) {
      this.sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }
    return this.sessionId;
  }

  persistLogs() {
    try {
      localStorage.setItem('urlShortenerLogs', JSON.stringify(this.logs));
    } catch (e) {
      // If localStorage fails, we can't persist but we keep logs in memory
    }
  }

  loadLogs() {
    try {
      const stored = localStorage.getItem('urlShortenerLogs');
      if (stored) {
        this.logs = JSON.parse(stored);
      }
    } catch (e) {
      // If loading fails, start with empty logs
      this.logs = [];
    }
  }

  getLogs() {
    return [...this.logs];
  }

  clearLogs() {
    this.logs = [];
    this.persistLogs();
  }
}

// Create a singleton instance
const logger = new Logger();

// Load any existing logs on initialization
logger.loadLogs();

export default logger;
