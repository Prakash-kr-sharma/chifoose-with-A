import React, { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import InputField from '@components/InputField';  // Assuming this component exists in your project
import './user-login.css';

interface LoginModalProps {
  show: boolean;
  handleClose: () => void;
}

const UserLogin: React.FC<LoginModalProps> = ({ show, handleClose }) => {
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
      // Handle login logic here, such as redirecting after successful login
    }
    setIsSubmitting(false);
  };

  const cancelHandle = () => {
    navigate('/');
    handleClose(); // Close the modal after navigating
  };

  return (
    <Modal show={show} onHide={handleClose} centered  
     backdrop="static" 
      keyboard={false} 
      >
      <Modal.Header closeButton>
        <Modal.Title>Login</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          <InputField
            label="Email"
            type="email"
            value={email}
            readonly={false}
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

          <div className="d-flex justify-content-between">
            <Button
              variant="success"
              type="submit"
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Logging in...' : 'Log in'}
            </Button>

            <Button
              variant="secondary"
              onClick={cancelHandle}
            >
              Cancel
            </Button>
          </div>
        </Form>

        <div className="text-center mt-2">
          <Link to="/forgot-password float-start" className="text-decoration-none">Forgot Password?</Link>
          <Link to="/register" className="text-decoration-none">Sign Up</Link>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default UserLogin;
