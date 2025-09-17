const User = require('../../models/User');

class UserDAO {
  async create(data){
    return User.create(data);
  }
  async findById(id){
    return User.findById(id);
  }
  async findByEmail(email){
    return User.findOne({ email });
  }
  async update(id, data){
    return User.findByIdAndUpdate(id, data, { new: true });
  }
}

module.exports = new UserDAO();
