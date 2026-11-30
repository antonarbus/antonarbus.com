'use client'

import { Code, H, Lnk, jsxToStr } from '/components/post/reExport'

const postObj = {
  title: 'ghostty',
  date: '2026.11.30',
  tags: ['tools', 'terminal', 'mac'],
  imgUrl: 'https://antonarbus.com/imgs/xxx.png',
  desc: 'ghostty terminal emulator cheatsheet: config file, CLI helpers, themes, fonts, splits, tabs, keybindings, quick terminal',
  body: (
    <>
      <p>
        <Lnk path="https://ghostty.org/docs">Ghostty</Lnk> is a fast, GPU accelerated terminal
        emulator with native UI (tabs, splits, windows) on macOS and Linux. Config is a plain text
        file with <code>key = value</code> lines, no JSON or TOML.
      </p>

      <H>Install</H>

      <Code block bash>{`
        brew install --cask ghostty
      `}</Code>

      <H>Config file</H>

      <ul>
        <li>
          <code>~/.config/ghostty/config</code> works everywhere
        </li>
        <li>
          macOS also reads <code>~/Library/Application Support/com.mitchellh.ghostty/config</code>
        </li>
        <li>
          <Code>Cmd+,</Code> opens the config file, <Code>Cmd+Shift+,</Code> reloads it
        </li>
        <li>
          <code>#</code> starts a comment, only on its own line
        </li>
        <li>
          Empty value resets an option to default, for example <code>font-family =</code>
        </li>
        <li>
          Not every option reloads live, some need a restart (for example <code>window-*</code>{' '}
          for existing windows)
        </li>
      </ul>

      <Code block>{`
        # ~/.config/ghostty/config
        font-family = JetBrains Mono
        font-size = 14
        theme = light:Catppuccin Latte,dark:Catppuccin Mocha
        background-opacity = 0.95
        background-blur = 20
        cursor-style = bar
        macos-option-as-alt = true
        copy-on-select = clipboard
        window-save-state = always
        mouse-hide-while-typing = true
      `}</Code>

      <H>CLI helpers</H>

      <p>
        The binary on macOS lives inside the app:{' '}
        <code>/Applications/Ghostty.app/Contents/MacOS/ghostty</code>, alias it as{' '}
        <code>ghostty</code>.
      </p>

      <Code block bash>{`
        ghostty +list-themes              # preview themes in a TUI
        ghostty +list-fonts               # installed fonts
        ghostty +list-keybinds            # current keybindings
        ghostty +list-keybinds --default  # defaults only
        ghostty +list-actions             # all actions usable in keybind
        ghostty +show-config              # current effective config
        ghostty +show-config --default --docs   # all options with docs
        ghostty +validate-config          # check config for errors
      `}</Code>

      <H>Themes and fonts</H>

      <ul>
        <li>
          <code>theme = Name</code>, names from <code>+list-themes</code>, may contain spaces
        </li>
        <li>
          Follow the system appearance with <code>theme = light:NameA,dark:NameB</code>
        </li>
        <li>
          Custom theme is a file in <code>~/.config/ghostty/themes/</code>, use its file name
        </li>
        <li>
          Colors can be overridden over a theme: <code>background = #1e1e2e</code>,{' '}
          <code>foreground</code>, <code>selection-background</code>, <code>palette = 0=#45475a</code>
        </li>
        <li>
          <code>font-family</code> can be repeated for fallbacks (for example a Nerd Font or emoji)
        </li>
        <li>
          Font features: <code>font-feature = -calt</code> turns ligatures off
        </li>
        <li>
          <code>adjust-cell-height = 10%</code> changes line spacing
        </li>
      </ul>

      <H>Windows, tabs, splits (macOS defaults)</H>

      <ul>
        <li>
          <Code>Cmd+N</Code> new window, <Code>Cmd+T</Code> new tab
        </li>
        <li>
          <Code>Cmd+W</Code> close split / tab, <Code>Cmd+Shift+W</Code> close window
        </li>
        <li>
          <Code>Cmd+1</Code>-<Code>8</Code> go to tab, <Code>Cmd+9</Code> last tab
        </li>
        <li>
          <Code>Cmd+Shift+[</Code> / <Code>Cmd+Shift+]</Code> previous / next tab
        </li>
        <li>
          <Code>Cmd+H / L</Code> previous / next tab (own keybindings)
        </li>
        <li>
          <Code>Cmd+D</Code> split right, <Code>Cmd+Shift+D</Code> split down
        </li>
        <li>
          <Code>Cmd+[</Code> / <Code>Cmd+]</Code> previous / next split
        </li>
        <li>
          <Code>Cmd+Opt+Arrows</Code> focus the split in that direction
        </li>
        <li>
          <Code>Cmd+Shift+Enter</Code> zoom (maximize) the current split
        </li>
        <li>
          <Code>Cmd+Ctrl+Arrows</Code> resize split, <Code>Cmd+Ctrl+=</Code> equalize splits
        </li>
        <li>
          <Code>Cmd+Ctrl+F</Code> fullscreen
        </li>
      </ul>

      <H>Other defaults</H>

      <ul>
        <li>
          <Code>Cmd+Shift+P</Code> command palette, search any action
        </li>
        <li>
          <Code>Cmd+P</Code> command palette (my keybinding)
        </li>
        <li>
          <Code>Cmd+K</Code> clear screen and scrollback
        </li>
        <li>
          <Code>Cmd++</Code> / <Code>Cmd+-</Code> / <Code>Cmd+0</Code> font size bigger / smaller /
          reset
        </li>
        <li>
          <Code>Cmd+C</Code> / <Code>Cmd+V</Code> copy / paste, <Code>Cmd+A</Code> select all
        </li>
        <li>
          <Code>Cmd+Up</Code> / <Code>Cmd+Down</Code> jump to previous / next prompt (needs shell
          integration)
        </li>
        <li>
          <Code>Cmd+Opt+I</Code> inspector
        </li>
        <li>
          Click on a link with <Code>Cmd</Code> held to open it, drag a file to the window to paste
          its path
        </li>
      </ul>

      <H>Custom keybindings</H>

      <p>
        Format is <code>keybind = trigger=action</code>, a trigger is modifiers joined with{' '}
        <code>+</code>. Modifiers: <code>shift</code>, <code>ctrl</code>, <code>alt</code> /{' '}
        <code>opt</code>, <code>super</code> / <code>cmd</code>. Repeat the line for every binding.
      </p>

      <Code block>{`
        keybind = cmd+shift+h=goto_split:left
        keybind = cmd+shift+l=goto_split:right
        keybind = cmd+shift+j=goto_split:down
        keybind = cmd+shift+k=goto_split:up

        # send raw text / escape sequence to the shell
        keybind = shift+enter=text:\\n
        keybind = cmd+backspace=text:\\x15

        # unbind a default
        keybind = cmd+k=unbind

        # drop all defaults, define everything yourself
        keybind = clear
      `}</Code>

      <ul>
        <li>
          Prefixes before the trigger: <code>global:</code> works even when the app is not
          focused (macOS asks for accessibility permission), <code>all:</code> applies to all
          terminal surfaces, <code>unconsumed:</code> also passes the key to the program,{' '}
          <code>performable:</code> binds only if the action can run, otherwise the key goes
          through
        </li>
        <li>
          Key sequences (leader style) with <code>&gt;</code>:{' '}
          <code>keybind = ctrl+a&gt;c=new_tab</code>
        </li>
        <li>
          See all actions and their arguments with <code>ghostty +list-actions</code>
        </li>
      </ul>

      <H>Quick terminal</H>

      <p>
        Drop-down terminal that slides from the screen edge, like Quake or iTerm hotkey window.
        Toggle it from anywhere with a global key.
      </p>

      <Code block>{`
        keybind = global:ctrl+shift+g=toggle_quick_terminal
      `}</Code>
    </>
  )
}

export default postObj

export const post = {
  title: postObj.title,
  date: postObj.date,
  tags: postObj.tags,
  desc: postObj.desc,
  imgUrl: postObj.imgUrl || null,
  bodyStr: jsxToStr(postObj.body)
}
