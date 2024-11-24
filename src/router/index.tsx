import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import  MasterLayout from '@layouts/MasterLayout';
import ProtectedRoute from '@router/ProtectedRoute';
import { LoginPage, RegisterPage, ForgotPasswordPage, HomePage, ProductPage, ProductDetailsPage,
  CartPage, CheckoutPage, OrderPage, UserProfilePage, ThankyouPage, OrderCancelPage, OrderDetailPage,
  ContactPage} from '@pages/index'

const AppRouter: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route element={<MasterLayout />}>
          <Route path='/' element={<HomePage />}/>
          <Route path='/products' element={<ProductPage />}/>
          <Route path='/product-detail' element={<ProductDetailsPage />}/>
          <Route path='/cart' element={<CartPage />}/>
          <Route path='/contact' element={<ContactPage />}/>
          <Route element={<ProtectedRoute />}>
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/order" element={<OrderPage />} />
            <Route path="/order-detail" element={<OrderDetailPage />} />
            <Route path='/user-profile' element={<UserProfilePage />}/>
            <Route path='/thank-you' element={<ThankyouPage />}/>
            <Route path='/order-cancel' element={<OrderCancelPage />}/>
          </Route>
        </Route>
      </Routes>
    </Router>
  );
};

export default AppRouter;
