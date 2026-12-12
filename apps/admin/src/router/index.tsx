import { ScrollToTop } from '@/components/helpers/ScrollToTop';
import SignIn from '@/components/SignIn/SignIn';
import { CurrentSchoolProvider } from '@/contexts/CurrentSchoolContext';
import { UserSessionProvider } from '@/contexts/user-sessions-context';
import ClassroomExamCalendar from '@/features/classrooms/classrom-exam-calendar';
import { ClassroomBreadcrumb } from '@/features/classrooms/components/classroom-breadcrumb';
import ClassroomOverview from '@/features/classrooms/overview';
import SystemSettingsFeature from '@/features/system-settings';
import Teachers from '@/features/teachers';
import AuthenticatedRoutes from '@/guard/AuthenticatedRoutes';
import Home from '@/pages/Home';
import NotFound from '@/pages/NotFound';
import Profile from '@/pages/Profile';
import Sidebar from '@/pages/Sidebar';
import SignUp from '@/pages/SignUp';
import UserPage from '@/pages/User';
import type { RouteHandle } from '@/router/types';
import { createBrowserRouter, Navigate, Outlet } from 'react-router';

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
                element: <Sidebar />,
                children: [
                  { path: '/', element: <Home /> },
                  { path: '/profile', element: <Profile /> },
                  { path: '/users', element: <UserPage /> },
                  { path: '/system-settings', element: <SystemSettingsFeature /> },
                  {
                    element: <CurrentSchoolProvider />,
                    children: [
                      {
                        path: '/teachers',
                        handle: { breadcrumb: 'breadcrumbs.teachers' } satisfies RouteHandle,
                        children: [{ index: true, element: <Teachers /> }],
                      },
                      {
                        path: '/classrooms',
                        handle: { breadcrumb: 'breadcrumbs.classrooms' } satisfies RouteHandle,
                        children: [
                          { index: true, element: <ClassroomOverview /> },
                          {
                            path: ':classroomId',
                            handle: { breadcrumb: ClassroomBreadcrumb } satisfies RouteHandle,
                            children: [
                              // No classroom page yet: the classroom crumb links here, so send it to the calendar
                              { index: true, element: <Navigate to='calendar/month' replace /> },
                              {
                                path: 'calendar/month',
                                element: <ClassroomExamCalendar />,
                                handle: { breadcrumb: 'breadcrumbs.examCalendar' } satisfies RouteHandle,
                              },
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
        ],
      },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
