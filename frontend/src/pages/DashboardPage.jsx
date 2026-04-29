import { useEffect, useState } from "react";
import { apiClient } from "../api/client";

export default function DashboardPage() {
  const [metrics, setMetrics] = useState({
    totalCustomers: 0,
    totalCompanies: 0,
    recentInteractions: [],
  });
  const [error, setError] = useState("");

  useEffect(() => {
    apiClient
      .getDashboard()
      .then(setMetrics)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <section>
      <h1>Dashboard</h1>
      {error && <p className="error">{error}</p>}
      <div className="stats-grid">
        <article className="card stat">
          <h2>{metrics.totalCustomers}</h2>
          <p>Total Customers</p>
        </article>
        <article className="card stat">
          <h2>{metrics.totalCompanies}</h2>
          <p>Total Companies</p>
        </article>
      </div>
      <article className="card">
        <h2>Recent Interactions</h2>
        <ul className="list">
          {metrics.recentInteractions.map((interaction) => (
            <li key={interaction.id}>
              <strong>{interaction.type}</strong> with {interaction.customer_name}:{" "}
              {interaction.note}
            </li>
          ))}
          {metrics.recentInteractions.length === 0 && (
            <li className="muted">No interactions yet.</li>
          )}
        </ul>
      </article>
    </section>
  );
}
