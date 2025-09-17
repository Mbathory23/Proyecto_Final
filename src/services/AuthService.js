/*const jwt = require('jsonwebtoken');
const UserRepository = require('../repositories/UserRepository');
const UserDTO = require('../dtos/UserDTO');
const { signResetToken, verifyResetToken } = require('../utils/tokenUtil');
const mailer = require('../utils/mailer');

class AuthService {
  async register(payload){
    const user = await UserRepository.create(payload);
    return new UserDTO(user);
  }

  async login({ email, password }){
    const user = await UserRepository.findByEmail(email);
    if (!user) throw new Error('Invalid credentials');
    const match = await user.comparePassword(password);
    if (!match) throw new Error('Invalid credentials');
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
    return { token, user: new UserDTO(user) };
  }

  async getCurrent(userId){
    const user = await UserRepository.findById(userId);
    return new UserDTO(user);
  }

  async sendResetPassword(email){
    const user = await UserRepository.findByEmail(email);
    if (!user) throw new Error('No user with that email');
    const resetToken = signResetToken({ id: user._id });
    user.resetToken = resetToken;
    user.resetTokenExp = Date.now() + 60*60*1000; // 1 hour
    await UserRepository.update(user._id, { resetToken: user.resetToken, resetTokenExp: user.resetTokenExp });
    const resetLink = `${process.env.BASE_URL}/api/auth/reset?token=${resetToken}`;
    const html = `<p>Click para resetear tu contraseña (expira en 1 hora):</p><p><a href="${resetLink}">Resetear contraseña</a></p>`;
    await mailer.sendMail({ to: user.email, subject: 'Reset password', html });
    return true;
  }

  async resetPassword(token, newPassword){
    const payload = verifyResetToken(token);
    const user = await UserRepository.findById(payload.id);
    if (!user) throw new Error('Invalid token');
    if (user.resetToken !== token) throw new Error('Token does not match');
    if (user.resetTokenExp < Date.now()) throw new Error('Token expired');
    const same = await user.comparePassword(newPassword);
    if (same) throw new Error('New password must be different from previous');
    user.password = newPassword;
    user.resetToken = undefined;
    user.resetTokenExp = undefined;
    await UserRepository.update(user._id, { password: user.password, resetToken: null, resetTokenExp: null });
    return true;
  }
}

module.exports = new AuthService();*/

const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const UserRepository = require('../repositories/UserRepository');

module.exports = {
  register: async ({ firstName, lastName, email, password }) => {
    const exists = await UserRepository.findByEmail(email);
    if (exists) throw new Error('Email already in use');

    // Si tu modelo User ya hashea en pre('save'), podés guardar plain.
    // Si NO, hasheá acá:
    const hash = await bcrypt.hash(password, 10);

    const user = await UserRepository.create({
      firstName,
      lastName,
      email,
      password: hash,
      role: 'user',
    });

    return {
      id: user._id.toString(),
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
    };
  },

  login: async ({ email, password }) => {
    const user = await UserRepository.findByEmail(email);
    if (!user) throw new Error('Invalid credentials');

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) throw new Error('Invalid credentials');

    // 🔴 IMPORTANTE: firmar con { id: user._id }
    const token = jwt.sign(
      { id: user._id.toString(), role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
    );

    return {
      token,
      user: {
        id: user._id.toString(),
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
      },
    };
  },
};

