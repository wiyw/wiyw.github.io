---
title: Tokyo Night, everywhere
date: 2026-11-30
tags: linux, ricing, nixos
summary: One palette across Hyprland, Waybar, kitty, and the prompt without fighting five configs.
draft: true
---

# Tokyo Night, everywhere

The rice only looks intentional when every piece agrees on the palette. My rule: one hex list, copy-pasted everywhere, no "close enough" colors.

## The palette

Tokyo Night, the handful I actually use:

| Role | Hex |
| :--- | :-- |
| background | `#1a1b26` |
| surface | `#24283b` |
| border | `#292e42` |
| comment | `#565f89` |
| foreground | `#c0caf5` |
| blue | `#7aa2f7` |
| cyan | `#7dcfff` |
| purple | `#bb9af7` |
| green | `#9ece6a` |
| yellow | `#e0af68` |
| red | `#f7768e` |

If a program only takes 16 ANSI colors, map them once and stop tweaking individual apps.

## Hyprland

Thin borders, small gaps, and one accent. The border is the only place I let the blue go full brightness:

```conf
general {
  gaps_in = 4
  gaps_out = 8
  border_size = 2
  col.active_border = rgba(7aa2f7ee)
  col.inactive_border = rgba(292e42aa)
}
```

Rounding stays at 6 or so. Anything more starts fighting the terminal windows.

## Waybar

Transparent bar, solid modules. Set the bar background to `#1a1b26` at ~80% opacity and give every module the same padding. Mixed paddings are what make a bar look assembled instead of designed.

## Kitty

```conf
background_opacity 0.92
font_family FiraCode Nerd Font Mono
foreground #c0caf5
background #1a1b26
cursor #7aa2f7
```

Fira Code with ligatures off in the terminal but on in the editor. Box drawing characters line up better without them.

## The prompt

p10k with a two-line prompt: current dir on top, `%` on the bottom. Blue host, green path, purple prompt character. It reads like a prompt, not a dashboard.

## Wiring it in Nix

Everything lives in the flake, so a rebuild is the only deploy step:

- `modules/hyprland.nix` - borders, gaps, keybinds
- `modules/waybar.nix` - bar layout and modules
- `modules/hyprlock.nix` - Tokyo Night lock screen
- Stylix for anything that just wants a base16 scheme

## Notes to self

- keep a `palette.md` in the dotfiles and diff against it when something looks off
- screenshot after every change, it is the only honest test
- if a widget needs a new color, it gets one from the palette, not from a color picker
