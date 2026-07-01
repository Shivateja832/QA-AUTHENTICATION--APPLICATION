import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchDashboard } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { userEmail, logout } = useAuth();
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    fetchDashboard()
      .then((res) => {
        if (isMounted) setDashboardData(res.data.data);
      })
      .catch((err) => {
        if (!isMounted) return;
        if (err.response?.status === 401) {
          // Token missing/expired/invalid -> bounce to login
          navigate("/login");
        } else {
          setLoadError("Could not load dashboard data");
        }
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [navigate]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6">
      <div className="mx-auto w-full max-w-5xl space-y-6">
        <header className="flex flex-col gap-4 rounded-[28px] border border-slate-200 bg-white px-6 py-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
          <button
            onClick={handleLogout}
            className="inline-flex items-center justify-center rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Logout
          </button>
        </header>

        {loading && <p className="text-sm text-slate-600">Loading...</p>}
        {loadError && (
          <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {loadError}
          </p>
        )}

        {dashboardData && (
          <div className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm text-slate-700">
              <span className="font-semibold text-slate-900">Logged in as:</span> {dashboardData.email || userEmail}
            </p>
            <p className="mt-3 text-sm text-slate-700">
              <span className="font-semibold text-slate-900">Route:</span> {dashboardData.route}
            </p>
            <p className="mt-4 text-sm text-slate-700">{dashboardData.message}</p>
          </div>
        )}
      </div>
    </div>
  );
}
