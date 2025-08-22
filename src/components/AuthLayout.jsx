import React from 'react';

const AuthLayout = ({ title, description, children }) => {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="auth-title">{title}</h1>
          <p className="auth-description">{description}</p>
        </div>
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;