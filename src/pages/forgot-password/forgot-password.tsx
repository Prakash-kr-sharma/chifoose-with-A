import React, { useState } from 'react';
import InputField from '@components/InputField';
import Button from '@components/Button';
import { useNavigate, Link } from 'react-router-dom';
import './forgot-password.module.css';

const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState<string>('');
  const [error, setError] = useState<string | undefined>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (!email) {
      setError('Email is required.');
      setIsSubmitting(false);
      return;
    }

    // Simulate sending reset link
    console.log('Sending password reset link to:', email);
    setIsSubmitting(false);
    navigate("/login");
  };

  const cancelHandle = () => {
    navigate("/login");
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow-sm" style={{ width: '100%', maxWidth: '400px' }}>
        <div className="card-body">
          <h4 className="card-title text-center mb-4">Forgot Password</h4>
          <form onSubmit={handleSubmit}>
            <InputField
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={error}
              placeholder="Enter your email"
            />

            <Button
              name={isSubmitting ? 'Sending Reset Link...' : 'Send Reset Link'}
              color="primary"
              onClick={handleSubmit}
              type="submit"
              disabled={isSubmitting}
            />
            <Button
              name="Cancel"
              color="secondary"
              onClick={cancelHandle}
              type="button" // Use type="button" so it doesn't trigger form submit
              className="float-end"
            />
          </form>

          <div className="text-center mt-3">
            <Link to="/login" className="text-decoration-none">Back to Login</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
