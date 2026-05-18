/**
 * Local persistence replacing Base44 backend — no cloud SDK.
 */
const PREFIX = 'side_a_sound_v1_';

const uid = () => `${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function store(key, data) {
  localStorage.setItem(PREFIX + key, JSON.stringify(data));
}

const entities = {
  RouteSession: {
    async create(record) {
      const row = { id: uid(), created_date: new Date().toISOString(), ...record };
      const all = load('RouteSession', []);
      all.unshift(row);
      store('RouteSession', all);
      return row;
    },
    async list(_sort, limit = 50) {
      const all = [...load('RouteSession', [])].sort(
        (a, b) => new Date(b.created_date || 0) - new Date(a.created_date || 0)
      );
      return all.slice(0, limit);
    },
  },
  Recommendation: {
    async create(record) {
      const row = { id: uid(), created_date: new Date().toISOString(), ...record };
      const all = load('Recommendation', []);
      all.unshift(row);
      store('Recommendation', all);
      return row;
    },
    async filter(query) {
      const all = load('Recommendation', []);
      return all.filter((r) => Object.entries(query).every(([k, v]) => r[k] === v));
    },
  },
  Collection: {
    async list(_sort, limit = 50) {
      const all = [...load('Collection', [])].sort(
        (a, b) => new Date(b.created_date || 0) - new Date(a.created_date || 0)
      );
      return all.slice(0, limit);
    },
    async create(record) {
      const row = {
        id: uid(),
        created_date: new Date().toISOString(),
        is_archived: false,
        ...record,
      };
      const all = load('Collection', []);
      all.unshift(row);
      store('Collection', all);
      return row;
    },
    async update(id, patch) {
      const all = load('Collection', []);
      const idx = all.findIndex((x) => x.id === id);
      if (idx === -1) throw new Error('Collection item not found');
      all[idx] = { ...all[idx], ...patch };
      store('Collection', all);
      return all[idx];
    },
  },
  UserProfile: {
    async filter() {
      const p = load('UserProfile', null);
      return p && p.id ? [p] : [];
    },
    async create(record) {
      const row = { id: uid(), ...record };
      store('UserProfile', row);
      return row;
    },
    async update(id, patch) {
      let row = load('UserProfile', {}) || {};
      row = { ...row, id: row.id || id, ...patch };
      store('UserProfile', row);
      return row;
    },
  },
};

const auth = {
  me: async () => {
    const err = new Error('Guest mode');
    err.status = 401;
    throw err;
  },
  logout: () => {},
  redirectToLogin: () => {},
};

export const base44 = { entities, auth };
