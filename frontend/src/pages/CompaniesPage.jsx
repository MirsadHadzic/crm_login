import { useEffect, useState } from "react";
import { apiClient } from "../api/client";

export default function CompaniesPage() {
  const [companies, setCompanies] = useState([]);
  const [form, setForm] = useState({ name: "", industry: "" });
  const [error, setError] = useState("");

  const loadCompanies = () => {
    apiClient
      .getCompanies()
      .then(setCompanies)
      .catch((err) => setError(err.message));
  };

  useEffect(() => {
    loadCompanies();
  }, []);

  const onCreate = async (event) => {
    event.preventDefault();
    setError("");
    try {
      if (!form.name.trim()) {
        throw new Error("Company name is required");
      }
      await apiClient.createCompany(form);
      setForm({ name: "", industry: "" });
      loadCompanies();
    } catch (submitError) {
      setError(submitError.message);
    }
  };

  return (
    <section>
      <h1>Companies</h1>
      {error && <p className="error">{error}</p>}
      <div className="split">
        <form className="card" onSubmit={onCreate}>
          <h2>Create Company</h2>
          <label>
            Name
            <input
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
            />
          </label>
          <label>
            Industry
            <input
              value={form.industry}
              onChange={(event) =>
                setForm({ ...form, industry: event.target.value })
              }
            />
          </label>
          <button type="submit">Create</button>
        </form>

        <article className="card">
          <h2>All Companies</h2>
          <ul className="list">
            {companies.map((company) => (
              <li key={company.id}>
                <strong>{company.name}</strong> - {company.industry || "N/A"}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
