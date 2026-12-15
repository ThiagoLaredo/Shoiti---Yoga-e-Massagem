import {lazy, Suspense} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const AppV1 = lazy(() => import('./v1/App.tsx'));

const params = new URLSearchParams(window.location.search);
const showV1 = params.get('v') === '1' || window.location.hash === '#v1';

createRoot(document.getElementById('root')!).render(
  showV1 ? (
    <Suspense fallback={<div className="min-h-screen bg-[#EBF0E8]" />}>
      <AppV1 />
    </Suspense>
  ) : (
    <App />
  ),
);
