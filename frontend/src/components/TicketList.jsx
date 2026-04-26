import { CheckCircle2, Trash2 } from 'lucide-react';
import { deleteTicket, updateTicket } from '../api/ticketApi.js';
import { formatDate } from '../utils/formatters.js';
import StatusBadge from './StatusBadge.jsx';

export default function TicketList({ tickets, isAdmin = false, onChanged, onNotify }) {
  async function closeTicket(ticket) {
    const updated = await updateTicket(ticket._id, { status: 'closed' });
    onChanged(updated);
    onNotify?.(`Ticket "${updated.title}" was closed.`);
  }

  async function removeTicket(ticket) {
    await deleteTicket(ticket._id);
    onChanged(ticket, { deleted: true });
    onNotify?.(`Ticket "${ticket.title}" was deleted.`);
  }

  if (!tickets.length) {
    return <p className="empty-state">No tickets to show.</p>;
  }

  return (
    <div className="ticket-grid">
      {tickets.map((ticket) => (
        <article className="ticket-card" key={ticket._id}>
          <div className="ticket-card-header">
            <div>
              <h3>{ticket.title}</h3>
              <p>{ticket.description}</p>
            </div>
            <StatusBadge status={ticket.status} />
          </div>
          <dl className="ticket-meta">
            <div>
              <dt>Priority</dt>
              <dd>{ticket.priority}</dd>
            </div>
            <div>
              <dt>Created</dt>
              <dd>{formatDate(ticket.createdAt)}</dd>
            </div>
            <div>
              <dt>Assigned</dt>
              <dd>{ticket.assignedTo?.username || 'Unassigned'}</dd>
            </div>
            {isAdmin && (
              <div>
                <dt>Requester</dt>
                <dd>{ticket.userId?.username || 'Unknown'}</dd>
              </div>
            )}
          </dl>
          <div className="ticket-actions">
            {ticket.status !== 'closed' && (
              <button className="secondary-button" type="button" onClick={() => closeTicket(ticket)}>
                <CheckCircle2 size={16} />
                Close
              </button>
            )}
            {isAdmin && (
              <button className="danger-button" type="button" onClick={() => removeTicket(ticket)}>
                <Trash2 size={16} />
                Delete
              </button>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
