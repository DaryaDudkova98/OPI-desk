import type { RouteObject } from 'react-router-dom';
import { Dashboard } from './pages/dashboard';
import { DebtorRegistry } from './pages/debtorRegistry';
import { NewPayment } from './pages/newPayment';
import { HistoryPayments } from './pages/historyPayments';
import { NewDebtor } from './pages/newDebtor';
import { CompletedPayments } from './pages/completedPayments';
import { Report } from './pages/report';

export const routes: RouteObject[] = [
  { path: '/', element: <Dashboard /> },
  { path: '/debtors', element: <DebtorRegistry /> },
  // { path: '/debtors/:id', element: <DetailDebtor /> },
  { path: '/payments/new', element: <NewPayment /> },
  { path: '/payments/history', element: <HistoryPayments /> },
  { path: '/debtors/new', element: <NewDebtor /> },
  { path: '/payments/completed', element: <CompletedPayments /> },
  { path: '/reports', element: <Report /> },
];