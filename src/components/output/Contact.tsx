import { useState } from 'react'
import { profile } from '../../data/profile'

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

function CopyValue({ value }: { value: string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    const ok = await copyText(value)
    setCopied(ok)
    if (ok) window.setTimeout(() => setCopied(false), 1500)
  }

  return (
    <span className="flex items-baseline gap-2">
      <a
        href={profile.discordUrl}
        target="_blank"
        rel="noreferrer"
        className="text-blue underline-offset-4 hover:text-cyan hover:underline"
      >
        @{value} ↗
      </a>
      <button
        type="button"
        onClick={copy}
        className="text-[11px] text-muted underline-offset-4 hover:text-accent hover:underline"
      >
        [{copied ? 'copied' : 'copy'}]
      </button>
    </span>
  )
}

export default function Contact() {
  return (
    <div className="max-w-md text-[13px]">
      <div className="grid grid-cols-[5rem_1fr] items-baseline gap-y-2 border-y border-border py-2">
        <span className="text-muted">github</span>
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="text-blue underline-offset-4 hover:text-cyan hover:underline"
        >
          github.com/wiyw ↗
        </a>
        <span className="text-muted">discord</span>
        <CopyValue value={profile.discord} />
      </div>
      <p className="mt-2 text-[11px] text-dim">
        the handle opens the discord profile. [copy] puts the username on the clipboard.
      </p>
    </div>
  )
}
