import { getDatabaseDriver, query } from '@/lib/db'

/**
 * The original database schema only allowed the `modern` and `minimal`
 * templates. The app now also ships `classic` and `executive`, so databases
 * created before that change must be repaired. We do it lazily (once per
 * server process) so an existing Hostinger database keeps working after a
 * deployment without a manual phpMyAdmin step.
 */
const TEMPLATE_CONSTRAINT = 'cvs_template_check'
const TEMPLATE_CHECK =
  "template IN ('modern', 'minimal', 'classic', 'executive')"

let migration: Promise<void> | null = null

export function ensureCvSchema(): Promise<void> {
  if (!migration) {
    migration = migrateCvTemplateConstraint().catch((error) => {
      // Allow the next request to retry after a transient database error.
      migration = null
      throw error
    })
  }
  return migration
}

export function isTemplateConstraintError(error: unknown): boolean {
  const code = (error as { code?: string } | null)?.code
  const errno = (error as { errno?: number } | null)?.errno
  const message = error instanceof Error ? error.message : String(error ?? '')

  return (
    code === 'ER_CHECK_CONSTRAINT_VIOLATED' ||
    errno === 3819 ||
    // PostgreSQL check_violation
    code === '23514' ||
    message.includes(TEMPLATE_CONSTRAINT) ||
    /check constraint/i.test(message)
  )
}

async function migrateCvTemplateConstraint(): Promise<void> {
  if (getDatabaseDriver() === 'postgres') {
    await migratePostgres()
    return
  }

  await migrateMariaDb()
}

async function migratePostgres(): Promise<void> {
  const result = await query<{ definition: string }>(
    `SELECT pg_get_constraintdef(oid) AS definition
       FROM pg_constraint
      WHERE conname = ?
        AND conrelid = 'cvs'::regclass`,
    [TEMPLATE_CONSTRAINT],
  )

  const definition = result.rows[0]?.definition
  if (!definition || definition.includes('classic')) return

  await query(`ALTER TABLE cvs DROP CONSTRAINT IF EXISTS ${TEMPLATE_CONSTRAINT}`)
  await query(
    `ALTER TABLE cvs ADD CONSTRAINT ${TEMPLATE_CONSTRAINT} CHECK (${TEMPLATE_CHECK})`,
  )
}

async function migrateMariaDb(): Promise<void> {
  const clause = await getMariaDbCheckClause()

  // No constraint at all means the database is already permissive enough.
  if (!clause || clause.includes('classic')) return

  try {
    // MariaDB and MySQL 8.0.19+ accept DROP CONSTRAINT.
    await query(`ALTER TABLE cvs DROP CONSTRAINT ${TEMPLATE_CONSTRAINT}`)
  } catch (error) {
    if ((await getMariaDbCheckClause()) === null) return

    // Older MySQL releases only support DROP CHECK.
    try {
      await query(`ALTER TABLE cvs DROP CHECK ${TEMPLATE_CONSTRAINT}`)
    } catch (dropError) {
      if ((await getMariaDbCheckClause()) === null) return
      throw dropError ?? error
    }
  }

  try {
    await query(
      `ALTER TABLE cvs ADD CONSTRAINT ${TEMPLATE_CONSTRAINT} CHECK (${TEMPLATE_CHECK})`,
    )
  } catch (error) {
    // Another process may have recreated the constraint first.
    const current = await getMariaDbCheckClause()
    if (current?.includes('classic')) return
    throw error
  }
}

async function getMariaDbCheckClause(): Promise<string | null> {
  const result = await query<{ check_clause: string }>(
    `SELECT CHECK_CLAUSE AS check_clause
       FROM information_schema.CHECK_CONSTRAINTS
      WHERE CONSTRAINT_SCHEMA = DATABASE()
        AND CONSTRAINT_NAME = ?
      LIMIT 1`,
    [TEMPLATE_CONSTRAINT],
  )

  return result.rows[0]?.check_clause ?? null
}
