import React, { useState } from 'react';
import InputField from '@components/InputField';
import Button from '@components/Button';
import { useNavigate, Link } from 'react-router-dom';
import './register.module.css';

const RegisterPage: React.FC = () => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [errors, setErrors] = useState<{ email?: string; password?: string; confirmPassword?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const newErrors: { email?: string; password?: string; confirmPassword?: string } = {};
    if (!email) newErrors.email = 'Email is required.';
    if (!password) newErrors.password = 'Password is required.';
    if (!confirmPassword) newErrors.confirmPassword = 'Please confirm your password.';
    if (password !== confirmPassword) newErrors.confirmPassword = 'Passwords must match.';

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log('Registering with:', { email, password });
    }
    setIsSubmitting(false);
  };

  const cancelHandle = () => {
    navigate("/login");
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow-sm" style={{ width: '100%', maxWidth: '400px' }}>
        <div className="card-body">
          <h4 className="card-title text-center mb-4">Register</h4>
          <form onSubmit={handleSubmit}>
            <InputField
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
              placeholder="Enter your email"
            />

            <InputField
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
              placeholder="Enter your password"
            />

            <InputField
              label="Confirm Password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              error={errors.confirmPassword}
              placeholder="Confirm your password"
            />

            <Button
              name={isSubmitting ? 'Registering...' : 'Register'}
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
            <Link to="/login" className="text-decoration-none">Already have an account? Log In</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
