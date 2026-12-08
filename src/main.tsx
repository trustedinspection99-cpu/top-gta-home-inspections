import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ErrorBoundary } from './components/ErrorBoundary';
import { routes } from './routes';
import './index.css';
import { trackPhoneTaps } from './lib/leadSource';

const router = createBrowserRouter(routes);
trackPhoneTaps(); // Google Analytics "phone_click" on every tel: link (2026-12-07)

ReactDOM.createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <HelmetProvider>
      <RouterProvider router={router} />
    </HelmetProvider>
  </ErrorBoundary>
);
