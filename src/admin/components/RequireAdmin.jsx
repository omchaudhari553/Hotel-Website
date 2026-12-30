import { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { adminApi, getAdminToken, setAdminSession } from '../services/adminApi';

export default function RequireAdmin({ children }) {
  const location = useLocation();
  const token = getAdminToken();
  const [status, setStatus] = useState(token ? 'checking' : 'unauthenticated');

  useEffect(() => {
    if (!token) {
      setStatus('unauthenticated');
      return;
    }
    let mounted = true;
    adminApi
      .me()
      .then((user) => {
        if (!mounted) return;
        setAdminSession(token, user);
        setStatus('authenticated');
      })
      .catch(() => {
        if (!mounted) return;
        setStatus('unauthenticated');
      });
    return () => {
      mounted = false;
    };
  }, [token]);

  if (status === 'checking') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] text-[#4338CA]">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-3 border-[#C7D2FE] border-t-[#4338CA]" />
          <p className="text-xs font-semibold tracking-wide uppercase">Verifying admin session...</p>
        </div>
      </div>
    );
  }

  if (status === 'unauthenticated') {
    return <Navigate to="/admin/login" replace state={{ from: location }} />;
  }

  return children;
}
