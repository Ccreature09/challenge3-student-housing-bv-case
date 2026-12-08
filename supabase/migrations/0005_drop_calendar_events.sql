-- CALENDAR_EVENTS was planned for cleaning tasks and a calendar, but cleaning
-- got its own tables (CLEANING_AREAS, CLEANING_TASKS) and the calendar was not
-- built, so nothing reads or writes it. It is dropped only while it is empty,
-- so no data can be lost; run again, it does nothing.
DO $$ BEGIN
  IF to_regclass('public."CALENDAR_EVENTS"') IS NOT NULL THEN
    IF EXISTS (SELECT 1 FROM "CALENDAR_EVENTS") THEN
      RAISE EXCEPTION 'CALENDAR_EVENTS is not empty; not dropping it.';
    END IF;
    DROP TABLE "CALENDAR_EVENTS";
  END IF;
END $$;
