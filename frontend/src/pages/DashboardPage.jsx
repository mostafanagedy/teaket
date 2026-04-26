import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchTickets } from '../api/ticketApi.js';
import StatusBadge from '../components/StatusBadge.jsx';
import { formatDate } from '../utils/formatters.js';

export default function DashboardPage() {
  const [tickets, setTickets] = useState([]);
  const [error, setError] = useState('');
  const summary = useMemo(
    () => ({
      active: tickets.filter((ticket) => ticket.status !== 'closed').length,
      resolved: tickets.filter((ticket) => ticket.status === 'closed').length,
      critical: tickets.filter((ticket) => ticket.priority === 'critical').length
    }),
    [tickets]
  );

  useEffect(() => {
    fetchTickets()
      .then(setTickets)
      .catch((caughtError) => setError(caughtError.message));
  }, []);

  return (
    <section className="page-section">
      <div className="page-heading">
        <div>
          <span>Dashboard</span>
          <h1>Ticket overview</h1>
        </div>
        <Link className="primary-link" to="/tickets">
          New ticket
        </Link>
      </div>

      {error && <p className="alert error">{error}</p>}

      <div className="metric-grid">
        <article>
          <span>Active</span>
          <strong>{summary.active}</strong>
        </article>
        <article>
          <span>Resolved</span>
          <strong>{summary.resolved}</strong>
        </article>
        <article>
          <span>Critical</span>
          <strong>{summary.critical}</strong>
        </article>
      </div>

      <div className="recent-panel">
        <h2>Recent tickets</h2>
        {tickets.slice(0, 5).map((ticket) => (
          <div className="recent-row" key={ticket._id}>
            <div>
              <strong>{ticket.title}</strong>
              <small>{formatDate(ticket.createdAt)}</small>
            </div>
            <StatusBadge status={ticket.status} />
          </div>
        ))}
        {!tickets.length && <p className="empty-state">No tickets yet.</p>}
      </div>
    </section>
  );
}
