import React, { useState } from 'react';
import InputField from '@components/InputField';
import Button from '@components/Button';
import { useNavigate, Link } from 'react-router-dom';
import './login.module.css';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const navigate = useNavigate();

 const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  setIsSubmitting(true);

  const newErrors: { email?: string; password?: string } = {};
  if (!email) newErrors.email = 'Email is required.';
  if (!password) newErrors.password = 'Password is required.';
  
  setErrors(newErrors);

  if (Object.keys(newErrors).length === 0) {
    console.log('Logging in with:', { email, password });
  }
  setIsSubmitting(false);
};

const cancelHandle = () => {
  navigate("/")
}

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow-sm" style={{ width: '100%', maxWidth: '400px' }}>
        <div className="card-body">
          <h4 className="card-title text-center mb-4">Login</h4>
          <form onSubmit={handleSubmit}>
            <InputField
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
              placeholder={"Enter your email"}
            />

            <InputField
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
              placeholder={"Enter your password"}
            />

            <Button
              name={isSubmitting ? 'Logging in...' : 'Log in'}
              color="success"
              onClick={handleSubmit}
              type="submit"
              disabled={isSubmitting}
            />
            <Button
              name={'Cancel'}
              color="secondary"
              onClick={cancelHandle}
              type="submit"
              className="float-end"
            />
          </form>

          <div className="text-center mt-3">
            <Link to="/forgot-password" className="text-decoration-none">Forgot Password?</Link>
            <Link to="/register" className="text-decoration-none">Sign Up?</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;