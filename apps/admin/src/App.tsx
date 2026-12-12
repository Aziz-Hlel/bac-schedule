import { APP_DIR } from '@/config/direction';
import queryClient from '@/config/react-query';
import { AuthProvider } from '@/contexts/AuthContext';
import NetworkStatusGuard from '@/guard/NetworkStatusGuard';
import { router } from '@/router';
import { ThemeProvider } from '@/utils/theme-provider';
import { QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from 'react-router';
import { Toaster } from 'sonner';

const App = () => (
  <ThemeProvider defaultTheme='dark' storageKey='vite-ui-theme'>
    <div dir={APP_DIR}>
      <QueryClientProvider client={queryClient}>
        <Toaster />
        <NetworkStatusGuard>
          <AuthProvider>
            <RouterProvider router={router} />
          </AuthProvider>
        </NetworkStatusGuard>
      </QueryClientProvider>
    </div>
  </ThemeProvider>
);

export default App;
