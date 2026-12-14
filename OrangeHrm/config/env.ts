import 'dotenv/config';

function getRequiredValue(key: string): string {
  const value = process.env[key]?.trim();

  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }

  return value;
}

function getBaseUrl(): string {
  const baseUrl = getRequiredValue('BASE_URL');
  let url: URL;

  try {
    url = new URL(baseUrl);
  } catch {
    throw new Error('BASE_URL must be a valid absolute URL.');
  }

  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new Error('BASE_URL must use the http or https protocol.');
  }

  return baseUrl;
}

function getHeadless(): boolean {
  const value = process.env.HEADLESS?.trim().toLowerCase();

  if (value === undefined || value === '') {
    return true;
  }

  if (value === 'true') {
    return true;
  }

  if (value === 'false') {
    return false;
  }

  throw new Error('HEADLESS must be either "true" or "false".');
}

export const env = {
  baseUrl: getBaseUrl(),
  adminUsername: getRequiredValue('ADMIN_USERNAME'),
  adminPassword: getRequiredValue('ADMIN_PASSWORD'),
  essUsername: getRequiredValue('ESS_USERNAME'),
  essPassword: getRequiredValue('ESS_PASSWORD'),
  headless: getHeadless(),
};