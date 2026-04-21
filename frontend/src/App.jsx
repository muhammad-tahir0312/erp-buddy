import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Suspense, lazy, useEffect } from "react";

const AdminLayout = lazy(() => import("./layouts/AdminLayout"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Login = lazy(() => import("./pages/Login"));
const DocumentTest = lazy(() => import("./pages/DocumentTest"));
const AccountsPage = lazy(() =>
  import("./modules/accounts").then((module) => ({ default: module.AccountsPage }))
);
const Journal = lazy(() => import("./pages/Journal"));
const JournalDetail = lazy(() => import("./pages/JournalDetail"));
const Payments = lazy(() => import("./pages/Payments"));
const Invoice = lazy(() => import("./pages/Invoice"));
const SalesInvoiceForm = lazy(() => import("./pages/SalesInvoiceForm"));
const Purchase = lazy(() => import("./pages/Purchase"));
const Sales = lazy(() => import("./pages/Sales"));
const LedgerPage = lazy(() => import("./modules/reports/pages/LedgerPage"));
const TrialBalancePage = lazy(() => import("./modules/reports/pages/TrialBalancePage"));
const SummaryPage = lazy(() => import("./modules/reports/pages/SummaryPage"));

// Protected Route Component
function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token") || localStorage.getItem("auth_token");
  
  // If no token, redirect to login
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
}

function App() {
  useEffect(() => {
    const token = localStorage.getItem("token") || localStorage.getItem("auth_token");
    if (token && !localStorage.getItem("token")) {
      localStorage.setItem("token", token);
    }
  }, []);

  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Suspense fallback={<div className="p-8 text-center text-gray-600">Loading...</div>}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/document-test" element={<ProtectedRoute><DocumentTest /></ProtectedRoute>} />
          <Route path="/accounts" element={<ProtectedRoute><AccountsPage /></ProtectedRoute>} />
          <Route path="/journal" element={<ProtectedRoute><Journal /></ProtectedRoute>} />
          <Route path="/journal/:id" element={<ProtectedRoute><JournalDetail /></ProtectedRoute>} />
          <Route path="/payments" element={<ProtectedRoute><Payments /></ProtectedRoute>} />
          <Route path="/sales/new" element={<ProtectedRoute><SalesInvoiceForm /></ProtectedRoute>} />
          <Route path="/sales" element={<ProtectedRoute><Sales /></ProtectedRoute>} />
          <Route path="/invoice/:id" element={<ProtectedRoute><Invoice /></ProtectedRoute>} />
          <Route path="/purchase" element={<ProtectedRoute><Purchase /></ProtectedRoute>} />

          <Route
            path="/"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="tenants" element={<div className='p-8'>Tenants Page</div>} />
            <Route path="companies" element={<div className='p-8'>Companies Page</div>} />
            <Route path="branches" element={<div className='p-8'>Branches Page</div>} />
            <Route path="users" element={<div className='p-8'>Users Page</div>} />
            <Route path="plans" element={<div className='p-8'>Subscription Plans Page</div>} />
            <Route path="subscriptions" element={<div className='p-8'>Subscriptions Page</div>} />
            <Route path="reports/ledger" element={<LedgerPage />} />
            <Route path="reports/trial-balance" element={<TrialBalancePage />} />
            <Route path="reports/summary" element={<SummaryPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
