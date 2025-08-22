import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import InputField from '../components/InputField';
import Button from '../components/Button';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  
  const [usernameError, setUsernameError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  
  const [statusMessage, setStatusMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    setUsernameError('');
    setPasswordError('');
    setStatusMessage('');
    setIsSuccess(false);
    
    let isValid = true;
    
    if (!username.trim()) {
      setUsernameError('Username is required');
      isValid = false;
    }
    
    if (!password.trim()) {
      setPasswordError('Password is required');
      isValid = false;
    }
    
    if (!isValid) {
      return;
    }
    
    const storedUserJSON = localStorage.getItem('user');
    
    if (storedUserJSON) {
      try {
        const storedUser = JSON.parse(storedUserJSON);
        
        if (storedUser.username === username && storedUser.password === password) {
          setIsSuccess(true);
          setStatusMessage(`Welcome, ${storedUser.name}! You have logged in successfully.`);
        } else {
          setIsSuccess(false);
          setStatusMessage('Invalid username or password.');
        }
      } catch (error) {
        setIsSuccess(false);
        setStatusMessage('An error occurred. Please try again.');
      }
    } else {
      setIsSuccess(false);
      setStatusMessage('Invalid username or password.');
    }
  };

  const handleUsernameChange = (e) => {
    setUsername(e.target.value);
    setUsernameError('');
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    setPasswordError('');
  };

  return (
    <AuthLayout
      title="Login"
      description="Sign in to continue"
    >
      {statusMessage && (
        <div
          className={`status-message ${isSuccess ? 'status-success' : 'status-error'}`}
          aria-live="polite"
        >
          {statusMessage}
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <InputField
          id="username"
          name="username"
          label="Username"
          type="text"
          value={username}
          onChange={handleUsernameChange}
          placeholder="USERNAME"
          error={usernameError}
          autoComplete="username"
        />
        
        <InputField
          id="password"
          name="password"
          label="New Password"
          type="password"
          value={password}
          onChange={handlePasswordChange}
          placeholder="NEW PASSWORD"
          error={passwordError}
          autoComplete="current-password"
        />
        
        <Button type="submit" fullWidth>
          LOGIN
        </Button>
        
        <div className="form-footer">
          Don't have Account?{' '}
          <Link to="/signup" className="link">
            SignUp
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
};

export default Login;