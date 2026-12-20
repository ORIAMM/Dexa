-- initialize baru karena Synchronize nya di set false, dan sekalian buat akun dummy untuk testing
-- ini menggunakan docker compose

CREATE TABLE IF NOT EXISTS users (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(254) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('employee', 'supervisor') NOT NULL DEFAULT 'employee',
    work_duration_ms INT UNSIGNED NOT NULL DEFAULT 28800000,
    name VARCHAR(120) NULL,
    birth_date DATE NULL,
    division VARCHAR(100) NULL,
    position VARCHAR(100) NULL,
    work_start TIME NULL,
    work_end TIME NULL
);

CREATE TABLE IF NOT EXISTS attendances (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNSIGNED NOT NULL,
    check_in_at_ms BIGINT UNSIGNED NOT NULL,
    check_out_at_ms BIGINT UNSIGNED NULL,
    work_duration_ms INT UNSIGNED NOT NULL,
    photo_data MEDIUMBLOB NULL,
    photo_mime_type VARCHAR(32) NULL,

    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS sessions (
    session_id VARCHAR(128) COLLATE utf8mb4_bin PRIMARY KEY,
    expires INT UNSIGNED NOT NULL,
    data MEDIUMTEXT COLLATE utf8mb4_bin
) DEFAULT CHARSET=utf8mb4;

INSERT INTO users (
    email,
    password_hash,
    role,
    work_duration_ms,
    name,
    birth_date,
    division,
    position,
    work_start,
    work_end
)
VALUES
(
    'supervisor.demo@clockin.test',
    '$argon2id$v=19$m=65536,t=3,p=4$tvoWqlpFb2fyU/OAQLwY1Q$NnQ5rvK46TKeVAPFhS2U3zERQBktaCk8gUMjag8gZp4',
    'supervisor',
    60000,
    'Demo Supervisor',
    '1995-01-01',
    'Management',
    'Supervisor',
    '08:00:00',
    '08:01:00'
),
(
    'employee.demo@clockin.test',
    '$argon2id$v=19$m=65536,t=3,p=4$Fi4kJNMu5Uk1uRFxPZ0m9g$7kgmgF8S2wgUfTr2zxd9ctisknBiP7iK2mbG9l9cO6w',
    'employee',
    60000,
    'Demo Employee',
    '2000-01-01',
    'Engineering',
    'Staff',
    '08:00:00',
    '08:01:00'
)
ON DUPLICATE KEY UPDATE id = id;