import express from 'express';
import { UserController } from '../controller/userController.js';

const router = express.Router();
const userController = new UserController();

router.post('/users', (req, res) => userController.createUser(req, res)); // cria
router.get('/users', (req, res) => userController.getAllUsers(req, res)); // lê tudo
router.get('/users/:id', (req, res) => userController.getUserById(req, res)); // lê por id
router.put('/users/:id', (req, res) => userController.updateUser(req, res)); // update
router.delete('/users/:id', (req, res) => userController.deleteUser(req, res)); // deleta

export default router;
