import React, { useState } from 'react';
import LoginForm from '../components/Auth/LoginForm';
import RegisterForm from '../components/Auth/RegisterForm';

const AuthPage = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="container mt-5">
      <div className="text-center mb-4" style={{marginLeft:"-240px"}}>
        <button
          className={`btn ${isLogin ? 'btn-primary' : 'btn-outline-primary'} mx-2`}
          onClick={() => setIsLogin(true)}
        >
          Login
        </button>
        <button
          className={`btn ${!isLogin ? 'btn-success' : 'btn-outline-success'} mx-2`}
          onClick={() => setIsLogin(false)}
        >
          Register
        </button>
      </div>

      {isLogin ? (
        <LoginForm onLogin={onLogin} />
      ) : (
        <RegisterForm onLogin={onLogin} />
      )}
    </div>
  );
};

export default AuthPage;
