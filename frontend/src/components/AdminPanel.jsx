import { useEffect, useMemo, useState } from 'react';
import { fetchTickets, updateTicket } from '../api/ticketApi.js';
import { formatDate } from '../utils/formatters.js';
import { useAuth } from '../utils/useAuth.js';
import StatusBadge from './StatusBadge.jsx';

export default function AdminPanel() {
  const { user } = useAuth();
  const [tickets, setTickets] = useState([]);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const openTickets = useMemo(() => tickets.filter((ticket) => ticket.status !== 'closed'), [tickets]);

  useEffect(() => {
    fetchTickets()
      .then(setTickets)
      .catch((caughtError) => setError(caughtError.message));
  }, []);

  async function patchTicket(id, payload) {
    setError('');
    setNotice('');

    try {
      const updated = await updateTicket(id, payload);
      setTickets((current) => current.map((ticket) => (ticket._id === updated._id ? updated : ticket)));
      setNotice(`Ticket "${updated.title}" was updated.`);
    } catch (caughtError) {
      setError(caughtError.message);
    }
  }

  return (
    <section className="page-section">
      <div className="page-heading">
        <div>
          <span>Admin panel</span>
          <h1>Ticket queue</h1>
        </div>
        <strong>{openTickets.length} active</strong>
      </div>

      {notice && <p className="alert success">{notice}</p>}
      {error && <p className="alert error">{error}</p>}

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Ticket</th>
              <th>Requester</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((ticket) => (
              <tr key={ticket._id}>
                <td>
                  <strong>{ticket.title}</strong>
                  <small>{ticket.description}</small>
                </td>
                <td>{ticket.userId?.username || 'Unknown'}</td>
                <td>
                  <StatusBadge status={ticket.status} />
                </td>
                <td>
                  <select
                    value={ticket.priority}
                    onChange={(event) => patchTicket(ticket._id, { priority: event.target.value })}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                </td>
                <td>{formatDate(ticket.createdAt)}</td>
                <td className="table-actions">
                  <button
                    type="button"
                    onClick={() => patchTicket(ticket._id, { assignedTo: user.id, status: 'in_progress' })}
                  >
                    Assign to me
                  </button>
                  <button type="button" onClick={() => patchTicket(ticket._id, { status: 'closed' })}>
                    Resolve
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
