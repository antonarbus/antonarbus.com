"use client";

import { Code, H, Lnk, jsxToStr } from "/components/post/reExport";

const postObj = {
  title: "gh dash",
  date: "2026.12.06",
  tags: ["tools", "terminal", "git", "github"],
  imgUrl: "https://antonarbus.com/imgs/xxx.png",
  desc: "gh-dash terminal dashboard for GitHub pull requests and issues: setup, config sections, keybindings, review workflow",
  body: (
    <>
      <p>
        <Lnk path="https://github.com/dlvhdr/gh-dash">gh-dash</Lnk> is a terminal dashboard for
        GitHub. It shows the pull requests you opened and the ones waiting for your review, and lets
        you check out, diff, approve and merge them with one key. A terminal alternative to the
        VS Code GitHub Pull Requests extension.
      </p>

      <H>What is gh</H>

      <p>
        <Code>gh</Code> is the official GitHub CLI (PRs, issues, repos, releases, Actions, raw API
        calls).  gh-dash is a <Code>gh</Code> extension, that is why it is launched as{" "}
        <Code>gh dash</Code> and reuses the <Code>gh</Code> login, no separate auth.
      </p>

      <H>Install</H>

      <Code block bash>{`
        brew install gh                           # GitHub CLI
        gh auth login                             # once, token is kept in the keychain
        gh extension install dlvhdr/gh-dash       # install the extension
        gh dash                                   # run
        gh extension upgrade dash                 # update later
      `}</Code>

      <H>Config</H>

      <p>
        Global config is <Code>~/.config/gh-dash/config.yml</Code>. A local{" "}
        <Code>.gh-dash.yml</Code> in a git repo is used when the global one is absent, or pass{" "}
        <Code>gh dash --config /path/to/file.yml</Code>. Mine is a symlink into my configs repo so it
        is tracked.
      </p>

      <Code block yaml>{`
        prSections:
          - title: Needs My Review
            filters: is:open review-requested:@me
          - title: My Pull Requests
            filters: is:open author:@me
          - title: Involved
            filters: is:open involves:@me -author:@me

        issuesSections:
          - title: Assigned to Me
            filters: is:open assignee:@me
          - title: My Issues
            filters: is:open author:@me

        defaults:
          preview:
            open: true
            width: 60
          prsLimit: 30
          issuesLimit: 30
          view: prs
          refetchIntervalMinutes: 5

        pager:
          diff: delta

        keybindings:
          universal:
            - key: pgdown
              builtin: pageDown
            - key: pgup
              builtin: pageUp
            - key: ctrl+d
              builtin: pageDown
            - key: ctrl+u
              builtin: pageUp
            - key: J
              builtin: pageDown
            - key: K
              builtin: pageUp

        # needed for the checkout key, maps a GitHub repo to a local folder
        repoPaths:
          :owner/*: ~/repos/*
      `}</Code>

      <ul>
        <li>
          Every section is a GitHub search query, so <Code>repo:org/name</Code>,{" "}
          <Code>label:bug</Code>, <Code>-author:app/dependabot</Code> etc. all work
        </li>
        <li>
          <Code>pager.diff</Code> is what the <Code>d</Code> key uses, <Code>delta</Code> gives the
          same nice diff as in lazygit
        </li>
        <li>
          <Code>repoPaths</Code> is required for checkout. <Code>:owner/*</Code> matches any owner,
          or use an exact <Code>org/repo: ~/repos/repo</Code>
        </li>
      </ul>

      <H>Navigation</H>

      <ul>
        <li>
          <Code>l</Code> / <Code>h</Code> next/prev <b>section</b> (tab on top: Needs My Review, My Pull
          Requests, Involved)
        </li>
        <li>
          <Code>j</Code> / <Code>k</Code> next/prev PR in the section
        </li>
        <li>
          <Code>g</Code> / <Code>G</Code> first / last PR
        </li>
        <li>
          <Code>s</Code> switch between the PRs and Issues views
        </li>
        <li>
          <Code>?</Code> help with the keys of the current context
        </li>
      </ul>

      <p>
        The <b>preview pane</b> on the right shows the selected PR (description, reviewers, checks).
        There is no key to focus it, it always follows the selected PR in the list, and its keys work
        right from the list:
      </p>

      <ul>
        <li>
          <Code>]</Code> next preview tab, <Code>[</Code> previous (Overview, Activity, Commits,
          Checks, Files Changed)
        </li>
        <li>
          <Code>J</Code> / <Code>K</Code> scroll the preview down / up (<Code>j</Code> /{" "}
          <Code>k</Code> move between PRs)
        </li>
        <li>
          <Code>Ctrl+d</Code> / <Code>Ctrl+u</Code> scroll the preview too. Binding a builtin in the
          config replaces its default keys, so they are listed in the config as well
        </li>
        <li>
          <Code>p</Code> show / hide the preview pane, <Code>P</Code> move it between the right side
          and the bottom
        </li>
        <li>
          <Code>e</Code> expand the full PR description, only the first lines are shown by default
        </li>
      </ul>

      <H>Keys</H>

      <p>
        Press <Code>?</Code> for the keys of the current context.
      </p>

      <p>Global:</p>

      <ul>
        <li>
          <Code>?</Code> help
        </li>
        <li>
          <Code>/</Code> edit the search query of the current section, <Code>Enter</Code> to apply.
          Not persistent, the config query comes back on restart
        </li>
        <li>
          <Code>r</Code> refresh section, <Code>R</Code> refresh all sections
        </li>
        <li>
          <Code>s</Code> switch between the PRs and Issues views
        </li>
        <li>
          <Code>q</Code> quit
        </li>
      </ul>

      <p>Any selected item:</p>

      <ul>
        <li>
          <Code>o</Code> open in the browser
        </li>
        <li>
          <Code>y</Code> copy the number, <Code>Y</Code> copy the URL
        </li>
      </ul>

      <p>Selected PR:</p>

      <ul>
        <li>
          <Code>space</Code> / <Code>C</Code> <b>check out</b> locally (<Code>gh pr checkout</Code>), needs{" "}
          <Code>repoPaths</Code>
        </li>
        <li>
          <Code>d</Code> show the diff in the pager
        </li>
        <li>
          <Code>v</Code> approve (asks for an optional comment, default text from{" "}
          <Code>defaults.prApproveComment</Code>)
        </li>
        <li>
          <Code>c</Code> comment (lowercase is comment, not checkout)
        </li>
        <li>
          <Code>e</Code> full PR description, only the first 5 lines are shown by default
        </li>
        <li>
          <Code>m</Code> merge, <Code>u</Code> update branch with a merge commit
        </li>
        <li>
          <Code>x</Code> close, <Code>X</Code> reopen, <Code>W</Code> mark draft as ready
        </li>
        <li>
          <Code>a</Code> assign users, <Code>A</Code> unassign
        </li>
        <li>
          <Code>V</Code> approve all pending workflows, for PRs (e.g. from forks) whose CI waits for approval
        </li>
        <li>
          <Code>L</Code> label
        </li>
        <li>
          <Code>t</Code> toggle smart filtering
        </li>
      </ul>

      <p>
        In the input boxes (comment, assign) <Code>Ctrl+d</Code> submits and <Code>Esc</Code> or{" "}
        <Code>Ctrl+c</Code> cancels. Destructive actions ask for confirmation first.
      </p>

      <H>Review workflow</H>

      <p>
        gh-dash is the <b>PR inbox</b>: what I opened, where I am asked to review, and fast actions
        on a PR. It is not for reading code, the diff is read in lazygit and nvim.
      </p>

      <ol>
        <li>
          Keep <code>gh dash</code> open in a dedicated terminal tab, it refreshes itself every 5
          minutes
        </li>
        <li>
          Pick a PR in <b>Needs My Review</b>, skim the description in the preview pane (
          <Code>e</Code> for the full text, <Code>]</Code> for the other tabs)
        </li>
        <li>
          <Code>o</Code> opens the PR page in the browser, <Code>Y</Code> copies the link, to share
          it or to paste it somewhere
        </li>
        <li>
          <Code>C</Code> (or <Code>Space</Code>) checks the PR branch out in the local clone. Then
          read the diff in lazygit in another tab, <Code>e</Code> on a line jumps to nvim to
          investigate the real code
        </li>
        <li>
          Back in gh-dash: <Code>v</Code> approve, <Code>c</Code> general comment, <Code>w</Code>{" "}
          watch the CI. Line comments are done in the browser (<Code>o</Code>), inline threads are
          the part the terminal does not do well. A plugin like octo.nvim does it inside nvim
        </li>
      </ol>

      <H>Without gh-dash</H>

      <Code block bash>{`
        gh pr list --search "review-requested:@me"   # PRs waiting for my review
        gh pr checkout 123                           # check out a PR
        gh pr diff 123                               # diff in the terminal
        gh pr view 123 --web                         # open in the browser
        gh pr review 123 --approve                   # approve
      `}</Code>

      <H>Gotchas</H>

      <ul>
        <li>
          Checkout is capital <Code>C</Code>, and it does nothing useful until{" "}
          <Code>repoPaths</Code> points to the local clone
        </li>
        <li>
          Editing the query with <Code>/</Code> is temporary, change the config for permanent
          sections
        </li>
        <li>
          Not logged in or token expired? <Code>gh auth status</Code>, then{" "}
          <Code>gh auth login</Code>
        </li>
        <li>
          Org with SSO may need the token authorized for the org on GitHub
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
