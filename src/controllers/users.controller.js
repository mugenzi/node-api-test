import * as service from '../services/users.service.js';

export async function list(req, res, next) {
  try { res.json(await service.list()); } catch (e) { next(e); }
}

export async function create(req, res, next) {
  try { res.status(201).json(await service.create(req.body)); } catch (e) { next(e); }
}

export async function getById(req, res, next) {
  try {
    const user = await service.getById(req.params.id);
    if (!user) return res.status(404).json({ message: 'Not found' });
    res.json(user);
  } catch (e) { next(e); }
}

export async function update(req, res, next) {
  try { res.json(await service.update(req.params.id, req.body)); } catch (e) { next(e); }
}

export async function remove(req, res, next) {
  try { await service.remove(req.params.id); res.status(204).send(); } catch (e) { next(e); }
}
