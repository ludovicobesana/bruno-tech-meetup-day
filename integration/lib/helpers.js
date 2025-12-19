// Shared validation helpers for Bruno integration tests.
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/i;
const PHONE_REGEX = /^[0-9+().\s-]{7,}$/;
const WEBSITE_REGEX = /^(https?:\/\/)?[\w.-]+\.[A-Za-z]{2,}$/;

module.exports = {
  EMAIL_REGEX,
  PHONE_REGEX,
  WEBSITE_REGEX,
  isValidEmail(value) {
    return typeof value === 'string' && EMAIL_REGEX.test(value);
  },
  isValidPhone(value) {
    return typeof value === 'string' && PHONE_REGEX.test(value);
  },
  isValidWebsite(value) {
    return typeof value === 'string' && WEBSITE_REGEX.test(value);
  },
  isNonEmptyString(value) {
    return typeof value === 'string' && value.trim().length > 0;
  }
};
