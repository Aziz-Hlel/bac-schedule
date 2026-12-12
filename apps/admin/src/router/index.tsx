import { ScrollToTop } from '@/components/helpers/ScrollToTop';
import SignIn from '@/components/SignIn/SignIn';
import { APP_DIR } from '@/config/direction';
import { CurrentSchoolProvider } from '@/contexts/CurrentSchoolContext';
import { UserSessionProvider } from '@/contexts/UserContext';
import ClassroomExamCalendar from '@/features/classrooms/classrom-exam-calendar';
import ClassroomOverview from '@/features/classrooms/overview';
import SystemSettingsFeature from '@/features/system-settings';
import AuthenticatedRoutes from '@/guard/AuthenticatedRoutes';
import Home from '@/pages/Home';
import NotFound from '@/pages/NotFound';
import Profile from '@/pages/Profile';
import Sidebar from '@/pages/Sidebar';
import SignUp from '@/pages/SignUp';
import TeacherTable from '@/pages/TeacherTable';
import UserPage from '@/pages/User';
import { createBrowserRouter, Outlet } from 'react-router';

const RootLayout = () => (
  <>
    <ScrollToTop />
    <Outlet />
  </>
);

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: '/signin', element: <SignIn /> },
      { path: '/signup', element: <SignUp /> },
      {
        element: <AuthenticatedRoutes />,
        children: [
          {
            element: <UserSessionProvider />,
            children: [
              {
                element: <Sidebar dir={APP_DIR} />,
                children: [
                  { path: '/', element: <Home /> },
                  { path: '/profile', element: <Profile /> },
                  { path: '/users', element: <UserPage /> },
                  { path: '/system-settings', element: <SystemSettingsFeature /> },
                  {
                    element: <CurrentSchoolProvider />,
                    children: [
                      { path: '/teachers', element: <TeacherTable /> },
                      {
                        path: '/classrooms',
                        children: [
                          { index: true, element: <ClassroomOverview /> },
                          { path: ':classroomId/calendar/month', element: <ClassroomExamCalendar /> },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
