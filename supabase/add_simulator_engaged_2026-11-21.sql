-- Unlock-gate telemetry (CLAUDE.md section 4): whether the student engaged with the lesson's
-- simulator before the concept check. Null for lessons with no simulator (requireSimulator off)
-- and for rows written before this column existed. Safe to run multiple times.
alter table lesson_history add column if not exists simulator_engaged boolean;
