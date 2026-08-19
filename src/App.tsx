import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { MunicipalProvider } from './context/MunicipalContext';
import { LoginPage } from './components/auth/LoginPage';
import { AppLayout } from './components/layout/AppLayout';

const MainApp: React.FC = () => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <LoginPage />;
  return <AppLayout />;
};

export function App() {
  return (
    <AuthProvider>
      <MunicipalProvider>
        <MainApp />
      </MunicipalProvider>
    </AuthProvider>
  );
}

export default App;
