export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function isValidUsername(username: string): boolean {
  const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
  return usernameRegex.test(username);
}

export function isStrongPassword(password: string): boolean {
  const minLength = password.length >= 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  
  return minLength && hasUpperCase && hasLowerCase && hasNumber;
}

export function validateLoginForm(email_or_username: string, password: string) {
  const errors: Record<string, string> = {};

  if (!email_or_username) {
    errors.email_or_username = 'Email atau username harus diisi';
  }

  if (!password) {
    errors.password = 'Password harus diisi';
  }

  return errors;
}

export function validateRegisterForm(data: {
  email: string;
  username: string;
  full_name: string;
  organization: string;
  password: string;
}) {
  const errors: Record<string, string> = {};

  // Email
  if (!data.email) {
    errors.email = 'Email harus diisi';
  } else if (!isValidEmail(data.email)) {
    errors.email = 'Format email tidak valid';
  }

  // Username
  if (!data.username) {
    errors.username = 'Username harus diisi';
  } else if (!isValidUsername(data.username)) {
    errors.username = 'Username harus 3-20 karakter, hanya huruf, angka, dan underscore';
  }

  // Full name
  if (!data.full_name) {
    errors.full_name = 'Nama lengkap harus diisi';
  } else if (data.full_name.length < 3) {
    errors.full_name = 'Nama lengkap minimal 3 karakter';
  }

  // Organization
  if (!data.organization) {
    errors.organization = 'Organisasi harus diisi';
  }

  // Password
  if (!data.password) {
    errors.password = 'Password harus diisi';
  } else if (!isStrongPassword(data.password)) {
    errors.password = 'Password minimal 8 karakter, harus ada huruf besar, huruf kecil, dan angka';
  }

  return errors;
}
