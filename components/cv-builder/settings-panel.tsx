'use client'

import { useSearchParams } from 'next/navigation'
import { useCVStore } from '@/lib/stores/cv-store'
import type { CVTemplate } from '@/lib/types/cv'
import { ARABIC_FONTS } from '@/lib/types/cv'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

import {
  Palette,
  Type,
  Layout,
  Image as ImageIcon,
} from 'lucide-react'

const PRESET_COLORS = [
  {
    nameAr: 'أزرق داكن',
    nameEn: 'Dark Blue',
    value: '#1e40af',
  },
  {
    nameAr: 'أخضر',
    nameEn: 'Green',
    value: '#166534',
  },
  {
    nameAr: 'أحمر',
    nameEn: 'Red',
    value: '#991b1b',
  },
  {
    nameAr: 'بنفسجي',
    nameEn: 'Purple',
    value: '#6d28d9',
  },
  {
    nameAr: 'برتقالي',
    nameEn: 'Orange',
    value: '#c2410c',
  },
  {
    nameAr: 'رمادي',
    nameEn: 'Gray',
    value: '#374151',
  },
]

export function SettingsPanel() {
  const searchParams = useSearchParams()
  const isEn = searchParams.get('lang') === 'en'

  const {
    template,
    setTemplate,
    themeSettings,
    updateThemeSetting,
  } = useCVStore()

  return (
    <div className="space-y-6">

      {/* Template */}

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Layout className="h-4 w-4" />
            {isEn ? 'Template' : 'القالب'}
          </CardTitle>
        </CardHeader>

        <CardContent>
          <RadioGroup
            value={template}
            onValueChange={(value) =>
              setTemplate(value as CVTemplate)
            }
            className="grid grid-cols-2 gap-3"
          >
            {([
              { id: 'modern', en: 'Modern', ar: 'عصري', preview: 'flex' },
              { id: 'minimal', en: 'Minimal', ar: 'بسيط', preview: 'center' },
              { id: 'classic', en: 'Classic', ar: 'كلاسيكي', preview: 'classic' },
              { id: 'executive', en: 'Executive', ar: 'تنفيذي', preview: 'executive' },
            ] as const).map((item) => (
              <div key={item.id}>
                <RadioGroupItem value={item.id} id={`template-${item.id}`} className="peer sr-only" />
                <Label
                  htmlFor={`template-${item.id}`}
                  className="flex flex-col items-center rounded-md border-2 border-muted bg-popover p-3 cursor-pointer hover:bg-accent peer-data-[state=checked]:border-primary peer-focus-visible:ring-2 peer-focus-visible:ring-ring"
                >
                  <div className="w-full h-16 rounded mb-2 border bg-background overflow-hidden p-2">
                    {item.preview === 'flex' && (
                      <div className="flex h-full gap-1"><div className="w-2/3 space-y-1"><div className="h-3 bg-primary/30 rounded"/><div className="h-1 bg-muted rounded"/><div className="h-1 bg-muted rounded"/></div><div className="w-1/3 bg-primary/10 rounded"/></div>
                    )}
                    {item.preview === 'center' && (
                      <div className="space-y-1.5 pt-1"><div className="h-2 w-1/2 mx-auto bg-primary/30 rounded"/><div className="h-1 w-1/3 mx-auto bg-muted rounded"/><div className="h-px bg-primary/30 mt-2"/><div className="h-1 bg-muted rounded"/></div>
                    )}
                    {item.preview === 'classic' && (
                      <div className="h-full border-s-4 border-primary ps-2 space-y-1"><div className="h-2 w-2/3 bg-primary/30 rounded"/><div className="h-1 w-1/3 bg-muted rounded"/><div className="h-px bg-muted mt-2"/><div className="h-1 bg-muted rounded"/></div>
                    )}
                    {item.preview === 'executive' && (
                      <div className="flex h-full gap-1"><div className="w-1/3 bg-slate-700 rounded"/><div className="flex-1 space-y-1"><div className="h-3 bg-primary/30 rounded"/><div className="h-1 bg-muted rounded"/><div className="h-1 bg-muted rounded"/></div></div>
                    )}
                  </div>
                  <span className="text-sm">{isEn ? item.en : item.ar}</span>
                </Label>
              </div>
            ))}
          </RadioGroup>
        </CardContent>
      </Card>

      {/* Colors */}

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Palette className="h-4 w-4" />
            {isEn ? 'Colors' : 'الألوان'}
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">

          <div className="space-y-2">
            <Label>
              {isEn ? 'Primary Color' : 'اللون الأساسي'}
            </Label>

            <div className="flex flex-wrap gap-2">
              {PRESET_COLORS.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  title={isEn ? color.nameEn : color.nameAr}
                  onClick={() =>
                    updateThemeSetting(
                      'primaryColor',
                      color.value
                    )
                  }
                  className={`w-8 h-8 rounded-full border-2 ${
                    themeSettings.primaryColor === color.value
                      ? 'border-black scale-110'
                      : 'border-transparent'
                  }`}
                  style={{
                    backgroundColor: color.value,
                  }}
                />
              ))}

              <Input
                type="color"
                name="primaryColor"
                value={themeSettings.primaryColor}
                onChange={(e) =>
                  updateThemeSetting(
                    'primaryColor',
                    e.target.value
                  )
                }
                className="w-8 h-8 p-0"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>
              {isEn
                ? 'Accent Color'
                : 'لون التمييز'}
            </Label>

            <div className="flex gap-2">
              <Input
                type="color"
                name="accentColor"
                value={themeSettings.accentColor}
                onChange={(e) =>
                  updateThemeSetting(
                    'accentColor',
                    e.target.value
                  )
                }
                className="w-10"
              />

              <Input
                name="accentColorHex"
                value={themeSettings.accentColor}
                onChange={(e) =>
                  updateThemeSetting(
                    'accentColor',
                    e.target.value
                  )
                }
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>
              {isEn
                ? 'Background Color'
                : 'لون الخلفية'}
            </Label>

            <div className="flex gap-2">
<Input
  type="text"
  name="backgroundColorHex"
  value={themeSettings.backgroundColor}
  onChange={(e) => {
    let value = e.target.value.trim()

    if (!value.startsWith('#')) {
      value = `#${value.replace('#', '')}`
    }

    updateThemeSetting('backgroundColor', value)
  }}
  className="flex-1 font-mono text-sm"
  dir="ltr"
/>

              <Input
                name="backgroundColor"
                value={themeSettings.backgroundColor}
                onChange={(e) =>
                  updateThemeSetting(
                    'backgroundColor',
                    e.target.value
                  )
                }
              />
            </div>
          </div>

        </CardContent>
      </Card>

      {/* Fonts */}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">

            <Type className="h-4 w-4"/>

            {isEn ? 'Typography' : 'الخط'}

          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">

          <div>
            <Label>
              {isEn ? 'Font Family' : 'نوع الخط'}
            </Label>

            <Select
              value={themeSettings.fontFamily}
              onValueChange={(value) =>
                updateThemeSetting(
                  'fontFamily',
                  value
                )
              }
            >
              <SelectTrigger>
                <SelectValue/>
              </SelectTrigger>

              <SelectContent>
                {ARABIC_FONTS.map((font)=>(
                  <SelectItem
                    key={font.value}
                    value={font.value}
                  >
                    {font.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

          </div>

        </CardContent>
      </Card>

      {/* Photo */}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ImageIcon className="h-4 w-4"/>

            {isEn ? 'Photo' : 'الصورة'}
          </CardTitle>
        </CardHeader>

        <CardContent>

          <div className="flex items-center justify-between">

            <Label>
              {isEn
                ? 'Show Photo'
                : 'إظهار الصورة'}
            </Label>

            <Switch
              checked={themeSettings.showPhoto}
              onCheckedChange={(checked)=>
                updateThemeSetting(
                  'showPhoto',
                  checked
                )
              }
            />

          </div>

        </CardContent>
      </Card>

    </div>
  )
}
