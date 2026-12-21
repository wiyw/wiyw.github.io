import { useState } from 'react'
import { profile } from '../data/profile'
import { Section } from './ui'

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(area)
    return ok
  }
}

function DiscordCopy() {
  const [copied, setCopied] = useState(false)

  async function copy() {
    const ok = await copyText(profile.discord)
    setCopied(ok)
    if (ok) window.setTimeout(() => setCopied(false), 1500)
  }

  return (
    <span className="inline-flex items-center gap-2">
      <a
        href={profile.discordUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-flex min-h-11 items-center rounded-[10px] border border-hairline-strong px-5 text-[15px] text-body transition-colors hover:border-blue/50 hover:text-ink active:translate-y-px"
      >
        discord @{profile.discord} ↗
      </a>
      <button
        type="button"
        onClick={copy}
        className="inline-flex items-center font-mono text-[13px] text-mute transition-colors hover:text-ink max-sm:min-h-11"
        aria-label="Copy Discord handle"
      >
        [{copied ? 'copied' : 'copy'}]
      </button>
    </span>
  )
}

export default function Contact() {
  return (
    <Section
      id="contact"
      index="05"
      title="Contact"
      aside="Firmware rabbit holes, tooling ideas, or a good diff: I'm in"
    >
      <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        <div>
          <p className="max-w-lg text-lg leading-relaxed text-body md:text-xl">
            Working on something in the firmware, security, or developer-tooling space? Open an issue on any repo or
            find me here.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center rounded-[2px] bg-ink px-5 text-[15px] font-medium text-canvas shadow-[3px_3px_0_0_var(--color-hairline-strong)] transition-[transform,box-shadow,background-color] hover:-translate-y-px hover:bg-white hover:shadow-[4px_4px_0_0_var(--color-hairline-strong)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
            >
              github.com/wiyw ↗
            </a>
            <DiscordCopy />
          </div>
        </div>

        <div className="border-t border-hairline pt-5 font-mono text-[14px] lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
          <div className="grid grid-cols-[5rem_1fr] gap-y-2">
            <span className="text-mute">github</span>
            <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center text-body underline-offset-4 hover:text-ink hover:underline max-sm:min-h-11">
              wiyw ↗
            </a>
            <span className="text-mute">discord</span>
            <a href={profile.discordUrl} target="_blank" rel="noreferrer" className="inline-flex items-center text-body underline-offset-4 hover:text-ink hover:underline max-sm:min-h-11">
              @{profile.discord} ↗
            </a>
            <span className="text-mute">featured</span>
            <a
              href="https://github.com/wiyw/jb-research"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center text-body underline-offset-4 hover:text-ink hover:underline max-sm:min-h-11"
            >
              jb-research ↗
            </a>
            <span className="text-mute">location</span>
            <span className="text-body">California, US</span>
          </div>
          <p className="mt-5 leading-relaxed text-mute">
            No contact form, no tracking pixels. Just links and, if you must, the API.
          </p>
        </div>
      </div>
    </Section>
  )
}
