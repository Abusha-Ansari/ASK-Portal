# Database Migrations Guide

- **Naming:** Use 3-digit zero-padded sequential prefixes (`001_core_students.sql`, `005_resume_builder.sql`, `006_digital_portfolio.sql`).
- **Types:** Use PostgreSQL types (`BIGINT GENERATED ALWAYS AS IDENTITY`, `SMALLINT`, `TIMESTAMPTZ`, `NUMERIC`, `BOOLEAN`).
- **Foreign Keys:** Reference `students(id)` using `student_id BIGINT NOT NULL REFERENCES students(id) ON DELETE CASCADE` and add `CREATE INDEX` on every foreign key.
- **Safety:** Always use `IF NOT EXISTS` and parameterized queries (`$1`, `$2`) in Fastify.