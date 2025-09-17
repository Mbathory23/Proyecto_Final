const Ticket = require('../../models/Ticket');

class TicketDAO {
  async create(data){ return Ticket.create(data); }
  async findById(id){ return Ticket.findById(id); }
}

module.exports = new TicketDAO();
