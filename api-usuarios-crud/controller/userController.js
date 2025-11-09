import { UserService } from '../service/userService.js';

export class UserController {
  constructor() {
    this.userService = new UserService();
  }

  // CREATE
  async createUser(req, res) {
    try {
      const user = await this.userService.createUser(req.body);
      res.status(201).json(user);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // READ ALL
  async getAllUsers(req, res) {
    const users = await this.userService.getAllUsers();
    res.status(200).json(users);
  }

  // READ BY ID
  async getUserById(req, res) {
    try {
      const user = await this.userService.getUserById(req.params.id);
      res.status(200).json(user);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }

  // UPDATE
  async updateUser(req, res) {
    try {
      const user = await this.userService.updateUser(req.params.id, req.body);
      res.status(200).json(user);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // DELETE
  async deleteUser(req, res) {
    try {
      const result = await this.userService.deleteUser(req.params.id);
      res.status(200).json(result);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}
