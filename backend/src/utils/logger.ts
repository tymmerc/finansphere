/* Lightweight logger utility to keep console output consistent */
const formatMessage = (level: string, message: string) => {
  const timestamp = new Date().toISOString();
  return `[${timestamp}] [${level}] ${message}`;
};

const logger = {
  info: (message: string) => console.log(formatMessage('INFO', message)),
  warn: (message: string) => console.warn(formatMessage('WARN', message)),
  error: (message: string, error?: Error) =>
    console.error(formatMessage('ERROR', `${message}${error ? ` :: ${error.message}` : ''}`)),
};

export default logger;
