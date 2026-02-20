/**
 * Typed environment variables
 * Safe access to environment configuration
 */

const getEnv = (key: string, defaultValue?: string): string => {
  const value = process.env[key] || defaultValue;

  if (value === undefined) {
    throw new Error(`Missing environment variable: ${key}`);
  }

  return value;
};

export const env = {
  // API Configuration
  apiUrl: getEnv("NEXT_PUBLIC_API_URL", "http://localhost:5000"),
  apiTimeout: parseInt(getEnv("NEXT_PUBLIC_API_TIMEOUT", "30000"), 10),

  // Application
  environment: getEnv("NODE_ENV", "development"),
  isDevelopment: process.env.NODE_ENV === "development",
  isProduction: process.env.NODE_ENV === "production",

  // Feature flags
  enablePolling: getEnv("NEXT_PUBLIC_ENABLE_POLLING", "true") === "true",
  pollingInterval: parseInt(getEnv("NEXT_PUBLIC_POLLING_INTERVAL", "5000"), 10),

  // Logging
  logLevel: getEnv("NEXT_PUBLIC_LOG_LEVEL", "info"),
} as const;

export type Environment = typeof env;
