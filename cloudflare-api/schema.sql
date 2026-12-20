CREATE TABLE IF NOT EXISTS courses (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  code TEXT,
  instructor TEXT,
  description TEXT,
  image TEXT
);

CREATE TABLE IF NOT EXISTS tasks (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  courseId TEXT,
  dueDate TEXT,
  priority TEXT,
  status TEXT,
  updatedAt TEXT
);

-- one single row (like the "profile" object in db.json)
CREATE TABLE IF NOT EXISTS profile (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  name TEXT,
  email TEXT,
  university TEXT,
  theme TEXT DEFAULT 'light'
);
