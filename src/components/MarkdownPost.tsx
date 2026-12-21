import { isValidElement, useRef, useState, type ReactNode } from 'react'
import Markdown, { type Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { slugify } from '../lib/slug'

function textOf(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textOf).join('')
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children)
  return ''
}

function CodeBlock({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLPreElement>(null)
  const [copied, setCopied] = useState(false)

  async function copy() {
    const text = ref.current?.innerText ?? ''
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="relative my-4">
      <pre
        ref={ref}
        className="overflow-x-auto rounded-lg border border-hairline bg-canvas-soft p-4 pr-16 font-mono text-[14px] leading-relaxed text-body"
      >
        {children}
      </pre>
      <button
        type="button"
        onClick={copy}
        className="absolute top-2 right-2 rounded border border-hairline bg-surface px-2 py-0.5 font-mono text-[11px] text-mute transition-colors hover:text-ink"
      >
        {copied ? 'copied' : 'copy'}
      </button>
    </div>
  )
}

const components: Components = {
  h1: ({ children }) => <h1 className="mt-8 mb-3 text-xl font-medium tracking-tight text-ink first:mt-0">{children}</h1>,
  h2: ({ children }) => (
    <h2
      id={slugify(textOf(children))}
      className="mt-8 mb-3 scroll-mt-20 border-b border-hairline pb-2 text-lg font-medium tracking-tight text-ink first:mt-0"
    >
      {children}
    </h2>
  ),
  h3: ({ children }) => <h3 className="mt-6 mb-2 text-[15px] font-medium text-ink">{children}</h3>,
  p: ({ children }) => <p className="my-3 text-[16px] leading-[1.75] text-body">{children}</p>,
  a: ({ children, href }) => (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-blue underline decoration-blue/30 underline-offset-4 transition-colors hover:text-ink"
    >
      {children}
    </a>
  ),
  ul: ({ children }) => (
    <ul className="my-3 list-disc space-y-1.5 pl-5 text-[16px] leading-relaxed text-body marker:text-hairline-strong">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="my-3 list-decimal space-y-1.5 pl-5 text-[16px] leading-relaxed text-body marker:text-hairline-strong">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="pl-0.5">{children}</li>,
  code: ({ className, children }) => {
    const block = /language-/.test(className ?? '')
    if (block) return <code className={className}>{children}</code>
    return (
      <code className="rounded border border-hairline bg-surface-2 px-1.5 py-0.5 font-mono text-[14px] text-ink">
        {children}
      </code>
    )
  },
  pre: ({ children }) => <CodeBlock>{children}</CodeBlock>,
  blockquote: ({ children }) => (
    <blockquote className="my-4 border-l-2 border-hairline-strong pl-4 text-[16px] text-mute">{children}</blockquote>
  ),
  hr: () => <hr className="my-8 border-hairline" />,
  table: ({ children }) => (
    <div className="my-4 overflow-x-auto rounded-lg border border-hairline">
      <table className="w-full border-collapse text-left text-[14px] tabular-nums">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className="bg-surface-2">{children}</thead>,
  th: ({ children }) => (
    <th className="border-b border-hairline px-3 py-2 font-mono text-[13px] font-medium text-mute">{children}</th>
  ),
  td: ({ children }) => (
    <td className="border-b border-hairline px-3 py-2 text-[15px] text-body last:border-0">{children}</td>
  ),
  strong: ({ children }) => <strong className="font-medium text-ink">{children}</strong>,
}

export default function MarkdownPost({ children }: { children: string }) {
  return (
    <Markdown remarkPlugins={[remarkGfm]} components={components}>
      {children}
    </Markdown>
  )
}
