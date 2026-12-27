import queryClient from '@/config/react-query';
import { AuthProvider } from '@/contexts/AuthContext';
import { useLanguage } from '@/hooks/use-language';
import NetworkStatusGuard from '@/guard/NetworkStatusGuard';
import { router } from '@/router';
import { ThemeProvider } from '@/utils/theme-provider';
import { QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from 'react-router';
import { Toaster } from 'sonner';

const App = () => {
  const { dir } = useLanguage();

  return (
    <ThemeProvider defaultTheme='dark' storageKey='vite-ui-theme'>
      <div dir={dir}>
        <QueryClientProvider client={queryClient}>
          <Toaster richColors position='top-right' />
          <NetworkStatusGuard>
            <AuthProvider>
              <RouterProvider router={router} />
            </AuthProvider>
          </NetworkStatusGuard>
        </QueryClientProvider>
      </div>
    </ThemeProvider>
  );
};

export default App;
