import apiClient from './client.js';

export async function fetchTickets() {
  const { data } = await apiClient.get('/tickets');
  return data.tickets;
}

export async function fetchTicket(id) {
  const { data } = await apiClient.get(`/tickets/${id}`);
  return data.ticket;
}

export async function createTicket(payload) {
  const { data } = await apiClient.post('/tickets', payload);
  return data.ticket;
}

export async function updateTicket(id, payload) {
  const { data } = await apiClient.put(`/tickets/${id}`, payload);
  return data.ticket;
}

export async function deleteTicket(id) {
  const { data } = await apiClient.delete(`/tickets/${id}`);
  return data;
}
