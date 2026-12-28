# Databases & SQL Foundations

## Overview (In Plain English)

Almost every web app, mobile app, corporate directory, and SIEM stores its valuable data—usernames, password hashes, customer orders, API keys, and audit logs—inside a database. If you do not understand how databases organize data and how apps talk to them, you cannot understand SQL Injection, broken database permissions, or data-breach investigations.

Think of a **relational database (SQL)** like a super-strict Excel workbook where every spreadsheet (table) has fixed columns and links cleanly to other sheets by ID numbers. Think of a **NoSQL database** like a filing cabinet full of flexible JSON folders where each folder can hold slightly different fields without strict column rules.

This roadmap teaches you SQL basics, schemas, database authentication, and how apps connect safely (and unsafely!) to databases.

---

## Before You Start (Prerequisites)

- **Prior Roadmaps:** [Linux & Windows Internals](./Linux-and-Windows-Internals.md) and [Programming & Scripting](./Programming-and-Scripting.md).
- **Tools Needed:** `sqlite3` (pre-installed on Linux/macOS or free tiny download on Windows) or [DB Browser for SQLite](https://sqlitebrowser.org/), plus Python 3.

---

## Step-by-Step Learning Path

### Phase 1: Relational Databases & Core SQL Queries

- [ ] **Understand Tables, Rows, Columns & Keys** — Know what a **Primary Key** (`id` uniquely identifying a row) and a **Foreign Key** (linking a row in `orders` to a user in `users`) do.
- [ ] **Write Core CRUD Queries** — Read data (`SELECT ... FROM ... WHERE ... ORDER BY ... LIMIT`), insert rows (`INSERT INTO`), update rows (`UPDATE ... SET ... WHERE`), and delete rows (`DELETE FROM ... WHERE`).
- [ ] **Combine Tables with `JOIN` & `GROUP BY`** — Use `INNER JOIN` / `LEFT JOIN` to connect related tables (e.g., users + roles) and `COUNT()` / `GROUP BY` to summarize logs or records.
- [ ] **Explore Database System Metadata** — Understand what `information_schema` (MySQL/PostgreSQL) or `sqlite_master` (SQLite) stores—the map of all tables and columns inside a database.

**You are ready to move on when...** you can create two small SQLite tables (`users` and `logins`), insert sample rows, and write a `JOIN` query to list failed logins by username.

### Phase 2: SQL vs NoSQL, Schemas & Database Authentication

- [ ] **Compare Major Database Engines** — Recognize default ports and use cases for **PostgreSQL** (`5432`), **MySQL / MariaDB** (`3306`), **Microsoft SQL Server (MSSQL)** (`1433`), **SQLite** (single local file), **MongoDB** (`27017`, document NoSQL), and **Redis** (`6379`, in-memory key-value store).
- [ ] **Understand NoSQL Data Models** — Read basic JSON-like document queries (e.g., MongoDB `{ "username": "alice", "role": "user" }`) and key-value caches (Redis `GET`/`SET`), and know why Redis or MongoDB left exposed without auth is a top breach cause.
- [ ] **Grasp Database Users, Roles & Privileges** — Understand why an application should connect as a low-privilege DB user (e.g., read/write only to `app_db`) instead of `root`, `postgres`, or `sa` (which on MSSQL can sometimes execute OS commands via `xp_cmdshell`).
- [ ] **Understand Encryption at Rest & In Transit** — Know the difference between encrypting the DB connection with TLS (in transit) vs encrypting the underlying disk/tables (at rest) vs hashing sensitive columns like passwords.

**You are ready to move on when...** you can name the default ports for PostgreSQL, MySQL, MSSQL, MongoDB, and Redis, and explain why a web app should never connect to its database as `sa` or `root`.

### Phase 3: How Apps Connect to Databases (And Where Bugs Happen)

- [ ] **Trace the App-to-DB Connection Flow** — Follow how a user submits a web form -> backend reads connection string (`DB_HOST`, `DB_USER`, `DB_PASS`) from environment variables -> backend runs a query -> returns only safe fields to the browser.
- [ ] **Compare String Concatenation vs Parameterized Queries** — Understand in plain code why building SQL by gluing user input (`"SELECT * FROM users WHERE name = '" + user + "'"`) creates **SQL Injection**, while **parameterized queries / prepared statements** (`WHERE name = ?`) separate code from data completely.
- [ ] **Recognize ORMs & Query Builders** — Know what ORMs (Django ORM, SQLAlchemy, Prisma) do, and that raw query escape hatches (`.raw()`, string interpolation) still reintroduce SQLi if misused.
- [ ] **Spot Common Database Exposure Traps** — Recognize leaked `.env` connection strings, publicly exposed database ports (`3306`/`5432`/`6379` open to `0.0.0.0`), unencrypted `.sql` / `.sqlite` backup files on web servers, and NoSQL operator injection (`$ne`).

**You are ready to move on when...** you can look at a 10-line Python/SQL snippet, spot whether it is vulnerable to SQL injection or properly parameterized, and fix it cleanly.

### Phase 4: Professional — Production Database Security

In production, one shared admin account can turn a small bug into a full data breach.

- [ ] Create **separate accounts** for the app, migrations, reports, and backups, and give each one only the rights it needs
- [ ] Use **row-level security** in PostgreSQL to separate customers, and test that it holds when the app has a bug
- [ ] Set up **encrypted backups, audit logs, and a tested restore**, and learn to read a query plan with `EXPLAIN`

**Portfolio Project:** Build a two-customer app database in PostgreSQL with row-level security, limited roles, and audit logs. Publish the schema, tests, and a timed restore exercise.

**You are ready to move on when...** a test that logs in as customer A cannot read any row of customer B, even when the query has no `WHERE` clause.

---

## How to Do It (Hands-On Practice)

### Safe Local SQLite Practice (Copy-Pasteable)
Run this completely safe local sandbox in Linux/macOS/WSL (or `sqlite3` on Windows):

```bash
# Create an isolated local SQLite practice database
sqlite3 lab_practice.db <<'EOF'
CREATE TABLE users (
  id INTEGER PRIMARY KEY,
  username TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL
);
CREATE TABLE audit_logs (
  id INTEGER PRIMARY KEY,
  user_id INTEGER,
  action TEXT NOT NULL,
  status TEXT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
INSERT INTO users (username, role) VALUES ('alice', 'analyst'), ('bob', 'admin');
INSERT INTO audit_logs (user_id, action, status) VALUES
  (1, 'login', 'success'),
  (1, 'export_report', 'denied'),
  (2, 'login', 'success');

-- Query joined records cleanly
SELECT u.username, u.role, a.action, a.status
FROM audit_logs a
JOIN users u ON a.user_id = u.id;
EOF
```

### Safe Parameterized Query Example (Python)
```python
import sqlite3

conn = sqlite3.connect("lab_practice.db")
cur = conn.cursor()

# SAFE: '?' placeholder separates SQL logic from user input
target_user = "alice"
cur.execute("SELECT id, username, role FROM users WHERE username = ?", (target_user,))
print(cur.fetchall())
conn.close()
```

### TryHackMe Hands-On Rooms
- [SQL Injection Lab](https://tryhackme.com/room/sqlilab) — See firsthand how unsafe SQL concatenation behaves in a legal lab
- [SQL Injection (sqlinjectionlm)](https://tryhackme.com/room/sqlinjectionlm) — Beginner-friendly SQLi concepts and database enumeration
- [Injection](https://tryhackme.com/room/injection) — How unsanitized inputs break backend queries and commands
- [Poster](https://tryhackme.com/room/poster) — Hands-on PostgreSQL service inspection in a lab
- [Couch](https://tryhackme.com/room/couch) — Hands-on NoSQL (CouchDB) lab fundamentals

---

## How NOT to Do It (Common Mistakes & Traps)

- **Thinking Input Blacklists Stop SQL Injection:** Filtering out spaces or the word `SELECT` fails easily (`SeLeCt`, comments `/**/`, encodings). Always use **parameterized queries**.
- **Connecting Apps as `root` / `postgres` / `sa`:** If an attacker finds a bug in your web app, high-privilege DB credentials let them read other databases, dump hashes, or even run OS commands.
- **Exposing Database Ports Directly to the Internet:** Databases belong on private internal subnets—never exposed publicly on `0.0.0.0:3306` or `0.0.0.0:6379` unless strictly firewalled and TLS-authenticated.
- **Testing `sqlmap` on Real Websites:** Never run automated SQL injection tools against live websites you do not have written permission to test. Use local SQLite/Docker labs or TryHackMe rooms only.
- **Storing Plaintext Passwords or Backups in Public Folders:** Leaving `backup.sql` or `users.db` inside `/var/www/html/` lets anyone download your entire database over HTTP.

---

## Free Resources & Toolkit

| Tool / Resource | Purpose | Link |
| :--- | :--- | :--- |
| **SQLBolt** | Fast interactive browser lessons for SQL syntax | [sqlbolt.com](https://sqlbolt.com/) |
| **DB Browser for SQLite** | Free GUI to inspect local `.db` / `.sqlite` files | [sqlitebrowser.org](https://sqlitebrowser.org/) |
| **PostgreSQL / SQLite Docs** | Official query and security documentation | [sqlite.org](https://www.sqlite.org/) · [postgresql.org](https://www.postgresql.org/) |
| **OWASP SQL Injection Prevention Cheat Sheet** | Gold-standard defensive coding patterns | [cheatsheetseries.owasp.org](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html) |

---

## How to Proceed Next

- **Next in Foundations:** Learn how browsers, cookies, JWTs, and APIs sit in front of databases in [Web Technologies & Browser Internals](./Web-Technologies-and-Browser-Internals.md).
- **Defensive Path:** Secure code and database patterns in [AppSec & DevSecOps](../Defensive%20Security/AppSec-and-DevSecOps.md).
- **Offensive Path:** Master web and database exploitation legally in [Web Application Security](../Offensive%20Security/Web-Application-Security.md) and [PortSwigger Labs Roadmap](../Offensive%20Security/PortSwigger-Labs-Roadmap.md).
