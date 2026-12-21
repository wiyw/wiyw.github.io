import { Section } from './ui'

const groups = [
  { label: 'languages', items: ['Go', 'Python', 'Rust', 'QML', 'Nix', 'Shell'] },
  { label: 'reverse engineering', items: ['ipsw', 'Zword', 'Cutter', 'Ghidra', 'vphone'] },
  { label: 'systems', items: ['macOS', 'Arch Linux', 'NixOS', 'Hyprland', 'Quickshell'] },
  { label: 'web', items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'] },
]

export default function Stack() {
  return (
    <Section id="stack" index="03" title="Stack" aside="What the work above is made with">
      <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map((group) => (
          <div key={group.label} className="border-t border-hairline pt-4">
            <h3 className="font-pixel text-[12px] text-blue">{group.label}</h3>
            <ul className="mt-3 space-y-1">
              {group.items.map((item) => (
                <li key={item} className="text-[17px] text-body">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
