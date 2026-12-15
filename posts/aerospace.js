"use client";

import { Code, H, Lnk, jsxToStr } from "/components/post/reExport";

const postObj = {
  title: "aerospace",
  date: "2026.12.15",
  tags: ["tools", "macos", "window-manager"],
  imgUrl: "https://antonarbus.com/imgs/xxx.png",
  desc: "AeroSpace tiling window manager for macOS: workspaces, keybindings, config in git and how to get out of a mess",
  body: (
    <>
      <p>
        <Lnk path="https://nikitabobko.github.io/AeroSpace/guide">AeroSpace</Lnk> is a tiling
        window manager for macOS, inspired by i3. Windows never overlap: new windows split the
        screen automatically, and everything is driven from the keyboard with the{" "}
        <Code>alt</Code> key.
      </p>

      <H>Install</H>

      <Code block>{`
        brew install --cask nikitabobko/tap/aerospace
      `}</Code>

      <p>
        Config is read from <Code>~/.aerospace.toml</Code> or{" "}
        <Code>~/.config/aerospace/aerospace.toml</Code>. There is none by default, copy the
        bundled one and edit it:
      </p>

      <Code block>{`
        mkdir -p ~/.config/aerospace
        cp /Applications/AeroSpace.app/Contents/Resources/default-config.toml \\
           ~/.config/aerospace/aerospace.toml
      `}</Code>

      <H>Key ideas</H>

      <ul>
        <li>
          <b>Tiling</b>: a new window splits the space with existing ones, no manual resizing.
        </li>
        <li>
          <b>Workspaces</b>: AeroSpace own virtual desktops, not macOS Spaces. Switching is
          instant, without animation.
        </li>
        <li>
          <b>Layouts</b>: tiles (side by side) or accordion (stacked), can be nested.
        </li>
        <li>
          <b>Follows focus</b>: activating an app (Cmd+Tab, Raycast hotkey) switches to the
          workspace where its window lives.
        </li>
      </ul>

      <H>Default keybindings</H>

      <Code block>{`
        alt-h/j/k/l              focus left / down / up / right
        alt-shift-h/j/k/l        move window left / down / up / right
        alt-1 .. alt-9           go to workspace 1..9
        alt-shift-1 .. 9         move window to workspace 1..9
        alt-a .. alt-z           go to workspace A..Z (letters)
        alt-shift-a .. z         move window to workspace A..Z
        alt-/                    tiles layout (horizontal / vertical)
        alt-,                    accordion layout
        alt-minus / alt-equal    shrink / grow window
        alt-tab                  previous workspace
        alt-shift-;              service mode
      `}</Code>

      <p>
        Letter workspaces are handy when named by purpose: <Code>B</Code> browser,{" "}
        <Code>T</Code> terminals, <Code>M</Code> messaging. Jump with one mnemonic key. The catch:{" "}
        <Code>alt-m</Code> pressed by accident silently moves you to an empty workspace, and
        windows moved there look like they vanished.
      </p>

      <H>Workflow</H>

      <ul>
        <li>give each workspace a purpose and a letter</li>
        <li>pin apps to workspaces with rules, so they open in the right place</li>
        <li>jump to a place, not to an app: <Code>alt-b</Code>, <Code>alt-t</Code>, ...</li>
        <li>two windows in one workspace are tiled side by side, e.g. editor and terminal</li>
        <li>float the exceptions: calculators, settings, small dialogs</li>
      </ul>

      <p>Rules for pinning and floating in the config:</p>

      <Code block>{`
        [[on-window-detected]]
        if.app-id = 'com.apple.Safari'
        run = 'move-node-to-workspace B'

        [[on-window-detected]]
        if.app-id = 'com.mitchellh.ghostty'
        run = 'move-node-to-workspace T'

        [[on-window-detected]]
        if.app-id = 'com.apple.systempreferences'
        run = 'layout floating'
      `}</Code>

      <p>
        Bundle id of an app: <Code>osascript -e 'id of app "Safari"'</Code>
      </p>

      <H>Raycast vs AeroSpace</H>

      <p>
        Raycast hotkeys are app-centric: one key shows an app, windows still overlap and are
        arranged by hand. AeroSpace is layout-centric: it decides where windows are and groups
        them into workspaces. They work together, Raycast is still good for launching apps that
        are not open yet.
      </p>

      <H>Useful CLI commands</H>

      <Code block>{`
        aerospace list-windows --all --format '%{workspace} | %{app-name} | %{window-title}'
        aerospace list-workspaces --all
        aerospace list-workspaces --focused
        aerospace reload-config
        aerospace layout floating      # float focused window
        aerospace enable off           # pause tiling
      `}</Code>

      <H>Lost windows: merge workspaces back</H>

      <p>
        If windows ended up in a workspace by accident, move them all to workspace 1:
      </p>

      <Code block>{`
        aerospace list-windows --workspace M --format '%{window-id}' \\
          | xargs -I{} aerospace move-node-to-workspace --window-id {} 1
      `}</Code>

      <H>Quit</H>

      <p>
        Menu bar icon → <Code>Quit AeroSpace</Code>, or <Code>pkill -x AeroSpace</Code>. There is
        no quit command in the CLI. Before quitting run <Code>aerospace enable off</Code>, so
        windows are not left stacked in a screen corner.
      </p>

      <H>Config in git</H>

      <p>
        Keep the config in a git-tracked folder and symlink it to where AeroSpace reads it:
      </p>

      <Code block>{`
        ln -s ~/configs/aerospace/aerospace.toml ~/.config/aerospace/aerospace.toml
      `}</Code>

      <p>Handy settings in the config:</p>

      <Code block>{`
        start-at-login = true
        auto-reload-config = true
      `}</Code>

      <H>Docs</H>

      <p>
        Guide, commands and config reference:{" "}
        <Lnk path="https://nikitabobko.github.io/AeroSpace/guide">
          nikitabobko.github.io/AeroSpace/guide
        </Lnk>
      </p>
    </>
  ),
};

export default postObj;

export const post = {
  title: postObj.title,
  date: postObj.date,
  tags: postObj.tags,
  desc: postObj.desc,
  imgUrl: postObj.imgUrl || null,
  bodyStr: jsxToStr(postObj.body),
};
