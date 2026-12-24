import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Clock,
  Loader2,
  PlusCircle,
  RefreshCw,
  Wrench
} from "lucide-react";
import { getDashboardStats } from "../services/dashboard.service";
import ComplaintList from "../components/ComplaintList";

function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
    recentComplaints: [],
    byCategory: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getDashboardStats();
      setStats({
        total: data.total || 0,
        pending: data.pending || 0,
        inProgress: data.inProgress || 0,
        resolved: data.resolved || 0,
        recentComplaints: Array.isArray(data.recentComplaints)
          ? data.recentComplaints
          : [],
        byCategory: Array.isArray(data.byCategory) ? data.byCategory : []
      });
    } catch (err) {
      setError(
        err.message ||
          "Unable to connect to the server. Make sure the backend is running."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  const statCards = [
    {
      label: "Total Complaints",
      value: stats.total,
      icon: ClipboardList,
      tone: "card-blue",
      helper: "All submitted requests"
    },
    {
      label: "Pending",
      value: stats.pending,
      icon: Clock,
      tone: "card-yellow",
      helper: "Awaiting action"
    },
    {
      label: "In Progress",
      value: stats.inProgress,
      icon: Wrench,
      tone: "card-sky",
      helper: "Currently being resolved"
    },
    {
      label: "Resolved",
      value: stats.resolved,
      icon: CheckCircle2,
      tone: "card-green",
      helper: "Completed issues"
    }
  ];

  const maxCategoryCount =
    stats.byCategory.length > 0
      ? Math.max(...stats.byCategory.map((item) => item.count))
      : 1;

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h2 className="page-title">Admin Dashboard</h2>
          <p className="page-subtitle">
            Overview of campus facility complaints and resolution progress.
          </p>
        </div>
        <div className="header-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={fetchDashboard}
            disabled={loading}
          >
            <RefreshCw size={16} className={loading ? "spin" : ""} />
            Refresh
          </button>
          <Link to="/submit" className="btn btn-primary">
            <PlusCircle size={17} />
            Submit Complaint
          </Link>
        </div>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          <AlertCircle size={18} />
          <span>{error}</span>
          <button
            type="button"
            className="alert-action"
            onClick={fetchDashboard}
          >
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="loading-state">
          <Loader2 size={28} className="spin" />
          <p>Loading dashboard statistics...</p>
        </div>
      ) : (
        <>
          {/* Stat Cards */}
          <section className="stats-grid" aria-label="Complaint statistics">
            {statCards.map(({ label, value, icon: Icon, tone, helper }) => (
              <div key={label} className={`stat-card ${tone}`}>
                <div className="stat-card-top">
                  <span className="stat-label">{label}</span>
                  <div className="stat-icon">
                    <Icon size={20} />
                  </div>
                </div>
                <p className="stat-value">{value}</p>
                <span className="stat-helper">{helper}</span>
              </div>
            ))}
          </section>

          {/* Breakdown + Recent Complaints */}
          <div className="dashboard-lower-grid">
            <section className="panel-card">
              <div className="panel-header">
                <div>
                  <h3 className="panel-title">Recent Complaints</h3>
                  <p className="panel-subtitle">
                    Latest 5 facility complaints submitted by students.
                  </p>
                </div>
                <Link to="/complaints" className="text-link">
                  View all <ArrowRight size={15} />
                </Link>
              </div>
              <ComplaintList
                complaints={stats.recentComplaints}
                compact
              />
            </section>

            <section className="panel-card">
              <div className="panel-header">
                <div>
                  <h3 className="panel-title">Complaints by Category</h3>
                  <p className="panel-subtitle">
                    Live distribution across campus facilities.
                  </p>
                </div>
              </div>
              {stats.byCategory.length === 0 ? (
                <div className="mini-empty">
                  No category data yet. Submit a complaint to see the
                  breakdown.
                </div>
              ) : (
                <div className="category-bars">
                  {stats.byCategory.map((item) => {
                    const widthPct = Math.max(
                      8,
                      Math.round((item.count / maxCategoryCount) * 100)
                    );
                    return (
                      <div key={item.category} className="category-bar-row">
                        <div className="category-bar-label">
                          <span>{item.category}</span>
                          <strong>{item.count}</strong>
                        </div>
                        <div className="progress-track">
                          <div
                            className="progress-fill"
                            style={{ width: `${widthPct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </div>
        </>
      )}
    </div>
  );
}

export default Dashboard;
