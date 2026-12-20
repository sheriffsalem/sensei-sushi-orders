CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT NOT NULL,
  note TEXT,
  items TEXT NOT NULL,
  total INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'confirmed',
  ip TEXT,
  seen INTEGER NOT NULL DEFAULT 0,
  token TEXT NOT NULL DEFAULT '',
  mode TEXT NOT NULL DEFAULT 'delivery',
  fee INTEGER
);
CREATE INDEX IF NOT EXISTS idx_orders_created ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_ip ON orders(ip);
CREATE INDEX IF NOT EXISTS idx_orders_token ON orders(token);
CREATE TABLE IF NOT EXISTS bookings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  party TEXT NOT NULL,
  date TEXT NOT NULL,
  time TEXT NOT NULL,
  note TEXT,
  status TEXT NOT NULL DEFAULT 'new',
  ip TEXT,
  seen INTEGER NOT NULL DEFAULT 0,
  token TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS idx_bookings_date ON bookings(date);
CREATE INDEX IF NOT EXISTS idx_bookings_ip ON bookings(ip);
CREATE INDEX IF NOT EXISTS idx_bookings_token ON bookings(token);
CREATE TABLE IF NOT EXISTS settings (k TEXT PRIMARY KEY, v TEXT NOT NULL);

-- mode: 'delivery' or 'pickup'. fee: delivery fee in LE agreed with the
-- customer (NULL until the admin enters it).
-- Existing databases: the Worker adds seen/token/mode/fee itself on the first request
-- (see ensureSchema in worker.js), so no manual migration is needed.
