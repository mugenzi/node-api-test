let USERS = [];
let idSeq = 1;

export async function list()       { return USERS; }
export async function create(dto)  { const u = { id: String(idSeq++), ...dto }; USERS.push(u); return u; }
export async function getById(id)  { return USERS.find(u => u.id === id) || null; }
export async function update(id,dto){ const i = USERS.findIndex(u => u.id === id); if(i<0) throw new Error('NOT_FOUND'); USERS[i] = {...USERS[i], ...dto}; return USERS[i]; }
export async function remove(id)   { USERS = USERS.filter(u => u.id !== id); }
