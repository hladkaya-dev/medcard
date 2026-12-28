// The repository is in English. Cyrillic is allowed only in the Russian messages.
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'

const allowed = new Set(['src/shared/i18n/messages/ru.ts'])

// Images and other binary files contain zero bytes and may look like Cyrillic when decoded.
function readText(file) {
  const content = readFileSync(file)
  return content.includes(0) ? '' : content.toString('utf8')
}

// Tracked and new files, without the ignored ones.
const files = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], {
  encoding: 'utf8',
})
  .split('\0')
  .filter((file) => file && existsSync(file) && !allowed.has(file))

const found = files.flatMap((file) => [
  ...(/\p{Script=Cyrillic}/u.test(file) ? [file] : []),
  ...readText(file)
    .split('\n')
    .flatMap((line, index) =>
      /\p{Script=Cyrillic}/u.test(line) ? [`${file}:${index + 1}  ${line.trim()}`] : [],
    ),
])

if (found.length) {
  console.error(`Cyrillic found outside the Russian messages:\n${found.join('\n')}`)
  process.exit(1)
}
