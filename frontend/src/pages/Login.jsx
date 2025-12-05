import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const { t } = useTranslation();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: wire to backend auth endpoint
    alert(`Login attempt for ${form.email}`);
  };

  return (
    <section className="card">
      <h1>{t('login.title')}</h1>
      <form onSubmit={handleSubmit} className="form">
        <label>
          {t('login.email')}
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          {t('login.password')}
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            required
          />
        </label>
        <button type="submit">{t('login.submit')}</button>
      </form>
      <p className="helper">
        {t('login.helper')} <Link to="/signup">{t('login.helperCta')}</Link>
      </p>
    </section>
  );
}

