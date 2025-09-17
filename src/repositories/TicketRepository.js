const ticketDAO = require('../daos/mongo/TicketDAO');

class TicketRepository {
  async create(payload){ return ticketDAO.create(payload); }
  async findById(id){ return ticketDAO.findById(id); }
}

module.exports = new TicketRepository();
