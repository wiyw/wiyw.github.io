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
        className="rounded-full border border-hairline-strong px-5 py-2.5 text-[13px] text-body transition-colors hover:border-blue/50 hover:text-ink"
      >
        discord @{profile.discord} ↗
      </a>
      <button
        type="button"
        onClick={copy}
        className="font-mono text-[10.5px] text-dim transition-colors hover:text-blue"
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
      index="04"
      title="Contact"
      aside="Firmware rabbit holes, tooling ideas, or a good diff: I'm in."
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
              className="rounded-full bg-ink px-5 py-2.5 text-[13px] font-medium text-canvas transition-colors hover:bg-white"
            >
              github.com/wiyw ↗
            </a>
            <DiscordCopy />
          </div>
        </div>

        <div className="border-t border-hairline pt-5 font-mono text-[11px] lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
          <div className="grid grid-cols-[5rem_1fr] gap-y-2">
            <span className="text-dim">github</span>
            <a href={profile.github} target="_blank" rel="noreferrer" className="text-mute hover:text-blue">
              wiyw ↗
            </a>
            <span className="text-dim">discord</span>
            <a href={profile.discordUrl} target="_blank" rel="noreferrer" className="text-mute hover:text-blue">
              @{profile.discord} ↗
            </a>
            <span className="text-dim">featured</span>
            <a
              href="https://github.com/wiyw/jb-research"
              target="_blank"
              rel="noreferrer"
              className="text-mute hover:text-blue"
            >
              jb-research ↗
            </a>
            <span className="text-dim">location</span>
            <span className="text-mute">California, US</span>
          </div>
          <p className="mt-5 leading-relaxed text-dim">
            No contact form, no tracking pixels. Just links and, if you must, the API.
          </p>
        </div>
      </div>
    </Section>
  )
}
