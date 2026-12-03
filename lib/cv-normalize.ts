import {
  Certificate,
  CVData,
  CVTemplate,
  DEFAULT_CV_DATA,
  DEFAULT_THEME_SETTINGS,
  Education,
  Experience,
  Language,
  Project,
  Skill,
  ThemeSettings,
} from '@/lib/types/cv'

export const CV_TEMPLATES: readonly CVTemplate[] = [
  'modern',
  'minimal',
  'classic',
  'executive',
]

const FONT_SIZES: readonly ThemeSettings['fontSize'][] = ['small', 'medium', 'large']
const LAYOUTS: readonly ThemeSettings['layout'][] = ['single', 'double']
const PHOTO_SHAPES: readonly ThemeSettings['photoShape'][] = ['circle', 'square', 'rounded']

function record(value: unknown): Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {}
}

function text(value: unknown): string {
  return typeof value === 'string' ? value : ''
}

function newId(): string {
  if (typeof globalThis.crypto?.randomUUID === 'function') {
    return globalThis.crypto.randomUUID()
  }

  // Last-resort fallback for runtimes without Web Crypto.
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`
}

function id(value: unknown): string {
  return typeof value === 'string' && value ? value : newId()
}

function array<T>(value: unknown, normalize: (item: unknown) => T): T[] {
  return Array.isArray(value) ? value.map(normalize) : []
}

export function normalizeTemplate(value: unknown): CVTemplate {
  return typeof value === 'string' && (CV_TEMPLATES as readonly string[]).includes(value)
    ? (value as CVTemplate)
    : 'modern'
}

export function normalizeCVData(value: unknown): CVData {
  const source = record(value)
  const personalInfo = record(source.personalInfo)

  return {
    personalInfo: {
      fullName: text(personalInfo.fullName),
      jobTitle: text(personalInfo.jobTitle),
      email: text(personalInfo.email),
      phone: text(personalInfo.phone),
      location: text(personalInfo.location),
      linkedin: text(personalInfo.linkedin),
      website: text(personalInfo.website),
      summary: text(personalInfo.summary),
    },
    experiences: array<Experience>(source.experiences, (item) => {
      const entry = record(item)
      return {
        id: id(entry.id),
        company: text(entry.company),
        position: text(entry.position),
        startDate: text(entry.startDate),
        endDate: text(entry.endDate),
        current: entry.current === true,
        description: text(entry.description),
      }
    }),
    education: array<Education>(source.education, (item) => {
      const entry = record(item)
      return {
        id: id(entry.id),
        institution: text(entry.institution),
        degree: text(entry.degree),
        field: text(entry.field),
        startDate: text(entry.startDate),
        endDate: text(entry.endDate),
        gpa: text(entry.gpa),
      }
    }),
    skills: array<Skill>(source.skills, (item) => {
      const entry = record(item)
      return {
        id: id(entry.id),
        name: text(entry.name),
        level: text(entry.level) as Skill['level'],
      }
    }),
    languages: array<Language>(source.languages, (item) => {
      const entry = record(item)
      return {
        id: id(entry.id),
        name: text(entry.name),
        level: text(entry.level) as Language['level'],
      }
    }),
    projects: array<Project>(source.projects, (item) => {
      const entry = record(item)
      return {
        id: id(entry.id),
        name: text(entry.name),
        description: text(entry.description),
        link: text(entry.link),
      }
    }),
    certificates: array<Certificate>(source.certificates, (item) => {
      const entry = record(item)
      return {
        id: id(entry.id),
        name: text(entry.name),
        issuer: text(entry.issuer),
        date: text(entry.date),
      }
    }),
  }
}

export function normalizeThemeSettings(value: unknown): ThemeSettings {
  const source = record(value)

  return {
    primaryColor: text(source.primaryColor) || DEFAULT_THEME_SETTINGS.primaryColor,
    fontFamily: text(source.fontFamily) || DEFAULT_THEME_SETTINGS.fontFamily,
    fontSize: FONT_SIZES.includes(source.fontSize as ThemeSettings['fontSize'])
      ? (source.fontSize as ThemeSettings['fontSize'])
      : DEFAULT_THEME_SETTINGS.fontSize,
    layout: LAYOUTS.includes(source.layout as ThemeSettings['layout'])
      ? (source.layout as ThemeSettings['layout'])
      : DEFAULT_THEME_SETTINGS.layout,
    showPhoto: typeof source.showPhoto === 'boolean'
      ? source.showPhoto
      : DEFAULT_THEME_SETTINGS.showPhoto,
    photoShape: PHOTO_SHAPES.includes(source.photoShape as ThemeSettings['photoShape'])
      ? (source.photoShape as ThemeSettings['photoShape'])
      : DEFAULT_THEME_SETTINGS.photoShape,
    backgroundColor: text(source.backgroundColor) || DEFAULT_THEME_SETTINGS.backgroundColor,
    accentColor: text(source.accentColor) || DEFAULT_THEME_SETTINGS.accentColor,
  }
}

export function normalizeTitle(value: unknown, language: 'ar' | 'en' = 'ar'): string {
  const title = text(value).trim().slice(0, 255)
  if (title) return title
  return language === 'en' ? 'My Resume' : 'سيرتي الذاتية'
}

export function normalizePhotoUrl(value: unknown): string | null {
  if (typeof value !== 'string') return null
  const url = value.trim()
  if (!url || url.length > 1024) return null
  return url
}

export function defaultCVData(): CVData {
  return normalizeCVData(DEFAULT_CV_DATA)
}
