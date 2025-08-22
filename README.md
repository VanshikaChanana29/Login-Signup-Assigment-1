# React Login & Signup Application

A clean, responsive React application that implements a Login and Sign-Up flow with form validation and local storage for user data.

## Project Overview

This application provides a complete authentication flow with:

- Login page with validation
- Sign-up page with comprehensive field validation
- Responsive design that works on mobile, tablet, and desktop
- Clean, modern UI with a dark theme
- Form validation with inline error messages
- Local storage for user data persistence

## Features

- **Responsive Design**: Fully responsive down to 320px width
- **Form Validation**: Comprehensive validation rules for all form fields
- **Accessibility**: Proper ARIA attributes and semantic HTML
- **Clean UI**: Dark theme with consistent spacing and typography
- **React Router**: Navigation between Login and Sign-up pages

## Validation Rules

The application implements the following validation rules:

1. **Name**: Only alphabets (A-Z or a-z), at least 1 character
2. **Username**: Combination of alphanumeric + allowed special characters, must contain at least one letter or number
3. **Password**: Same allowed set as Username, must not equal Username
4. **Confirm Password**: Must exactly match Password
5. **Email**: Must be a valid Gmail address (ends with @gmail.com)
6. **Phone**: Must include country code and digits only, format +######## (7-15 digits after the +)

## Demo Login Behavior

- On successful Sign-Up, user data is saved to localStorage with key "user"
- On Login submit, the application validates the username and password against the stored user data
- If credentials match, a success message is displayed with the user's name
- If credentials don't match, an error message is displayed

## How to Run

### Installation

```
npm install
```

### Development Server

```
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the application in your browser.

### Production Build

```
npm run build
```

Builds the app for production to the `build` folder.

## Project Structure

```
/ (project root)
├─ README.md
├─ package.json
├─ public/
│  └─ index.html
└─ src/
   ├─ App.js
   ├─ index.js
   ├─ App.css
   ├─ routes/
   │  ├─ Login.jsx
   │  └─ Signup.jsx
   ├─ components/
   │  ├─ InputField.jsx
   │  ├─ Button.jsx
   │  └─ AuthLayout.jsx
   └─ utils/
      └─ validators.js
```

## Technologies Used

- React
- React Router DOM
- CSS Variables for theming
- LocalStorage API