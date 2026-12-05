"use client";

import { Code, H, Lnk, jsxToStr } from "/components/post/reExport";

const postObj = {
  title: "yazi",
  date: "2026.11.30",
  tags: ["tools", "terminal"],
  imgUrl: "https://antonarbus.com/imgs/xxx.png",
  desc: "yazi terminal file manager cheatsheet: config files, merging rules, shell wrapper, keybindings",
  body: (
    <>
      <p>
        <Lnk path="https://yazi-rs.github.io/docs/configuration/overview/">Yazi</Lnk> is a fast
        terminal file manager written in Rust, with previews, tabs, bulk selection and async I/O.
        Everything is configured with TOML files.
      </p>

      <H>Config files</H>

      <ul>
        <li>
          <b>yazi.toml</b> general settings, openers, previewers
        </li>
        <li>
          <b>keymap.toml</b> keybindings
        </li>
        <li>
          <b>theme.toml</b> colors and icons
        </li>
        <li>
          <b>init.lua</b> Lua code that runs on start, used to set up plugins
        </li>
        <li>
          <b>vfs.toml</b> virtual file systems, for example remote servers
        </li>
      </ul>

      <p>
        Folder is <code>~/.config/yazi/</code>. The defaults are built into the binary, see{" "}
        <code>yazi-config/preset</code> in the repo, tag <code>shipped</code>.
      </p>

      <Code block bash>{`
        mkdir -p ~/.config/yazi
        YAZI_CONFIG_HOME=~/.config/yazi-alt yazi   # another config folder
      `}</Code>

      <H>Override vs prepend / append</H>

      <p>
        Setting an option replaces the default. For lists (keymap, openers, icons, previewers,
        preloaders) use <code>prepend_*</code> to go before the defaults or <code>append_*</code> to
        go after, so the defaults stay.
      </p>

      <Code block>{`
        # yazi.toml
        [mgr]
        show_hidden = true

        # keymap.toml
        [mgr]
        prepend_keymap = [
          { on = "<C-n>", run = "arrow 5", desc = "Move 5 down" },
        ]
      `}</Code>

      <p>
        <code>keymap = [...]</code> without the prefix drops all the default bindings of that
        section.
      </p>

      <H>Shell wrapper</H>

      <p>
        To make the shell cd into the last folder after quitting, run yazi with the <code>y</code>{" "}
        function (zsh / bash). <code>q</code> changes the directory, <code>Q</code> quits without
        it.
      </p>

      <Code block bash>{`
        function y() {
          local tmp cwd; tmp="$(mktemp -t "yazi-cwd.XXXXXX")"
          command yazi "$@" --cwd-file="$tmp"
          IFS= read -r -d '' cwd < "$tmp"
          [ "$cwd" != "$PWD" ] && [ -d "$cwd" ] && builtin cd -- "$cwd" || builtin true
          command rm -f -- "$tmp"
        }
      `}</Code>

      <H>Navigation</H>

      <ul>
        <li>
          <Code>j</Code> <Code>k</Code> down / up, <Code>l</Code> enter folder, <Code>h</Code>{" "}
          parent folder (arrows work too)
        </li>
        <li>
          <Code>H</Code> back in the history, <Code>L</Code> forward, like a browser
        </li>
        <li>
          <Code>gg</Code> top, <Code>G</Code> bottom
        </li>
        <li>
          <Code>J</Code> <Code>K</Code> scroll the preview
        </li>
        <li>
          <Code>z</Code> jump with fzf, <Code>Z</Code> jump with zoxide
        </li>
        <li>
          <Code>gt</Code> trash, <Code>g Space</Code> jump to a typed path
        </li>
        <li>
          <Code>F1</Code> or <Code>~</Code> help with all the keys
        </li>
      </ul>

      <H>Selection</H>

      <ul>
        <li>
          <Code>Space</Code> toggle the hovered item
        </li>
        <li>
          <Code>v</Code> visual mode select, <Code>V</Code> visual mode unselect
        </li>
        <li>
          <Code>Ctrl+a</Code> select all, <Code>Ctrl+r</Code> invert, <Code>Esc</Code> clear
        </li>
      </ul>

      <H>File operations</H>

      <ul>
        <li>
          <Code>o</Code> / <Code>Enter</Code> open, <Code>O</Code> open with a chooser
        </li>
        <li>
          <Code>y</Code> yank (copy), <Code>x</Code> cut, <Code>p</Code> paste, <Code>P</Code> paste
          and overwrite, <Code>Y</Code> / <Code>X</Code> cancel yank
        </li>
        <li>
          <Code>d</Code> to trash, <Code>D</Code> delete permanently
        </li>
        <li>
          <Code>a</Code> create a file, end the name with trailing <code>/</code> for a folder
        </li>
        <li>
          <Code>r</Code> rename
        </li>
        <li>
          <Code>.</Code> toggle hidden files
        </li>
        <li>
          <Code>;</Code> run a shell command, <Code>:</Code> same and wait for it
        </li>
        <li>
          <Code>-</Code> absolute symlink, <Code>_</Code> relative symlink, <Code>Ctrl+-</Code>{" "}
          hardlink, of the yanked files
        </li>
        <li>
          <Code>Tab</Code> file info
        </li>
        <li>
          <Code>w</Code> task manager (<Code>j</Code>/<Code>k</Code> move, <Code>x</Code> cancel,{" "}
          <Code>Esc</Code> close). The status bar shows <Code>N left</Code> for unfinished tasks, in
          red if one failed
        </li>
      </ul>

      <H>Copy path to the clipboard</H>

      <ul>
        <li>
          <Code>cc</Code> full path, <Code>cd</Code> folder path
        </li>
        <li>
          <Code>cf</Code> file name, <Code>cn</Code> file name without extension
        </li>
      </ul>

      <H>Filter, find, search</H>

      <ul>
        <li>
          <Code>f</Code> filter the files of the current folder
        </li>
        <li>
          <Code>/</Code> find forward, <Code>?</Code> find backward, <Code>n</Code> / <Code>N</Code>{" "}
          next / previous match
        </li>
        <li>
          <Code>s</Code> search names with fd, <Code>S</Code> search contents with ripgrep,{" "}
          <Code>Ctrl+s</Code> cancel
        </li>
      </ul>

      <H>Sorting</H>

      <p>
        Press <Code>,</Code> and then a letter, a capital letter reverses the order.
      </p>

      <ul>
        <li>
          <Code>m</Code> modified, <Code>b</Code> birth time, <Code>e</Code> extension
        </li>
        <li>
          <Code>a</Code> alphabetical, <Code>n</Code> natural, <Code>s</Code> size, <Code>r</Code>{" "}
          random
        </li>
      </ul>

      <H>Line mode</H>

      <p>
        Press <Code>m</Code> and then a letter to choose the extra column shown next to each file.
        Sorting by size, modified or birth time also switches it.
      </p>

      <ul>
        <li>
          <Code>ms</Code> size, <Code>mp</Code> permissions, <Code>mm</Code> modified time
        </li>
        <li>
          <Code>mb</Code> birth time, <Code>mo</Code> owner
        </li>
        <li>
          <Code>mn</Code> none, the default
        </li>
      </ul>

      <H>Tabs</H>

      <ul>
        <li>
          <Code>tt</Code> new tab, <Code>tc</Code> close it
        </li>
        <li>
          <Code>1</Code>-<Code>9</Code> go to the tab, <Code>[</Code> / <Code>]</Code> previous /
          next
        </li>
        <li>
          <Code>{"{"}</Code> / <Code>{"}"}</Code> move the tab left / right
        </li>
      </ul>

      <H>Gotchas</H>

      <ul>
        <li>
          Do not copy the whole default file, you would stop getting the updates of the defaults.
          Write only the changes
        </li>
        <li>
          <Code>Shift+Enter</Code> is not supported by every terminal, use <Code>O</Code>
        </li>
        <li>
          <code>d</code> goes to the trash, <code>D</code> is permanent
        </li>
        <li>
          Search needs <code>fd</code> and <code>ripgrep</code>, jumping needs <code>fzf</code> and{" "}
          <code>zoxide</code> installed
        </li>
      </ul>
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
