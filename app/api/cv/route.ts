import { NextResponse } from 'next/server'
import { randomUUID } from 'node:crypto'
import { getCurrentUser } from '@/lib/auth/session'
import { query } from '@/lib/db'
import {
  defaultCVData,
  normalizeCVData,
  normalizePhotoUrl,
  normalizeTemplate,
  normalizeThemeSettings,
  normalizeTitle,
} from '@/lib/cv-normalize'
import { ensureCvSchema, isTemplateConstraintError } from '@/lib/schema'

export async function GET() {
  try {
    const user = await getCurrentUser()
    if (!user) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 })

    const result = await query(
      `SELECT * FROM cvs WHERE user_id = ? ORDER BY updated_at DESC`,
      [user.id],
    )
    return NextResponse.json({ cvs: result.rows })
  } catch (error) {
    console.error('Error fetching CVs:', error)
    return NextResponse.json({ error: 'فشل في جلب السير الذاتية' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser()
    if (!user) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 })

    const body = await request.json()
    const language = body.language === 'en' ? 'en' : 'ar'
    const template = normalizeTemplate(body.template)
    const id = randomUUID()
    const data = body.data === undefined ? defaultCVData() : normalizeCVData(body.data)
    const themeSettings = normalizeThemeSettings(body.theme_settings)
    const photoUrl = normalizePhotoUrl(body.photo_url)
    const backgroundUrl = normalizePhotoUrl(body.background_url)

    const insert = () =>
      query(
        `INSERT INTO cvs
          (id, user_id, title, language, template, data, theme_settings, photo_url, background_url)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          user.id,
          normalizeTitle(body.title, language),
          language,
          template,
          JSON.stringify(data),
          JSON.stringify(themeSettings),
          photoUrl,
          backgroundUrl,
        ],
      )

    // Repair databases created before the Classic/Executive templates existed.
    // A failure here should not block modern/minimal CVs from being saved.
    try {
      await ensureCvSchema()
    } catch (error) {
      console.error('CV schema check failed:', error)
    }

    try {
      await insert()
    } catch (error) {
      if (!isTemplateConstraintError(error)) throw error
      await ensureCvSchema()
      await insert()
    }

    const result = await query('SELECT * FROM cvs WHERE id = ? AND user_id = ? LIMIT 1', [id, user.id])

    return NextResponse.json({ cv: result.rows[0] }, { status: 201 })
  } catch (error) {
    console.error('Error creating CV:', error)
    return NextResponse.json({ error: 'فشل في إنشاء السيرة الذاتية' }, { status: 500 })
  }
}
