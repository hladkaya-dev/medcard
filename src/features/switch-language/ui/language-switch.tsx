import { Check } from 'lucide-react'
import { RadioGroup } from 'radix-ui'
import { languages, useI18n, type LanguageChoice } from '@/shared/i18n'

// Названия языков не переводятся: каждый узнаёт свой язык по его собственному имени.
const languageNames = { ru: 'Русский', pl: 'Polski', en: 'English' }

export function LanguageSwitch() {
  const { choice, setChoice, t } = useI18n()
  const options: { value: LanguageChoice; name: string }[] = [
    { value: 'auto', name: t('settings.sameAsPhone') },
    ...languages.map((value) => ({ value, name: languageNames[value] })),
  ]

  return (
    <section className="flex flex-col gap-1">
      <h2 id="language-label" className="text-[15px] text-muted-foreground">
        {t('settings.language')}
      </h2>
      <RadioGroup.Root
        aria-labelledby="language-label"
        value={choice}
        onValueChange={(value) => setChoice(value as LanguageChoice)}
        className="flex flex-col"
      >
        {options.map(({ value, name }) => (
          <RadioGroup.Item
            key={value}
            value={value}
            className="group flex min-h-17 items-center justify-between gap-4 rounded-2xl text-left text-lg outline-none focus-visible:ring-3 focus-visible:ring-ring"
          >
            {name}
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary-foreground group-data-[state=checked]:bg-primary">
              <RadioGroup.Indicator>
                <Check aria-hidden className="size-5" />
              </RadioGroup.Indicator>
            </span>
          </RadioGroup.Item>
        ))}
      </RadioGroup.Root>
    </section>
  )
}
