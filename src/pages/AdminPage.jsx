import { useEffect, useState } from 'react';
import { AdminLogin } from '../components/admin/AdminLogin';
import { AllEntries } from '../components/admin/AllEntries';
import { apiGetMe, apiLogoutUser } from '../utils/portalApi';

export function AdminPage() {
  const [adminUser, setAdminUser] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    let active = true;
    apiGetMe()
      .then(({ user }) => {
        if (!active) return;
        if (user?.role === 'super_admin' || user?.role === 'jury') {
          setAdminUser(user);
        } else {
          setAdminUser(null);
        }
      })
      .catch(() => {
        if (!active) return;
        setAdminUser(null);
      })
      .finally(() => {
        if (!active) return;
        setCheckingSession(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleLogout = async () => {
    await apiLogoutUser().catch(() => {});
    setAdminUser(null);
  };

  if (checkingSession) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F9F8F4] font-sans text-sm text-stone-500">
        Verifying admin session...
      </div>
    );
  }

  if (!adminUser) {
    return <AdminLogin onLoginSuccess={setAdminUser} />;
  }

  return <AllEntries currentAdmin={adminUser} onLogout={handleLogout} />;
}
