import type { RouteObject } from 'react-router-dom';
import { Dashboard } from './pages/dashboard';
import { DebtorRegistry } from './pages/debtorRegistry';
import { NewPayment } from './pages/newPayment';

export const routes: RouteObject[] = [
  { path: '/', element: <Dashboard /> },
  { path: '/debtors', element: <DebtorRegistry /> },
  // { path: '/debtors/:id', element: <DetailDebtor /> },
  { path: '/payments/new', element: <NewPayment /> },
];