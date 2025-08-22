import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import InputField from '../components/InputField';
import Button from '../components/Button';
import {
  validateName,
  validateUsername,
  validatePassword,
  validateConfirmPassword,
  validateEmail,
  validatePhone,
  getNameErrorMessage,
  getUsernameErrorMessage,
  getPasswordErrorMessage,
  getConfirmPasswordErrorMessage,
  getEmailErrorMessage,
  getPhoneErrorMessage
} from '../utils/validators';

const Signup = () => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  
  const [errors, setErrors] = useState({
    name: '',
    username: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    setFormData({
      ...formData,
      [name]: value
    });
    
    setErrors({
      ...errors,
      [name]: ''
    });
  };

  const validateForm = () => {
    const newErrors = {};
    let isValid = true;
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
      isValid = false;
    } else if (!validateName(formData.name)) {
      newErrors.name = getNameErrorMessage();
      isValid = false;
    }
    
    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
      isValid = false;
    } else if (!validateUsername(formData.username)) {
      newErrors.username = getUsernameErrorMessage();
      isValid = false;
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!validateEmail(formData.email)) {
      newErrors.email = getEmailErrorMessage();
      isValid = false;
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required';
      isValid = false;
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = getPhoneErrorMessage();
      isValid = false;
    }
    
    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
      isValid = false;
    } else if (!validatePassword(formData.password, formData.username)) {
      newErrors.password = getPasswordErrorMessage(formData.username, formData.password);
      isValid = false;
    }
    
    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = 'Confirm password is required';
      isValid = false;
    } else if (!validateConfirmPassword(formData.password, formData.confirmPassword)) {
      newErrors.confirmPassword = getConfirmPasswordErrorMessage();
      isValid = false;
    }
    
    setErrors(newErrors);
    
    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const user = {
        name: formData.name,
        username: formData.username,
        email: formData.email,
        phone: formData.phone,
        password: formData.password
      };
      
      localStorage.setItem('user', JSON.stringify(user));
      
      navigate('/');
    }
  };

  return (
    <AuthLayout
      title="Create new Account"
      description=""
    >
      <form onSubmit={handleSubmit} className="signup-form">
        <div className="form-row">
          <div className="form-col">
            <InputField
              id="name"
              name="name"
              label="Name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="NAME"
              error={errors.name}
              autoComplete="name"
            />
          </div>
          <div className="form-col">
            <InputField
              id="username"
              name="username"
              label="Username"
              type="text"
              value={formData.username}
              onChange={handleChange}
              placeholder="USERNAME"
              error={errors.username}
              autoComplete="username"
            />
          </div>
        </div>
        
        <InputField
          id="email"
          name="email"
          label="Email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="EMAIL"
          error={errors.email}
          autoComplete="email"
        />
        
        <InputField
          id="phone"
          name="phone"
          label="Phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          placeholder="PHONE NO."
          error={errors.phone}
          autoComplete="tel"
        />
        
        <div className="form-row">
          <div className="form-col">
            <InputField
              id="password"
              name="password"
              label="New Password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="NEW PASSWORD"
              error={errors.password}
              autoComplete="new-password"
            />
          </div>
          <div className="form-col">
            <InputField
              id="confirmPassword"
              name="confirmPassword"
              label="Confirm New Password"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="CONFIRM NEW PASSWORD"
              error={errors.confirmPassword}
              autoComplete="new-password"
            />
          </div>
        </div>
        
        <Button type="submit" fullWidth>
          SIGN UP
        </Button>
        
        <div className="form-footer">
          Already have an account?{' '}
          <Link to="/" className="link">
            Login
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
};

export default Signup;