import { CircleCheck, ExternalLink } from 'lucide-react'
import { useEffect, useState } from 'react'
import { contentApi } from '../api/admin'
import { ApiError, getErrorMessage } from '../api/client'
import {
  ImagePreview,
  ListEditor,
  StringListEditor,
  TextField,
  type FieldErrors,
} from '../components/content/ContentFields'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import { ErrorBlock, LoadingBlock } from '../components/ui/LoadState'
import PageHeader from '../components/ui/PageHeader'
import { useApi } from '../hooks/useApi'
import { valueIcons, type SiteContent, type SiteContentKey, type ValueIcon } from '../types'
import { cn } from '../utils/cn'

// /content — edit the website's text: site name and contact details, the
// homepage hero, and the About page. Each tab saves on its own.

const WEBSITE_URL = import.meta.env.VITE_WEBSITE_URL ?? 'http://localhost:5173'

const tabs: { key: SiteContentKey; label: string; description: string; previewPath: string }[] = [
  { key: 'general', label: 'General & contact', description: 'Site name, tagline, footer text and contact details.', previewPath: '/' },
  { key: 'home', label: 'Homepage', description: 'The big photo section at the top of the homepage.', previewPath: '/' },
  { key: 'about', label: 'About page', description: 'Story, numbers, values, timeline and team.', previewPath: '/about' },
]

export default function SiteContentPage() {
  const { data, error, isLoading, reload } = useApi(contentApi.get)
  const [active, setActive] = useState<SiteContentKey>('general')
  const tab = tabs.find((t) => t.key === active)!

  return (
    <>
      <title>Site content | Your Trip Admin</title>
      <PageHeader
        title="Site content"
        description="Change the text and photos on the website. Changes go live as soon as you save."
        actions={
          <a
            href={`${WEBSITE_URL}${tab.previewPath}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium hover:bg-slate-100"
          >
            <ExternalLink className="size-4" aria-hidden="true" />
            View on website
          </a>
        }
      />

      <div role="tablist" aria-label="Content sections" className="mb-5 flex flex-wrap gap-1 rounded-full bg-white p-1 shadow-soft ring-1 ring-slate-200 sm:w-fit">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={active === t.key}
            onClick={() => setActive(t.key)}
            className={cn(
              'rounded-full px-4 py-2 text-sm font-medium transition-colors',
              active === t.key ? 'bg-brand-600 text-white' : 'text-muted hover:text-ink',
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {!data ? (
        <Card>{isLoading ? <LoadingBlock /> : <ErrorBlock message={error ?? ''} onRetry={reload} />}</Card>
      ) : (
        // key: each tab gets a fresh form; unsaved edits on another tab are not kept.
        <SectionForm key={active} sectionKey={active} description={tab.description} initial={data[active]} />
      )}
    </>
  )
}

interface SectionFormProps<K extends SiteContentKey> {
  sectionKey: K
  description: string
  initial: SiteContent[K]
}

function SectionForm<K extends SiteContentKey>({ sectionKey, description, initial }: SectionFormProps<K>) {
  const [saved, setSaved] = useState(initial)
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [justSaved, setJustSaved] = useState(false)

  const isDirty = JSON.stringify(form) !== JSON.stringify(saved)

  // Warn before leaving the page with unsaved changes.
  useEffect(() => {
    if (!isDirty) return
    const warn = (event: BeforeUnloadEvent) => event.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [isDirty])

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSaving(true)
    setErrors({})
    setFormError(null)
    setJustSaved(false)
    try {
      const result = await contentApi.save(sectionKey, form)
      setSaved(result)
      setForm(result)
      setJustSaved(true)
    } catch (err) {
      setFormError(getErrorMessage(err))
      if (err instanceof ApiError) setErrors(err.fieldErrors)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } finally {
      setIsSaving(false)
    }
  }

  const change = (next: SiteContent[K]) => {
    setForm(next)
    setJustSaved(false)
  }

  return (
    <form onSubmit={handleSave} noValidate className="space-y-6">
      <p className="text-sm text-muted">{description}</p>
      {formError && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {formError}
        </p>
      )}

      {sectionKey === 'general' && (
        <GeneralFields value={form as SiteContent['general']} onChange={(v) => change(v as SiteContent[K])} errors={errors} />
      )}
      {sectionKey === 'home' && (
        <HomeFields value={form as SiteContent['home']} onChange={(v) => change(v as SiteContent[K])} errors={errors} />
      )}
      {sectionKey === 'about' && (
        <AboutFields value={form as SiteContent['about']} onChange={(v) => change(v as SiteContent[K])} errors={errors} />
      )}

      <div className="sticky bottom-0 -mx-4 flex items-center justify-end gap-3 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        {justSaved && !isDirty && (
          <p role="status" className="mr-auto inline-flex items-center gap-1.5 text-sm font-medium text-brand-700">
            <CircleCheck className="size-4" aria-hidden="true" />
            Saved. The website shows the new content on its next page load.
          </p>
        )}
        {isDirty && <p className="mr-auto text-sm text-muted">You have unsaved changes.</p>}
        <Button variant="ghost" disabled={!isDirty || isSaving} onClick={() => { setForm(saved); setErrors({}); setFormError(null) }}>
          Discard changes
        </Button>
        <Button type="submit" disabled={!isDirty || isSaving}>
          {isSaving ? 'Saving…' : 'Save changes'}
        </Button>
      </div>
    </form>
  )
}

// ---------- General & contact ----------

function GeneralFields({ value, onChange, errors }: { value: SiteContent['general']; onChange: (v: SiteContent['general']) => void; errors: FieldErrors }) {
  const set = (change: Partial<SiteContent['general']>) => onChange({ ...value, ...change })
  const setContact = (change: Partial<SiteContent['general']['contact']>) => set({ contact: { ...value.contact, ...change } })

  return (
    <>
      <Card title="Brand">
        <div className="grid gap-4 p-5 sm:grid-cols-2">
          <TextField label="Site name" value={value.siteName} onChange={(siteName) => set({ siteName })} error={errors.siteName} hint="Shown in the logo, footer and browser tab" />
          <TextField label="Tagline" value={value.tagline} onChange={(tagline) => set({ tagline })} error={errors.tagline} hint="Shown under the logo in the footer" />
          <TextField label="Footer text" value={value.footerText} onChange={(footerText) => set({ footerText })} error={errors.footerText} multiline className="sm:col-span-2" />
        </div>
      </Card>
      <Card title="Contact details" description="Shown in the website footer.">
        <div className="grid gap-4 p-5 sm:grid-cols-2">
          <TextField label="Address" value={value.contact.address} onChange={(address) => setContact({ address })} error={errors['contact.address']} className="sm:col-span-2" />
          <TextField label="Phone" type="tel" value={value.contact.phone} onChange={(phone) => setContact({ phone })} error={errors['contact.phone']} />
          <TextField label="Email" type="email" value={value.contact.email} onChange={(email) => setContact({ email })} error={errors['contact.email']} />
        </div>
      </Card>
    </>
  )
}

// ---------- Homepage hero ----------

function HomeFields({ value, onChange, errors }: { value: SiteContent['home']; onChange: (v: SiteContent['home']) => void; errors: FieldErrors }) {
  const set = (change: Partial<SiteContent['home']>) => onChange({ ...value, ...change })

  return (
    <>
      <Card title="Hero text">
        <div className="grid gap-4 p-5 sm:grid-cols-2">
          <TextField label="Badge" value={value.heroBadge} onChange={(heroBadge) => set({ heroBadge })} error={errors.heroBadge} hint="The small pill above the headline" />
          <TextField label="Highlighted words" value={value.heroHighlight} onChange={(heroHighlight) => set({ heroHighlight })} error={errors.heroHighlight} hint="Part of the headline shown in green italics (optional)" />
          <TextField label="Headline" value={value.heroTitle} onChange={(heroTitle) => set({ heroTitle })} error={errors.heroTitle} className="sm:col-span-2" />
          <TextField label="Description" value={value.heroSubtitle} onChange={(heroSubtitle) => set({ heroSubtitle })} error={errors.heroSubtitle} multiline className="sm:col-span-2" />
        </div>
      </Card>
      <Card title="Background photo">
        <div className="grid gap-4 p-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <TextField label="Photo URL" type="url" value={value.heroImageUrl} onChange={(heroImageUrl) => set({ heroImageUrl })} error={errors.heroImageUrl} hint="A wide landscape photo, https://…" />
            <ImagePreview url={value.heroImageUrl} />
          </div>
          <TextField label="Photo description" value={value.heroImageAlt} onChange={(heroImageAlt) => set({ heroImageAlt })} error={errors.heroImageAlt} hint="Read aloud by screen readers" className="sm:col-span-2" />
        </div>
      </Card>
      <Card title="Numbers under the buttons">
        <div className="p-5">
          <ListEditor
            title="Stats"
            items={value.stats}
            onChange={(stats) => set({ stats })}
            newItem={() => ({ value: '', label: '' })}
            max={4}
            addLabel="Add stat"
            error={errors.stats}
            renderItem={(stat, update, i) => (
              <div className="grid gap-3 sm:grid-cols-[8rem_1fr]">
                <TextField label="Number" value={stat.value} onChange={(v) => update({ value: v })} error={errors[`stats.${i}.value`]} />
                <TextField label="Label" value={stat.label} onChange={(label) => update({ label })} error={errors[`stats.${i}.label`]} />
              </div>
            )}
          />
        </div>
      </Card>
    </>
  )
}

// ---------- About page ----------

const iconLabels: Record<ValueIcon, string> = {
  compass: 'Compass',
  rupee: 'Rupee',
  shield: 'Shield',
  leaf: 'Leaf',
  heart: 'Heart',
  star: 'Star',
  users: 'People',
  map: 'Map',
}

function AboutFields({ value, onChange, errors }: { value: SiteContent['about']; onChange: (v: SiteContent['about']) => void; errors: FieldErrors }) {
  const set = (change: Partial<SiteContent['about']>) => onChange({ ...value, ...change })

  return (
    <>
      <Card title="Page header">
        <div className="grid gap-4 p-5">
          <TextField label="Title" value={value.headerTitle} onChange={(headerTitle) => set({ headerTitle })} error={errors.headerTitle} />
          <TextField label="Subtitle" value={value.headerSubtitle} onChange={(headerSubtitle) => set({ headerSubtitle })} error={errors.headerSubtitle} multiline rows={2} />
          <div>
            <TextField label="Header photo URL" type="url" value={value.headerImageUrl} onChange={(headerImageUrl) => set({ headerImageUrl })} error={errors.headerImageUrl} />
            <ImagePreview url={value.headerImageUrl} />
          </div>
        </div>
      </Card>

      <Card title="Our story">
        <div className="grid gap-4 p-5 sm:grid-cols-2">
          <TextField label="Heading" value={value.storyTitle} onChange={(storyTitle) => set({ storyTitle })} error={errors.storyTitle} className="sm:col-span-2" />
          <TextField label="Photo badge number" value={value.badgeValue} onChange={(badgeValue) => set({ badgeValue })} error={errors.badgeValue} hint='e.g. "10 yrs"' />
          <TextField label="Photo badge text" value={value.badgeLabel} onChange={(badgeLabel) => set({ badgeLabel })} error={errors.badgeLabel} />
          <div className="sm:col-span-2">
            <StringListEditor title="Paragraphs" items={value.storyParagraphs} onChange={(storyParagraphs) => set({ storyParagraphs })} max={6} addLabel="Add paragraph" itemLabel="Paragraph" multiline errors={errors} errorPrefix="storyParagraphs" />
          </div>
          <div className="sm:col-span-2">
            <StringListEditor title="Tick-list points" items={value.storyPoints} onChange={(storyPoints) => set({ storyPoints })} max={6} addLabel="Add point" itemLabel="Point" errors={errors} errorPrefix="storyPoints" />
          </div>
        </div>
      </Card>

      <Card title="Numbers band">
        <div className="p-5">
          <ListEditor
            title="Stats"
            items={value.stats}
            onChange={(stats) => set({ stats })}
            newItem={() => ({ value: '', label: '' })}
            max={4}
            addLabel="Add stat"
            error={errors.stats}
            renderItem={(stat, update, i) => (
              <div className="grid gap-3 sm:grid-cols-[8rem_1fr]">
                <TextField label="Number" value={stat.value} onChange={(v) => update({ value: v })} error={errors[`stats.${i}.value`]} />
                <TextField label="Label" value={stat.label} onChange={(label) => update({ label })} error={errors[`stats.${i}.label`]} />
              </div>
            )}
          />
        </div>
      </Card>

      <Card title="What we stand for">
        <div className="p-5">
          <ListEditor
            title="Values"
            items={value.values}
            onChange={(values) => set({ values })}
            newItem={() => ({ icon: 'compass' as ValueIcon, title: '', description: '' })}
            max={8}
            addLabel="Add value"
            error={errors.values}
            renderItem={(item, update, i) => (
              <div className="grid gap-3 sm:grid-cols-[10rem_1fr]">
                <div>
                  <label className="field-label mb-1.5" htmlFor={`value-icon-${i}`}>Icon</label>
                  <select id={`value-icon-${i}`} value={item.icon} onChange={(e) => update({ icon: e.target.value as ValueIcon })} className="field-input">
                    {valueIcons.map((icon) => (
                      <option key={icon} value={icon}>{iconLabels[icon]}</option>
                    ))}
                  </select>
                </div>
                <TextField label="Title" value={item.title} onChange={(title) => update({ title })} error={errors[`values.${i}.title`]} />
                <TextField label="Description" value={item.description} onChange={(description) => update({ description })} error={errors[`values.${i}.description`]} multiline rows={2} className="sm:col-span-2" />
              </div>
            )}
          />
        </div>
      </Card>

      <Card title="Our journey">
        <div className="p-5">
          <ListEditor
            title="Timeline"
            items={value.milestones}
            onChange={(milestones) => set({ milestones })}
            newItem={() => ({ year: '', title: '', description: '' })}
            max={20}
            addLabel="Add milestone"
            error={errors.milestones}
            renderItem={(item, update, i) => (
              <div className="grid gap-3 sm:grid-cols-[7rem_1fr]">
                <TextField label="Year" value={item.year} onChange={(year) => update({ year })} error={errors[`milestones.${i}.year`]} />
                <TextField label="Title" value={item.title} onChange={(title) => update({ title })} error={errors[`milestones.${i}.title`]} />
                <TextField label="Description" value={item.description} onChange={(description) => update({ description })} error={errors[`milestones.${i}.description`]} className="sm:col-span-2" />
              </div>
            )}
          />
        </div>
      </Card>

      <Card title="Team">
        <div className="p-5">
          <ListEditor
            title="Team members"
            items={value.team}
            onChange={(team) => set({ team })}
            newItem={() => ({ name: '', role: '', bio: '' })}
            max={20}
            addLabel="Add team member"
            error={errors.team}
            renderItem={(item, update, i) => (
              <div className="grid gap-3 sm:grid-cols-2">
                <TextField label="Name" value={item.name} onChange={(name) => update({ name })} error={errors[`team.${i}.name`]} />
                <TextField label="Role" value={item.role} onChange={(role) => update({ role })} error={errors[`team.${i}.role`]} />
                <TextField label="Short bio" value={item.bio} onChange={(bio) => update({ bio })} error={errors[`team.${i}.bio`]} className="sm:col-span-2" />
              </div>
            )}
          />
        </div>
      </Card>

      <Card title="Closing banner">
        <div className="grid gap-4 p-5">
          <TextField label="Title" value={value.ctaTitle} onChange={(ctaTitle) => set({ ctaTitle })} error={errors.ctaTitle} />
          <TextField label="Subtitle" value={value.ctaSubtitle} onChange={(ctaSubtitle) => set({ ctaSubtitle })} error={errors.ctaSubtitle} multiline rows={2} />
        </div>
      </Card>
    </>
  )
}
