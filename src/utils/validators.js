export const validateName = (name) => {
  const regex = /^[A-Za-z]+$/;
  return regex.test(name);
};

export const validateUsername = (username) => {
  const allowedCharsRegex = /^[A-Za-z0-9@#$%^&*()_+\-=\[\]{};:'",.<>\/?]+$/;
  const hasLetterOrNumber = /[A-Za-z0-9]/.test(username);
  
  return allowedCharsRegex.test(username) && hasLetterOrNumber;
};

export const validatePassword = (password, username) => {
  const allowedCharsRegex = /^[A-Za-z0-9@#$%^&*()_+\-=\[\]{};:'",.<>\/?]+$/;
  const notSameAsUsername = password !== username;
  
  return allowedCharsRegex.test(password) && notSameAsUsername;
};

export const validateConfirmPassword = (password, confirmPassword) => {
  return password === confirmPassword;
};

export const validateEmail = (email) => {
  const regex = /^[\w.+\-]+@gmail\.com$/i;
  return regex.test(email);
};

export const validatePhone = (phone) => {
  const regex = /^\+[0-9]{7,15}$/;
  return regex.test(phone);
};

export const getNameErrorMessage = () => {
  return "Name must contain letters only.";
};

export const getUsernameErrorMessage = () => {
  return "Username can include letters, numbers, and special characters; must contain at least one letter or number.";
};

export const getPasswordErrorMessage = (username, password) => {
  if (password === username) {
    return "Password should not be the same as Username.";
  }
  return "Password can include letters, numbers, and special characters.";
};

export const getConfirmPasswordErrorMessage = () => {
  return "Passwords do not match.";
};

export const getEmailErrorMessage = () => {
  return "Email must be a valid Gmail address (e.g., user@gmail.com).";
};

export const getPhoneErrorMessage = () => {
  return "Phone must include country code (e.g., +1234567890).";
};