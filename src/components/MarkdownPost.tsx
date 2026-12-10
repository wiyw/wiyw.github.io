import Markdown, { type Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'

const components: Components = {
  h1: ({ children }) => (
    <h1 className="mt-5 mb-2 flex items-baseline gap-2 text-[16px] font-bold text-text">
      <span className="text-accent">#</span>
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="mt-5 mb-2 flex items-baseline gap-2 text-[14px] font-bold text-text">
      <span className="text-blue">##</span>
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-4 mb-1.5 flex items-baseline gap-2 text-[13px] font-bold text-text">
      <span className="text-cyan">###</span>
      {children}
    </h3>
  ),
  p: ({ children }) => <p className="my-2.5 text-[13px] leading-relaxed text-text">{children}</p>,
  a: ({ children, href }) => (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-blue underline decoration-blue/40 underline-offset-4 hover:text-cyan"
    >
      {children}
    </a>
  ),
  ul: ({ children }) => <ul className="my-2.5 list-disc space-y-1 pl-5 text-[13px] text-text marker:text-dim">{children}</ul>,
  ol: ({ children }) => <ol className="my-2.5 list-decimal space-y-1 pl-5 text-[13px] text-text marker:text-dim">{children}</ol>,
  li: ({ children }) => <li className="pl-0.5">{children}</li>,
  code: ({ className, children }) => {
    const block = /language-/.test(className ?? '')
    if (block) return <code className={className}>{children}</code>
    return <code className="bg-surface-2 px-1 py-0.5 text-[12px] text-cyan">{children}</code>
  },
  pre: ({ children }) => (
    <pre className="my-3 overflow-x-auto border border-border bg-bg-alt p-3 text-[12px] leading-relaxed text-text">
      {children}
    </pre>
  ),
  blockquote: ({ children }) => (
    <blockquote className="my-3 border-l-2 border-accent pl-3 text-[13px] text-muted">{children}</blockquote>
  ),
  hr: () => <hr className="my-5 border-border" />,
  table: ({ children }) => (
    <div className="my-3 overflow-x-auto">
      <table className="w-full border-collapse text-left text-[12px] tabular-nums">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th className="border-b border-border-strong px-2 py-1 font-bold uppercase tracking-[0.06em] text-muted">
      {children}
    </th>
  ),
  td: ({ children }) => <td className="border-b border-border px-2 py-1 text-text">{children}</td>,
  strong: ({ children }) => <strong className="font-bold text-text">{children}</strong>,
}

export default function MarkdownPost({ children }: { children: string }) {
  return (
    <div className="max-w-2xl">
      <Markdown remarkPlugins={[remarkGfm]} components={components}>
        {children}
      </Markdown>
    </div>
  )
}
