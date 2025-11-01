import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './utils/AuthContext';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { NotificationProvider } from './components/Notification';

const stripePromise = loadStripe('pk_test_51MT8KwGigBa3rtfTguJoMPz4sjeu40arTsZcQjSwaMTcNyLuORO3DXiNOGB1KNBOZATppBL07QUdOJKHfLNpbRB300Nd0fSWZH');

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
<Elements stripe={stripePromise}>
    <BrowserRouter>
    <AuthProvider>
    <NotificationProvider>
    <App />
    </NotificationProvider>
    </AuthProvider>

  </BrowserRouter>
  </Elements>

);
