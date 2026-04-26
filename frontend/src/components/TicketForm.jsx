import { useState } from 'react';
import { createTicket } from '../api/ticketApi.js';

const initialForm = {
  title: '',
  description: '',
  priority: 'medium'
};

export default function TicketForm({ onCreated }) {
  const [form, setForm] = useState(initialForm);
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
      const ticket = await createTicket(form);
      setForm(initialForm);
      onCreated(ticket);
    } catch (caughtError) {
      setError(caughtError.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="ticket-form" onSubmit={handleSubmit}>
      <h2>Create ticket</h2>
      {error && <p className="alert error">{error}</p>}
      <label>
        Title
        <input name="title" value={form.title} onChange={updateField} required maxLength="120" />
      </label>
      <label>
        Priority
        <select name="priority" value={form.priority} onChange={updateField}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="critical">Critical</option>
        </select>
      </label>
      <label>
        Description
        <textarea name="description" value={form.description} onChange={updateField} rows="5" required />
      </label>
      <button className="primary-button" type="submit" disabled={submitting}>
        {submitting ? 'Submitting...' : 'Submit ticket'}
      </button>
    </form>
  );
}
