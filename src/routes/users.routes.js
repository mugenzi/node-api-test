import { Router } from 'express';
import * as users from '../controllers/users.controller.js';

const r = Router();
r.get('/', users.list);
r.post('/', users.create);
r.get('/:id', users.getById);
r.patch('/:id', users.update);
r.delete('/:id', users.remove);
export default r;