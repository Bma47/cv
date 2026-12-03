-- Allow the Classic and Executive templates on databases created with the
-- original schema (which only accepted Modern and Minimal).
ALTER TABLE cvs DROP CONSTRAINT IF EXISTS cvs_template_check;
ALTER TABLE cvs ADD CONSTRAINT cvs_template_check
  CHECK (template IN ('modern', 'minimal', 'classic', 'executive'));
