/*const userDAO = require('../daos/mongo/UserDAO');

class UserRepository {
  async create(payload){ return userDAO.create(payload); }
  async findByEmail(email){ return userDAO.findByEmail(email); }
  async findById(id){ return userDAO.findById(id); }
  async update(id, data){ return userDAO.update(id, data); }
}

module.exports = new UserRepository();*/

const User = require('../models/User');

module.exports = {
  findById: (id) => User.findById(id),
  findByEmail: (email) => User.findOne({ email }),
  create: (data) => User.create(data),
};
