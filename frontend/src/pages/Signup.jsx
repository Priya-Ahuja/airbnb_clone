import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'guest' });
  const { t } = useTranslation();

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
      <h1>{t('signup.title')}</h1>
      <form onSubmit={handleSubmit} className="form">
        <label>
          {t('signup.name')}
          <input
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          {t('signup.email')}
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          {t('signup.password')}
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
          {t('signup.role')}
          <select name="role" value={form.role} onChange={handleChange}>
            <option value="guest">{t('signup.roles.guest')}</option>
            <option value="host">{t('signup.roles.host')}</option>
          </select>
        </label>
        <button type="submit">{t('signup.submit')}</button>
      </form>
      <p className="helper">
        {t('signup.helper')} <Link to="/login">{t('signup.helperCta')}</Link>
      </p>
    </section>
  );
}

