import { useEffect, useState } from 'react';
import { fetchTickets } from '../api/ticketApi.js';
import TicketForm from '../components/TicketForm.jsx';
import TicketList from '../components/TicketList.jsx';
import { useAuth } from '../utils/useAuth.js';

export default function TicketManagementPage() {
  const { isAdmin } = useAuth();
  const [tickets, setTickets] = useState([]);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchTickets()
      .then(setTickets)
      .catch((caughtError) => setError(caughtError.message));
  }, []);

  function handleChanged(ticket, options = {}) {
    if (options.deleted) {
      setTickets((current) => current.filter((item) => item._id !== ticket._id));
      return;
    }

    setTickets((current) => {
      const exists = current.some((item) => item._id === ticket._id);
      return exists ? current.map((item) => (item._id === ticket._id ? ticket : item)) : [ticket, ...current];
    });
  }

  return (
    <section className="page-section">
      <div className="page-heading">
        <div>
          <span>Tickets</span>
          <h1>Manage requests</h1>
        </div>
      </div>

      {notice && <p className="alert success">{notice}</p>}
      {error && <p className="alert error">{error}</p>}

      <div className="ticket-layout">
        <TicketForm
          onCreated={(ticket) => {
            handleChanged(ticket);
            setNotice(`Ticket "${ticket.title}" was created.`);
          }}
        />
        <TicketList tickets={tickets} isAdmin={isAdmin} onChanged={handleChanged} onNotify={setNotice} />
      </div>
    </section>
  );
}
