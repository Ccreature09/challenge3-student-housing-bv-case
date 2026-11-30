-- The cleaning tables were renamed in Supabase to follow the upper-case naming
-- of the other tables (HOUSES, ROOMS, …). This records that rename so a fresh
-- database ends up the same. Safe to run again: it only renames tables that
-- still have the old lower-case name. Constraint and index names keep their
-- original lower-case names.
DO $$ BEGIN
  IF to_regclass('public.cleaning_areas') IS NOT NULL AND to_regclass('public."CLEANING_AREAS"') IS NULL THEN
    ALTER TABLE "cleaning_areas" RENAME TO "CLEANING_AREAS";
  END IF;
  IF to_regclass('public.cleaning_tasks') IS NOT NULL AND to_regclass('public."CLEANING_TASKS"') IS NULL THEN
    ALTER TABLE "cleaning_tasks" RENAME TO "CLEANING_TASKS";
  END IF;
END $$;
