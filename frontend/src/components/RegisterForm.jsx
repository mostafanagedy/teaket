import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../utils/useAuth.js';

export default function RegisterForm() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    role: 'user'
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await register(form);
      navigate('/dashboard', { replace: true });
    } catch (caughtError) {
      setError(caughtError.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2>Create account</h2>
      {error && <p className="alert error">{error}</p>}
      <label>
        Username
        <input name="username" value={form.username} onChange={updateField} required minLength="2" />
      </label>
      <label>
        Email
        <input name="email" type="email" value={form.email} onChange={updateField} required />
      </label>
      <label>
        Password
        <input name="password" type="password" value={form.password} onChange={updateField} required minLength="8" />
      </label>
      <label>
        Role
        <select name="role" value={form.role} onChange={updateField}>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
      </label>
      <button className="primary-button" type="submit" disabled={submitting}>
        {submitting ? 'Creating...' : 'Register'}
      </button>
      <p className="form-footer">
        Already registered? <Link to="/login">Sign in</Link>
      </p>
    </form>
  );
}
