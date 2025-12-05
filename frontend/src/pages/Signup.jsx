import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'guest' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: wire to backend signup endpoint
    alert(`Signup attempt for ${form.email} as ${form.role}`);
  };

  return (
    <section className="card">
      <h1>Sign Up</h1>
      <form onSubmit={handleSubmit} className="form">
        <label>
          Name
          <input
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Email
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Password
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            minLength={6}
            required
          />
        </label>
        <label>
          Role
          <select name="role" value={form.role} onChange={handleChange}>
            <option value="guest">Guest</option>
            <option value="host">Host</option>
          </select>
        </label>
        <button type="submit">Create account</button>
      </form>
      <p className="helper">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </section>
  );
}

