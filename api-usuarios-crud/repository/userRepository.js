import { initDb } from '../config/database.js';

export class UserRepository {
  constructor() {
    this.db = null;
  }

  async connect() {
    if (!this.db) this.db = await initDb();
    return this.db;
  }

  // cria
  async createUser(user) {
    const db = await this.connect();
    const { name, email, password } = user;
    const result = await db.run(
      'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
      [name, email, password]
    );
    return { id: result.lastID, ...user };
  }

  // lê tudo
  async getAllUsers() {
    const db = await this.connect();
    return await db.all('SELECT * FROM users');
  }

  // lê por id
  async getUserById(id) {
    const db = await this.connect();
    return await db.get('SELECT * FROM users WHERE id = ?', [id]);
  }

  // update
  async updateUser(id, data) {
    const db = await this.connect();
    const { name, email, password } = data;
    await db.run(
      'UPDATE users SET name = ?, email = ?, password = ? WHERE id = ?',
      [name, email, password, id]
    );
    return this.getUserById(id);
  }

  // deleta
  async deleteUser(id) {
    const db = await this.connect();
    await db.run('DELETE FROM users WHERE id = ?', [id]);
    return { message: 'Usuário deletado com sucesso' };
  }
}
