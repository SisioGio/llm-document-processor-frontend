import React, { useState,useEffect } from 'react';

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import TestingHub from "./pages/TestingHub/TestingHub"
import Register from './pages/Register';
import Login from './pages/Login';
import ProtectedRoute from './utils/ProtectedRoute';
import { useAuth } from './utils/AuthContext';
import ContactForm from './pages/ContactForm';
import AccountConfirmation from './pages/AccountConfirmation';
import RequestPasswordReset from './pages/RequestPasswordReset';
import ResetPassword from './pages/ResetPassword';
import PrivacyStatement from './components/PrivacyStatement';
import ProjectStarter from './pages/ProjectCreator';
import PaymentPage from './pages/PaymentButton';
import UserDashboard from './pages/AccountPage';
import APIDocumentation from './pages/APIDocumentation.js'
import GettingStarted from './pages/GettingStarted.js'
import CouponValidation from './pages/ValidateToken.js';
import{initGa, trackPageView} from './myGa'
import { useLocation } from "react-router-dom";

const App = () => {

  const { auth } = useAuth();
  const location = useLocation()
  useEffect(() => {
    trackPageView(location.pathname + location.search);
  }, [location]);

  return (

    
     
<Layout>
   
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/contact" element={<ContactForm />} />
          <Route path ='/extract' element={ <ProtectedRoute><TestingHub/></ProtectedRoute>}/>
          <Route path ='/project' element={ <ProtectedRoute><ProjectStarter/></ProtectedRoute>}/>
          <Route path ='/account' element={ <ProtectedRoute><UserDashboard/></ProtectedRoute>}/>
          <Route path ='/coupon' element={ <ProtectedRoute><CouponValidation/></ProtectedRoute>}/>
          <Route path="/confirm" element={<AccountConfirmation />} />
          <Route path='/request-password-reset' element={<RequestPasswordReset/>}/>
          <Route path='/reset-password' element={<ResetPassword/>}/>
          <Route path ='/privacy-policy' element={<PrivacyStatement/>}/>
          <Route path ='/docs' element={<APIDocumentation/>}/>
          <Route path ='/gettingstarted' element={<GettingStarted/>}/>
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Layout>
   
  );
};

export default App;
