import { asyncHandler } from '../middleware/asyncHandler.js';
import Ticket from '../models/Ticket.js';
import User from '../models/User.js';

const populateFields = [
  { path: 'userId', select: 'username email' },
  { path: 'assignedTo', select: 'username email' }
];

function canManageTicket(user, ticket) {
  return user.role === 'admin' || ticket.userId.toString() === user._id.toString();
}

export const getTickets = asyncHandler(async (req, res) => {
  const query = req.user.role === 'admin' ? {} : { userId: req.user._id };
  const tickets = await Ticket.find(query).sort({ createdAt: -1 }).populate(populateFields);

  res.json({ tickets });
});

export const createTicket = asyncHandler(async (req, res) => {
  const { title, description, priority } = req.body;

  const ticket = await Ticket.create({
    title,
    description,
    priority,
    userId: req.user._id
  });

  await ticket.populate(populateFields);

  res.status(201).json({ ticket });
});

export const getTicketById = asyncHandler(async (req, res) => {
  const ticket = await Ticket.findById(req.params.id).populate(populateFields);

  if (!ticket) {
    return res.status(404).json({ message: 'Ticket not found' });
  }

  if (!canManageTicket(req.user, ticket)) {
    return res.status(403).json({ message: 'You can only view your own tickets' });
  }

  res.json({ ticket });
});

export const updateTicket = asyncHandler(async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);

  if (!ticket) {
    return res.status(404).json({ message: 'Ticket not found' });
  }

  if (!canManageTicket(req.user, ticket)) {
    return res.status(403).json({ message: 'You can only update your own tickets' });
  }

  const { title, description, status, priority, assignedTo } = req.body;

  if (req.user.role === 'admin') {
    if (status) ticket.status = status;
    if (priority) ticket.priority = priority;

    if (assignedTo !== undefined) {
      if (assignedTo === '' || assignedTo === null) {
        ticket.assignedTo = null;
      } else {
        const assignee = await User.findOne({ _id: assignedTo, role: 'admin' });
        if (!assignee) {
          return res.status(400).json({ message: 'Assignee must be an admin user' });
        }
        ticket.assignedTo = assignee._id;
      }
    }
  } else {
    if (title) ticket.title = title;
    if (description) ticket.description = description;
    if (status === 'closed') ticket.status = 'closed';
  }

  await ticket.save();
  await ticket.populate(populateFields);

  res.json({ ticket });
});

export const deleteTicket = asyncHandler(async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);

  if (!ticket) {
    return res.status(404).json({ message: 'Ticket not found' });
  }

  await ticket.deleteOne();
  res.json({ message: 'Ticket deleted successfully' });
});
