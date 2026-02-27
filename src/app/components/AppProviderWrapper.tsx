import { Outlet } from 'react-router';
import { AppProvider } from '../context/AppContext';

export function AppProviderWrapper() {
  return (
    <AppProvider>
      <Outlet />
    </AppProvider>
  );
}
