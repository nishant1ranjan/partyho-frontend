
import React from 'react';
import Home from './components/Home';
import AuthScreen from './components/AuthScreen';
import { useAuth } from './AuthContext';

export default function App() {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  if (!user) return <AuthScreen />;
  return <Home />;
}
