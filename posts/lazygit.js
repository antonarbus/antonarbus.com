"use client";

import { Code, H, Lnk, jsxToStr } from "/components/post/reExport";

const postObj = {
  title: "lazygit",
  date: "2026.12.03",
  tags: ["tools", "terminal", "git"],
  imgUrl: "https://antonarbus.com/imgs/xxx.png",
  desc: "lazygit terminal UI for git cheatsheet: panels, staging, commits, branches, rebase, stash, nvim integration",
  body: (
    <>
      <p>
        <Lnk path="https://github.com/jesseduffield/lazygit">Lazygit</Lnk> is a terminal UI for git.
        Everything is one key press away, and the screen always shows the state of the repo. No need
        to remember the git commands, just remember <Code>?</Code>.
      </p>

      <H>Launch</H>

      <p>
        Lazygit is a standalone program, it does not need nvim. Run it from any terminal inside a
        git repo.
      </p>

      <Code block bash>{`
        brew install lazygit      # install
        lazygit                   # open in the current repo
        lazygit -p ~/repos/app    # open another repo
        lazygit log               # open directly the commits log
        alias lg=lazygit          # put in ~/.zshrc
      `}</Code>

      <p>
        Outside of a git repo it offers to run <code>git init</code> or to pick a recent repo.
      </p>

      <H>Survival kit</H>

      <ul>
        <li>
          <Code>?</Code> help with all the keys for the <b>current panel</b>, searchable with{" "}
          <Code>/</Code>. The bottom line also shows the main keys
        </li>
        <li>
          <Code>q</Code> quit, <Code>Esc</Code> go back / cancel
        </li>
        <li>
          <Code>Enter</Code> go deeper (files, commit files, lines), <Code>Esc</Code> go back up
        </li>
        <li>
          <Code>Space</Code> main action of the panel (stage file, checkout branch, ...)
        </li>
        <li>
          <Code>R</Code> refresh
        </li>
        <li>
          <Code>:</Code> run a custom shell command, <Code>@</Code> command log menu
        </li>
      </ul>

      <p>
        The keys are different in every panel. When lost, press <Code>?</Code>.
      </p>

      <H>Panels</H>

      <p>Ways to jump between the panes:</p>

      <ul>
        <li>
          <Code>1</Code>–<Code>5</Code> jump straight to a side panel (Status, Files, Branches,
          Commits, Stash)
        </li>
        <li>
          <Code>h</Code> / <Code>l</Code> or <Code>←</Code> / <Code>→</Code> previous / next side
          panel, <Code>Tab</Code> / <Code>Shift+Tab</Code> also cycle
        </li>
        <li>
          <Code>[</Code> / <Code>]</Code> switch the <b>tab</b> inside a panel (Branches / Remotes /
          Tags, Commits / Reflog)
        </li>
        <li>
          <Code>0</Code> focus the main (diff) panel on the right, <Code>Esc</Code> goes back to the
          side panel
        </li>
        <li>
          <Code>Enter</Code> on a file or commit goes into it (staging view, commit files),{" "}
          <Code>Esc</Code> comes back
        </li>
        <li>
          Mouse click on a panel also works
        </li>
      </ul>

      <p>
        If a key does nothing, press <Code>?</Code>, it lists the keys of the focused pane.
      </p>

      <ul>
        <li>
          <Code>1</Code> <b>Status</b> repo and current branch, <Code>Enter</Code> switches the repo
        </li>
        <li>
          <Code>2</Code> <b>Files</b> changed files, also the worktrees and submodules
        </li>
        <li>
          <Code>3</Code> <b>Branches</b>, <b>Remotes</b>, <b>Tags</b> (switch the tab with{" "}
          <Code>[</Code> <Code>]</Code>)
        </li>
        <li>
          <Code>4</Code> <b>Commits</b>, <b>Reflog</b> (<Code>[</Code> <Code>]</Code>)
        </li>
        <li>
          <Code>5</Code> <b>Stash</b>
        </li>
        <li>
          Right side is the <b>main</b> panel with the diff of the selected item, and the{" "}
          <b>command log</b> under it that shows which git commands were actually run, good for
          learning
        </li>
      </ul>

      <ul>
        <li>
          <Code>j</Code> <Code>k</Code> down / up, <Code>gg</Code> <Code>G</Code> top / bottom
        </li>
        <li>
          <Code>H</Code> <Code>L</Code> scroll the main panel left / right,{" "}
          <Code>PgUp</Code> <Code>PgDn</Code> scroll it up / down
        </li>
        <li>
          <Code>/</Code> filter the list, <Code>n</Code> <Code>N</Code> next / previous match
        </li>
        <li>
          <Code>+</Code> / <Code>_</Code> bigger / smaller panel (screen modes)
        </li>
      </ul>

      <H>Daily flow: stage, commit, push</H>

      <p>
        Go to Files panel (<Code>2</Code>).
      </p>

      <ul>
        <li>
          <Code>Space</Code> stage / unstage the file
        </li>
        <li>
          <Code>a</Code> stage / unstage <b>all</b>
        </li>
        <li>
          <Code>c</Code> commit, type the message, <Code>Enter</Code>
        </li>
        <li>
          <Code>C</Code> commit in the <code>$EDITOR</code> (long message)
        </li>
        <li>
          <Code>A</Code> amend the last commit with the staged changes
        </li>
        <li>
          <Code>P</Code> push, <Code>p</Code> pull
        </li>
        <li>
          <Code>f</Code> fetch
        </li>
        <li>
          <Code>d</Code> discard changes menu (careful), <Code>D</Code> reset menu
        </li>
        <li>
          <Code>e</Code> edit the file, <Code>o</Code> open the file
        </li>
        <li>
          <Code>i</Code> add to <code>.gitignore</code>
        </li>
        <li>
          <Code>s</Code> stash all changes, <Code>S</Code> stash menu
        </li>
        <li>
          <Code>`</Code> toggle the files list as a tree
        </li>
        <li>
          <Code>w</Code> commit with no pre-commit hooks
        </li>
      </ul>

      <H>Stage single lines / hunks</H>

      <p>
        The most powerful thing. On a file in Files panel press <Code>Enter</Code> to open the diff
        in a staging view.
      </p>

      <ul>
        <li>
          <Code>j</Code> <Code>k</Code> move line by line, <Code>Space</Code> stage / unstage the
          line
        </li>
        <li>
          <Code>v</Code> start range selection (visual mode), then <Code>Space</Code>
        </li>
        <li>
          <Code>a</Code> stage the whole hunk
        </li>
        <li>
          <Code>{"<"}</Code> <Code>{">"}</Code> or <Code>h</Code> <Code>l</Code> previous / next
          hunk
        </li>
        <li>
          <Code>Tab</Code> switch between staged and unstaged parts
        </li>
        <li>
          <Code>Esc</Code> back to the files list
        </li>
      </ul>

      <H>Branches</H>

      <p>
        Branches panel (<Code>3</Code>).
      </p>

      <ul>
        <li>
          <Code>Space</Code> checkout the branch
        </li>
        <li>
          <Code>n</Code> new branch from the selected one
        </li>
        <li>
          <Code>-</Code> checkout the previous branch
        </li>
        <li>
          <Code>M</Code> merge the selected branch into the current one
        </li>
        <li>
          <Code>r</Code> rebase the current branch onto the selected one
        </li>
        <li>
          <Code>R</Code> rename branch
        </li>
        <li>
          <Code>d</Code> delete branch (local / remote menu)
        </li>
        <li>
          <Code>u</Code> set upstream menu, <Code>f</Code> fast-forward from upstream
        </li>
        <li>
          <Code>o</Code> create a pull request in the browser
        </li>
        <li>
          <Code>Enter</Code> see the commits of that branch
        </li>
      </ul>

      <H>Commits</H>

      <p>
        Commits panel (<Code>4</Code>). Here is the history editing, it is an interactive rebase made
        easy. Only for commits that are not pushed yet, or use force push knowingly.
      </p>

      <ul>
        <li>
          <Code>Enter</Code> files changed in the commit, <Code>Space</Code> checkout the commit
          (detached HEAD)
        </li>
        <li>
          <Code>r</Code> reword the message
        </li>
        <li>
          <Code>e</Code> edit the commit (stop the rebase at it)
        </li>
        <li>
          <Code>d</Code> drop the commit
        </li>
        <li>
          <Code>s</Code> squash into the commit below
        </li>
        <li>
          <Code>f</Code> fixup into the commit below, drop its message
        </li>
        <li>
          <Code>F</Code> create a fixup commit for the selected one from the staged changes
        </li>
        <li>
          <Code>S</Code> squash all the fixup commits above
        </li>
        <li>
          <Code>ctrl+j</Code> <Code>ctrl+k</Code> move the commit down / up (reorder)
        </li>
        <li>
          <Code>A</Code> amend the commit with the staged changes
        </li>
        <li>
          <Code>a</Code> reset the author
        </li>
        <li>
          <Code>t</Code> revert the commit
        </li>
        <li>
          <Code>C</Code> copy (cherry-pick) the commit, <Code>V</Code> paste it. Copy several with{" "}
          <Code>v</Code> range select
        </li>
        <li>
          <Code>g</Code> reset menu: soft / mixed / hard to this commit
        </li>
        <li>
          <Code>n</Code> new branch from the commit
        </li>
        <li>
          <Code>T</Code> tag the commit
        </li>
        <li>
          <Code>y</Code> copy commit hash / message / URL to clipboard
        </li>
      </ul>

      <p>
        Mistake in a rebase? <Code>z</Code> undo, <Code>ctrl+z</Code> redo. It works through the
        reflog, so it also saves from a wrong merge, reset, or checkout.
      </p>

      <H>Conflicts</H>

      <ul>
        <li>
          Lazygit shows a red banner in the Files panel. <Code>Enter</Code> on the conflicted file
          opens the merge view
        </li>
        <li>
          <Code>Space</Code> pick the selected part (ours / theirs)
        </li>
        <li>
          <Code>b</Code> pick both
        </li>
        <li>
          <Code>j</Code> <Code>k</Code> move between hunks, <Code>h</Code> <Code>l</Code> between
          the versions
        </li>
        <li>
          <Code>z</Code> undo the choice
        </li>
        <li>
          <Code>e</Code> open in the editor
        </li>
        <li>
          When done, stage the file, then <Code>m</Code> in Files panel / <Code>Enter</Code> on the
          banner to continue the rebase or merge, or abort it
        </li>
      </ul>

      <H>Stash</H>

      <ul>
        <li>
          <Code>s</Code> in Files panel stash everything, <Code>S</Code> options (include untracked,
          keep staged, ...)
        </li>
        <li>
          Stash panel (<Code>5</Code>): <Code>Space</Code> apply, <Code>g</Code> pop,{" "}
          <Code>d</Code> drop, <Code>n</Code> new branch from the stash, <Code>r</Code> rename
        </li>
        <li>
          <Code>Enter</Code> see the files of the stash
        </li>
      </ul>

      <H>Diff and compare</H>

      <ul>
        <li>
          <Code>W</Code> diffing menu, mark the first commit or branch, then move to the second one
          and see the diff in the main panel. <Code>R</Code> reverses it
        </li>
        <li>
          <Code>ctrl+w</Code> toggle whitespace in the diff
        </li>
        <li>
          <Code>{"{"}</Code> <Code>{"}"}</Code> less / more context lines in the diff
        </li>
        <li>
          <Code>ctrl+p</Code> patch options for custom patch (move lines from one commit to another)
        </li>
        <li>
          Commit files (<Code>Enter</Code> on the commit): <Code>Space</Code> add the file to the
          custom patch, <Code>c</Code> checkout the file from that commit
        </li>
      </ul>

      <H>Side by side diff</H>

      <p>
        Lazygit has no side by side mode itself, it pipes the diff through an external pager. Use{" "}
        <Lnk path="https://github.com/dandavison/delta">delta</Lnk> (
        <code>brew install git-delta</code>).
      </p>

      <Code block>{`
        # config.yml
        git:
          paging:
            pager: delta --dark --paging=never --line-numbers --side-by-side --width={{columnWidth}}
      `}</Code>

      <ul>
        <li>
          <code>{"{{columnWidth}}"}</code> is replaced by lazygit with the width of the main panel,
          without it delta uses the whole terminal width and the lines get cut
        </li>
        <li>
          The main panel is narrow by default, make it wider with <Code>+</Code> (screen mode), or
          set <code>gui.sidePanelWidth: 0.2</code>
        </li>
        <li>
          Delta reads also <code>[delta]</code> section of <code>~/.gitconfig</code>, so themes and
          other options can live there. Do not put <code>side-by-side = true</code> there if you
          want it only in lazygit, it would affect <code>git diff</code> too
        </li>
        <li>
          Line staging in the staging view does not work with a pager that changes the layout, lazygit
          shows the plain diff there
        </li>
        <li>
          Alternative is <Lnk path="https://difftastic.wilfred.me.uk/">difftastic</Lnk> (
          <code>brew install difftastic</code>), a syntax aware diff:{" "}
          <code>git.externalDiffCommand: difft --color=always</code>. It is already side by side
        </li>
      </ul>

      <H>Other useful ones</H>

      <ul>
        <li>
          <Code>ctrl+r</Code> switch to another recently used repo
        </li>
        <li>
          <Code>/</Code> in Commits to search, in Files to filter
        </li>
        <li>
          Reflog tab (Commits panel, <Code>]</Code>) lists every HEAD position, a way to recover the
          lost commits: select, <Code>Space</Code> checkout or <Code>g</Code> reset
        </li>
        <li>
          Worktrees tab in Files / Branches panel (<Code>[</Code> <Code>]</Code>)
        </li>
        <li>
          <Code>0</Code> focus the main panel
        </li>
        <li>
          Filter log by path: <Code>ctrl+s</Code> in Commits panel
        </li>
      </ul>

      <H>Use in Neovim</H>

      <p>
        Lazygit is a separate program, nvim only opens it in a terminal window. Lazygit must be
        installed (<code>brew install lazygit</code>). Pick one plugin.
      </p>

      <Code block>{`
        -- lazy.nvim, official plugin by kdheepak
        {
          "kdheepak/lazygit.nvim",
          cmd = { "LazyGit", "LazyGitCurrentFile", "LazyGitFilter" },
          dependencies = { "nvim-lua/plenary.nvim" },
          keys = {
            { "<leader>gg", "<cmd>LazyGit<cr>", desc = "LazyGit" },
          },
        }

        -- or snacks.nvim (LazyVim has <leader>gg out of the box)
        { "folke/snacks.nvim", opts = { lazygit = {} } }
        -- vim.keymap.set("n", "<leader>gg", function() Snacks.lazygit() end)
      `}</Code>

      <ul>
        <li>
          <code>:LazyGit</code> open for the current project, <code>:LazyGitCurrentFile</code> for
          the repo of the current file, <code>:LazyGitFilter</code> commits log,{" "}
          <code>:LazyGitFilterCurrentFile</code> history of the current file
        </li>
        <li>
          It is a terminal buffer inside floating window. Quit with <Code>q</Code> and you are back
          in the editor, buffers are reloaded
        </li>
        <li>
          The popular trouble: pressing <Code>Esc</Code> or <Code>ctrl+o</Code> may be eaten by nvim
          terminal mode. Plugins handle it, and if you use your own <code>:terminal</code> mapping,
          do not map <Code>Esc</Code> to leave the terminal mode there
        </li>
        <li>
          <Code>e</Code> on a file in lazygit opens it in nvim. With the plugin it reuses the
          current nvim instead of starting a nested one
        </li>
      </ul>

      <H>Config</H>

      <p>
        File is <code>~/Library/Application Support/lazygit/config.yml</code> on macOS, or{" "}
        <code>~/.config/lazygit/config.yml</code> when <code>XDG_CONFIG_HOME</code> is set. Check
        with <code>lazygit --print-config-dir</code>. <code>lazygit -c</code> prints the defaults.
      </p>

      <Code block>{`
        # config.yml
        gui:
          nerdFontsVersion: "3"       # icons
          showRandomTip: false
          sidePanelWidth: 0.25
          showFileTree: true
        git:
          paging:
            pager: delta --dark --paging=never   # nicer diff, needs delta
          autoFetch: true
        os:
          editPreset: nvim            # e opens nvim
        keybinding:
          universal:
            quit: "q"
      `}</Code>

      <H>Gotchas</H>

      <ul>
        <li>
          <Code>Space</Code> means different things per panel: stage in Files, checkout in Branches
          and Commits, apply in Stash
        </li>
        <li>
          <Code>Enter</Code> goes <b>into</b> the item, <Code>Esc</Code> comes back. Stuck in a
          strange view? Press <Code>Esc</Code> a few times
        </li>
        <li>
          History changes (<Code>r</Code> <Code>s</Code> <Code>f</Code> <Code>d</Code>{" "}
          <Code>ctrl+j</Code>) are in the Commits panel only and rewrite the commits. After a push
          you need force push, lazygit asks for it
        </li>
        <li>
          Lost something? <Code>z</Code> undo first, then the Reflog tab
        </li>
        <li>
          Look at the command log on the bottom right to see the real git commands, the best way to
          learn git too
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
