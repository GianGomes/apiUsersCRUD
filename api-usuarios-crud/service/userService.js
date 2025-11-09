import { UserRepository } from '../repository/userRepository.js';

export class UserService {
  constructor() {
    this.userRepository = new UserRepository();
  }

  async createUser(userData) {
    if (!userData.name || !userData.email || !userData.password)
      throw new Error('Campos obrigatórios: name, email, password');
    return await this.userRepository.createUser(userData);
  }

  async getAllUsers() {
    return await this.userRepository.getAllUsers();
  }

  async getUserById(id) {
    const user = await this.userRepository.getUserById(id);
    if (!user) throw new Error('Usuário não encontrado');
    return user;
  }

  async updateUser(id, data) {
    return await this.userRepository.updateUser(id, data);
  }

  async deleteUser(id) {
    return await this.userRepository.deleteUser(id);
  }
}
