export const profile = {
  name: 'Greyson',
  handle: 'wiyw',
  host: 'greyson@mac',
  tagline: 'reverse engineering, with some linux ricing mixed in',
  github: 'https://github.com/wiyw',
  discord: 'wiywfr',
  discordUrl: 'https://discord.com/users/1405986482283352185',
}

export interface Spec {
  key: string
  value: string
}

export const neofetchSpecs: Spec[] = [
  { key: 'os', value: 'macOS · Arch Linux · NixOS' },
  { key: 'wm', value: 'Aqua · Hyprland' },
  { key: 'shell', value: 'zsh + powerlevel10k' },
  { key: 'term', value: 'rex · kitty' },
  { key: 'editor', value: 'nvim · zed' },
  { key: 'langs', value: 'go · python · rust · qml · nix' },
  { key: 'focus', value: 'iOS RE · patch diffing · CVEs' },
  { key: 'now', value: 'jb-research · geohunt · unoq-llm' },
  { key: 'rice', value: 'Tokyo Night, mostly' },
  { key: 'loc', value: 'California, US' },
]
