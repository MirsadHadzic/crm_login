import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { apiClient } from "../api/client";

export default function CustomerDetailsPage() {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);
  const [note, setNote] = useState("");
  const [type, setType] = useState("call");
  const [error, setError] = useState("");

  const loadCustomer = () => {
    apiClient
      .getCustomerById(id)
      .then(setCustomer)
      .catch((err) => setError(err.message));
  };

  useEffect(() => {
    loadCustomer();
  }, [id]);

  const addInteraction = async (event) => {
    event.preventDefault();
    setError("");
    try {
      if (!note.trim()) {
        throw new Error("Interaction note is required");
      }
      await apiClient.createInteraction({
        customer_id: Number(id),
        type,
        note,
      });
      setNote("");
      setType("call");
      loadCustomer();
    } catch (submitError) {
      setError(submitError.message);
    }
  };

  if (!customer) {
    return <p>Loading customer...</p>;
  }

  return (
    <section>
      <h1>{customer.name}</h1>
      <p className="muted">
        {customer.email} | {customer.phone || "No phone"} | {customer.company_name}
      </p>
      {error && <p className="error">{error}</p>}

      <form className="card" onSubmit={addInteraction}>
        <h2>Add Interaction</h2>
        <label>
          Type
          <select value={type} onChange={(event) => setType(event.target.value)}>
            <option value="call">Call</option>
            <option value="email">Email</option>
            <option value="meeting">Meeting</option>
          </select>
        </label>
        <label>
          Note
          <textarea
            value={note}
            onChange={(event) => setNote(event.target.value)}
            rows={3}
          />
        </label>
        <button type="submit">Save Interaction</button>
      </form>

      <article className="card">
        <h2>Interaction History</h2>
        <ul className="list">
          {customer.interactions.map((interaction) => (
            <li key={interaction.id}>
              <strong>{interaction.type}</strong>: {interaction.note}
            </li>
          ))}
          {customer.interactions.length === 0 && (
            <li className="muted">No interactions yet.</li>
          )}
        </ul>
      </article>
    </section>
  );
}
