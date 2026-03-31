CREATE TABLE IF NOT EXISTS tasks (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO tasks (title, status)
VALUES
  ('Hoan thanh Dockerfile backend', 'done'),
  ('Tao trang about cho sinh vien', 'done'),
  ('Kiem tra docker compose', 'pending')
ON CONFLICT DO NOTHING;
