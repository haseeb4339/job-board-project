// ============================================
// src/utils/validators.js
// ============================================
export const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const isStrongPassword = (password) => {
  if (password.length < 8) return 'Must be at least 8 characters';
  if (!/[a-z]/.test(password)) return 'Must contain a lowercase letter';
  if (!/[A-Z]/.test(password)) return 'Must contain an uppercase letter';
  if (!/\d/.test(password)) return 'Must contain a number';
  return null; // null = valid
};

export const isValidUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const isNotEmpty = (value) =>
  typeof value === 'string' && value.trim().length > 0;

export const maxLength = (value, max) =>
  typeof value === 'string' && value.length <= max;

export const isValidPhone = (phone) =>
  /^[+]?[\d\s()-]{7,20}$/.test(phone);

// Form-level validation helper
// Usage: const errors = validateForm(form, rules)
// rules = { fieldName: [(value) => errorMsg | null] }
export const validateForm = (values, rules) => {
  const errors = {};
  for (const [field, validators] of Object.entries(rules)) {
    for (const validator of validators) {
      const error = validator(values[field]);
      if (error) {
        errors[field] = error;
        break; // stop at first error per field
      }
    }
  }
  return errors;
};