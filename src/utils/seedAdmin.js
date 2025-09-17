// src/utils/seedAdmin.js
/*const bcrypt = require('bcrypt');
const User = require('../models/User');

module.exports = async function seedAdmin() {
  try {
    const email = process.env.ADMIN_EMAIL;
    const plainPass = process.env.ADMIN_PASSWORD;

    if (!email || !plainPass) {
      console.warn('⚠️  ADMIN_EMAIL o ADMIN_PASSWORD no están definidos en .env (se salta seed de admin).');
      return;
    }

    let admin = await User.findOne({ email });
    if (admin) {
      // Si ya existe, aseguro el rol admin
      if (admin.role !== 'admin') {
        admin.role = 'admin';
        await admin.save();
        console.log(`🔁 Usuario ${email} promovido a admin.`);
      } else {
        console.log(`✅ Admin existente: ${email}`);
      }
      return;
    }

    const hash = await bcrypt.hash(plainPass, 10);
    admin = await User.create({
      firstName: 'Admin',
      lastName: 'Seed',
      email,
      password: hash,
      role: 'admin',
    });

    console.log(`🆕 Admin creado: ${email}`);
  } catch (err) {
    console.error('❌ Error seeding admin:', err.message);
  }
};*/

// src/utils/seedAdmin.js
const User = require('../models/User');

module.exports = async function seedAdmin() {
  try {
    const email = process.env.ADMIN_EMAIL;
    const plainPass = process.env.ADMIN_PASSWORD;

    if (!email || !plainPass) {
      console.warn('⚠️  ADMIN_EMAIL o ADMIN_PASSWORD no definidos en .env. Se omite seed de admin.');
      return;
    }

    let admin = await User.findOne({ email });

    if (admin) {
      // Asegurar rol y resetear pass en claro para que el pre-save lo hashee 1 sola vez
      let changed = false;

      if (admin.role !== 'admin') {
        admin.role = 'admin';
        changed = true;
      }

      // Opcional pero recomendable para corregir contraseñas viejas dobles-hash:
      admin.password = plainPass;
      changed = true;

      if (changed) {
        await admin.save(); // dispara pre('save') y hashea correctamente
        console.log(`🔁 Admin actualizado: ${email} (rol/password asegurados)`);
      } else {
        console.log(`✅ Admin existente: ${email}`);
      }
      return;
    }

    // Crear admin nuevo con password en claro (pre-save lo hashea)
    await User.create({
      firstName: 'Admin',
      lastName: 'Seed',
      email,
      password: plainPass,
      role: 'admin',
    });

    console.log(`🆕 Admin creado: ${email}`);
  } catch (err) {
    console.error('❌ Error seeding admin:', err.message);
  }
};
