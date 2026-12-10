import type { ReactNode } from 'react'
import type { TerminalApi } from '../../types'
import Help from './Help'
import Neofetch from './Neofetch'
import Projects from './Projects'
import { BlogList, BlogPostView } from './Blog'
import Contact from './Contact'
import GithubPanel, { Repos } from './GithubPanel'
import { listDir } from '../../lib/vfs'

function Ls({ terminal }: { terminal: TerminalApi }) {
  const { dirs, files } = listDir(terminal.cwd)
  const inBlog = terminal.cwd === '~/blog'

  return (
    <div className="text-[13px]">
      <div className="flex flex-wrap gap-x-6 gap-y-1">
        {dirs.map((dir) => (
          <button
            key={dir}
            type="button"
            onClick={() => terminal.run(`cd ${dir}`)}
            className="text-blue underline-offset-4 hover:text-cyan hover:underline"
          >
            {dir}/
          </button>
        ))}
        {files.map((file) =>
          inBlog ? (
            <button
              key={file}
              type="button"
              onClick={() => terminal.run(`blog ${file.replace(/\.md$/, '')}`)}
              className="text-text underline-offset-4 hover:text-cyan hover:underline"
            >
              {file}
            </button>
          ) : (
            <span key={file} className="text-text">
              {file}
            </span>
          ),
        )}
        {dirs.length === 0 && files.length === 0 && <span className="text-dim">empty</span>}
      </div>
      <p className="mt-2 text-[11px] text-dim">
        <span className="text-muted">cd &lt;dir&gt;</span> moves around · <span className="text-muted">ls projects</span>{' '}
        opens the project index.
      </p>
    </div>
  )
}

export function renderCommand(raw: string, terminal: TerminalApi): ReactNode {
  const [command = '', ...args] = raw.split(/\s+/)

  switch (command) {
    case 'clear':
      terminal.clear()
      return null
    case 'help':
      return <Help terminal={terminal} />
    case 'whoami':
    case 'neofetch':
      return <Neofetch />
    case 'projects':
      return <Projects />
    case 'jb':
      return <Projects only="jb-research" />
    case 'ls': {
      const target = args[0]
      if (target === 'projects') return <Projects />
      if (target === 'blog' || target === 'writeups') return <BlogList terminal={terminal} />
      return <Ls terminal={terminal} />
    }
    case 'blog':
      return args[0] ? (
        <BlogPostView slug={args[0]} terminal={terminal} />
      ) : (
        <BlogList terminal={terminal} />
      )
    case 'cat': {
      const target = args[0] ?? ''
      if (target === 'writeups') return <BlogList terminal={terminal} />
      if (target.startsWith('writeups/')) {
        return <BlogPostView slug={target.slice('writeups/'.length).replace(/\.md$/, '')} terminal={terminal} />
      }
      if (target.endsWith('.md')) {
        return <BlogPostView slug={target.replace(/\.md$/, '')} terminal={terminal} />
      }
      return <p className="text-[13px] text-red">cat: {target || 'writeups'}: no such file or directory</p>
    }
    case 'cd': {
      const error = terminal.changeDir(args[0])
      return error ? <p className="text-[13px] text-red">{error}</p> : null
    }
    case 'pwd':
      return <p className="text-[13px] text-text">{terminal.cwd}</p>
    case 'github':
      return <GithubPanel />
    case 'repos':
      return <Repos filter={args[0]} />
    case 'contact':
      return <Contact />
    case 'sudo':
      return <p className="text-[13px] text-yellow">nice try. this site is read-only.</p>
    case 'exit':
    case 'logout':
      return <p className="text-[13px] text-muted">there is no escape. close the tab instead.</p>
    default:
      return (
        <div>
          <p className="text-[13px] text-red">zsh: command not found: {command}</p>
          <p className="mt-1 text-[12px] text-dim">
            run{' '}
            <button type="button" onClick={() => terminal.run('help')} className="text-accent hover:underline">
              help
            </button>{' '}
            to see what exists.
          </p>
        </div>
      )
  }
}
