'use client'

import { useState } from 'react'
import { useCVStore } from '@/lib/stores/cv-store'
import { useSearchParams } from 'next/navigation'
import { toast } from 'sonner'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Loader2, Sparkles } from 'lucide-react'

export function PersonalInfoForm() {
  const { data, updatePersonalInfo, applyGeneratedData } = useCVStore()
  const { personalInfo } = data
  const [biography, setBiography] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [isAiDialogOpen, setIsAiDialogOpen] = useState(false)

  const searchParams = useSearchParams()

  const lang =
    searchParams.get('lang') === 'en'
      ? 'en'
      : 'ar'

  const isEn = lang === 'en'

  return (
    <div className="space-y-4">

      <h3 className="text-lg font-semibold">
        {isEn
          ? 'Personal Information'
          : 'المعلومات الشخصية'}
      </h3>

      <Dialog open={isAiDialogOpen} onOpenChange={setIsAiDialogOpen}>
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 space-y-3">
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-primary/10 p-2 text-primary"><Sparkles className="h-5 w-5" /></div>
            <div className="flex-1">
              <p className="font-semibold">{isEn ? 'Fill your CV with AI' : 'املأ سيرتك الذاتية بالذكاء الاصطناعي'}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {isEn ? 'Describe your background once. AI drafts the CV fields for you to review and edit.' : 'اكتب نبذة عنك مرة واحدة، وسيجهز الذكاء الاصطناعي مسودة للحقول لتراجعها وتعدلها.'}
              </p>
            </div>
          </div>
          <DialogTrigger asChild>
            <Button type="button" className="w-full gap-2">
              <Sparkles className="h-4 w-4" />
              {isEn ? 'Generate CV draft' : 'إنشاء مسودة للسيرة الذاتية'}
            </Button>
          </DialogTrigger>
        </div>
        <DialogContent dir={isEn ? 'ltr' : 'rtl'}>
          <DialogHeader>
            <DialogTitle>{isEn ? 'Describe yourself' : 'اكتب نبذة عنك'}</DialogTitle>
            <DialogDescription>
              {isEn
                ? 'Include your real work history, education, skills, and projects. Your biography is sent to the configured AI provider to draft the fields; missing facts will not be invented.'
                : 'اذكر خبراتك وتعليمك ومهاراتك ومشاريعك الحقيقية. تُرسل النبذة إلى مزود الذكاء الاصطناعي لإعداد الحقول، ولن تُختلق معلومات غير مذكورة.'}
            </DialogDescription>
          </DialogHeader>
          <Textarea
            value={biography}
            onChange={(event) => setBiography(event.target.value)}
            rows={7}
            maxLength={8000}
            placeholder={isEn
              ? 'Example: I am a web developer with three years of experience...'
              : 'مثال: أنا مطور ويب لدي خبرة ثلاث سنوات في...'}
          />
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-muted-foreground">{biography.length}/8000</span>
            <Button
              type="button"
              disabled={isGenerating || biography.trim().length < 30}
              onClick={async () => {
                setIsGenerating(true)
                try {
                  const response = await fetch('/api/ai/cv-autofill', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ biography, language: lang }),
                  })
                  const result = await response.json()
                  if (!response.ok) throw new Error(result.error || 'AI generation failed')
                  applyGeneratedData(result.data)
                  toast.success(isEn ? 'CV draft created' : 'تم إنشاء مسودة السيرة الذاتية', {
                    description: isEn ? 'Review and edit every generated field before saving.' : 'راجع الحقول الناتجة وعدّلها قبل اعتمادها.',
                  })
                  setBiography('')
                  setIsAiDialogOpen(false)
                } catch (error) {
                  toast.error(isEn ? 'Could not generate the CV' : 'تعذّر إنشاء السيرة الذاتية', {
                    description: error instanceof Error ? error.message : (isEn ? 'Please try again.' : 'يرجى المحاولة مرة أخرى.'),
                  })
                } finally {
                  setIsGenerating(false)
                }
              }}
            >
              {isGenerating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              {isGenerating
                ? (isEn ? 'Generating…' : 'جارٍ الإنشاء…')
                : (isEn ? 'Generate and fill fields' : 'إنشاء وملء الحقول')}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        <div className="space-y-2">
          <Label htmlFor="fullName">
            {isEn
              ? 'Full Name *'
              : 'الاسم الكامل *'}
          </Label>

          <Input
            id="fullName"
            value={personalInfo.fullName}
            onChange={(e) =>
              updatePersonalInfo(
                'fullName',
                e.target.value
              )
            }
            placeholder={
              isEn
                ? 'John Smith'
                : 'أحمد محمد'
            }
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="jobTitle">
            {isEn
              ? 'Job Title *'
              : 'المسمى الوظيفي *'}
          </Label>

          <Input
            id="jobTitle"
            value={personalInfo.jobTitle}
            onChange={(e) =>
              updatePersonalInfo(
                'jobTitle',
                e.target.value
              )
            }
            placeholder={
              isEn
                ? 'Software Engineer'
                : 'مهندس برمجيات'
            }
          />
        </div>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        <div className="space-y-2">
          <Label htmlFor="email">
            {isEn
              ? 'Email *'
              : 'البريد الإلكتروني *'}
          </Label>

          <Input
            id="email"
            type="email"
            value={personalInfo.email}
            onChange={(e) =>
              updatePersonalInfo(
                'email',
                e.target.value
              )
            }
            placeholder="email@example.com"
            dir="ltr"
            className="text-left"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">
            {isEn
              ? 'Phone Number *'
              : 'رقم الهاتف *'}
          </Label>

          <Input
            id="phone"
            type="tel"
            value={personalInfo.phone}
            onChange={(e) =>
              updatePersonalInfo(
                'phone',
                e.target.value
              )
            }
            placeholder="+1 555 000 000"
            dir="ltr"
            className="text-left"
          />
        </div>

      </div>

      <div className="space-y-2">
        <Label htmlFor="location">
          {isEn
            ? 'Location'
            : 'الموقع'}
        </Label>

        <Input
          id="location"
          value={personalInfo.location}
          onChange={(e) =>
            updatePersonalInfo(
              'location',
              e.target.value
            )
          }
          placeholder={
            isEn
              ? 'New York, USA'
              : 'الجمهورية العربية السورية'
          }
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        <div className="space-y-2">
          <Label htmlFor="linkedin">
            LinkedIn
          </Label>

          <Input
            id="linkedin"
            value={personalInfo.linkedin || ''}
            onChange={(e) =>
              updatePersonalInfo(
                'linkedin',
                e.target.value
              )
            }
            placeholder="linkedin.com/in/username"
            dir="ltr"
            className="text-left"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="website">
            {isEn
              ? 'Website'
              : 'الموقع الإلكتروني'}
          </Label>

          <Input
            id="website"
            value={personalInfo.website || ''}
            onChange={(e) =>
              updatePersonalInfo(
                'website',
                e.target.value
              )
            }
            placeholder="www.example.com"
            dir="ltr"
            className="text-left"
          />
        </div>

      </div>

      <div className="space-y-2">
        <Label htmlFor="summary">
          {isEn
            ? 'Summary'
            : 'نبذة مختصرة'}
        </Label>

        <Textarea
          id="summary"
          value={personalInfo.summary || ''}
          onChange={(e) =>
            updatePersonalInfo(
              'summary',
              e.target.value
            )
          }
          placeholder={
            isEn
              ? 'Write a short summary about yourself and your experience...'
              : 'اكتب نبذة مختصرة عن نفسك وخبراتك...'
          }
          rows={4}
        />
      </div>

    </div>
  )
}
