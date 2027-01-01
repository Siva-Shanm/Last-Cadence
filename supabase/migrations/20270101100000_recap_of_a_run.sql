-- The whole recap of a finished run, so past runs can be opened on any device. Runs from before have none.
alter table public.runs add column recap jsonb check (recap is null or (jsonb_typeof(recap) = 'object' and octet_length(recap::text) < 20000));
grant insert (recap) on public.runs to authenticated;
