import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiClient } from "../api/client";
import Modal from "../components/Modal";

const initialForm = { name: "", email: "", phone: "", company_id: "" };

export default function CustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const [customerData, companyData] = await Promise.all([
        apiClient.getCustomers(),
        apiClient.getCompanies(),
      ]);
      setCustomers(customerData);
      setCompanies(companyData);
    } catch (loadError) {
      setError(loadError.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const openCreate = () => {
    setEditingCustomer(null);
    setForm(initialForm);
    setIsModalOpen(true);
  };

  const openEdit = (customer) => {
    setEditingCustomer(customer);
    setForm({
      name: customer.name,
      email: customer.email,
      phone: customer.phone || "",
      company_id: String(customer.company_id),
    });
    setIsModalOpen(true);
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      if (!form.name || !form.email || !form.company_id) {
        throw new Error("Name, email and company are required");
      }
      const payload = { ...form, company_id: Number(form.company_id) };
      if (editingCustomer) {
        await apiClient.updateCustomer(editingCustomer.id, payload);
      } else {
        await apiClient.createCustomer(payload);
      }
      setIsModalOpen(false);
      setForm(initialForm);
      loadData();
    } catch (submitError) {
      setError(submitError.message);
    }
  };

  return (
    <section>
      <div className="row-between">
        <h1>Customers</h1>
        <button onClick={openCreate}>New Customer</button>
      </div>
      {error && <p className="error">{error}</p>}
      <article className="card">
        <ul className="list">
          {customers.map((customer) => (
            <li key={customer.id} className="row-between">
              <div>
                <Link to={`/customers/${customer.id}`}>{customer.name}</Link>
                <p className="muted">
                  {customer.email} | {customer.company_name}
                </p>
              </div>
              <button onClick={() => openEdit(customer)}>Edit</button>
            </li>
          ))}
        </ul>
      </article>

      {isModalOpen && (
        <Modal
          title={editingCustomer ? "Edit Customer" : "Create Customer"}
          onClose={() => setIsModalOpen(false)}
        >
          <form className="form" onSubmit={onSubmit}>
            <label>
              Name
              <input
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
              />
            </label>
            <label>
              Email
              <input
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
              />
            </label>
            <label>
              Phone
              <input
                value={form.phone}
                onChange={(event) => setForm({ ...form, phone: event.target.value })}
              />
            </label>
            <label>
              Company
              <select
                value={form.company_id}
                onChange={(event) =>
                  setForm({ ...form, company_id: event.target.value })
                }
              >
                <option value="">Select company</option>
                {companies.map((company) => (
                  <option key={company.id} value={company.id}>
                    {company.name}
                  </option>
                ))}
              </select>
            </label>
            <button type="submit">Save</button>
          </form>
        </Modal>
      )}
    </section>
  );
}
