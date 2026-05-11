import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import { Role } from '../../domain/entities/Role';
import MainLayout from '../layout/MainLayout';
import PostPage from '../pages/Post/PostPage';
import CommentPage from '../pages/Comment/CommentPage';
import UsersPage from '../pages/Users/UsersPage';

// Lazy loading de las páginas
const HomePage = lazy(() => import('../pages/Home/HomePage'));
const Login = lazy(() => import('../pages/Login'));
const Admin = lazy(() => import('../pages/Admin'));

// Componente de fallback para Suspense
const LoadingFallback = () => (
  <div style={{ 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    height: '100vh' 
  }}>
    <div>Cargando...</div>
  </div>
);

// Wrapper para añadir Suspense a cada ruta
const SuspenseWrapper = ({ children }: { children: React.ReactNode }) => (
  <Suspense fallback={<LoadingFallback />}>
    {children}
  </Suspense>
);

// Configuración del router
export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <SuspenseWrapper>
        <ProtectedRoute roles={[Role.ADMIN, Role.USER, Role.MODERATOR]}>
          <MainLayout />
        </ProtectedRoute>
      </SuspenseWrapper>
    ),
    children: [
      {
        index: true,
        element: <HomePage />
      },
      {
        element: (
        <ProtectedRoute roles={[Role.ADMIN, Role.USER, Role.MODERATOR]}>
          <PostPage />
        </ProtectedRoute>
        ),
        path: 'posts/*',
      },
      {
        element: (
        <ProtectedRoute roles={[Role.ADMIN, Role.MODERATOR]}>
          <CommentPage />
        </ProtectedRoute>
        ),
        path: 'comments/*',
      },
      {
        element: (
        <ProtectedRoute roles={[Role.ADMIN ]}>
          <UsersPage />
        </ProtectedRoute>
        ),
        path: 'users/*',
      }
    ],
  }, 
  {
    path: '/login',
    element: (
      <SuspenseWrapper>
        <Login />
      </SuspenseWrapper>
    ),
  },
  {
    path: '/admin',
    element: (
      <SuspenseWrapper>
        <ProtectedRoute roles={[Role.ADMIN]}>
          <Admin />
        </ProtectedRoute>
      </SuspenseWrapper>
    ),
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]);
