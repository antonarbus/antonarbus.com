"use client";

import { Code, H, Hs, Lnk, jsxToStr } from "/components/post/reExport";

const postObj = {
  title: "brew",
  date: "2026.12.15",
  tags: ["tools", "macos", "terminal"],
  imgUrl: "https://antonarbus.com/imgs/xxx.png",
  desc: "Homebrew package manager for macOS: install, update, cleanup, casks, services and Brewfile",
  body: (
    <>
      <p>
        <Lnk path="https://brew.sh">Homebrew</Lnk> is a package manager for macOS (and Linux). It
        installs command line tools and, with casks, regular GUI apps.
      </p>

      <H>Formula vs cask</H>

      <ul>
        <li>
          <b>formula</b>: command line tool or library, built or downloaded as a bottle, e.g.{" "}
          <Code>git</Code>, <Code>ripgrep</Code>, <Code>node</Code>
        </li>
        <li>
          <b>cask</b>: GUI app or binary installed from a vendor, e.g. <Code>ghostty</Code>,{" "}
          <Code>raycast</Code>, <Code>nikitabobko/tap/aerospace</Code>
        </li>
        <li>
          <b>tap</b>: third-party repository of formulae and casks, e.g.{" "}
          <Code>nikitabobko/tap</Code>
        </li>
      </ul>

      <H>Install</H>

      <ul>
        <li>
          <Code>brew install ripgrep</Code> install a formula
        </li>
        <li>
          <Code>brew install --cask ghostty</Code> install a cask (GUI app)
        </li>
        <li>
          <Code>brew install --cask nikitabobko/tap/aerospace</Code> install from a tap, the tap is
          added automatically
        </li>
        <li>
          <Code>brew tap nikitabobko/tap</Code> add a tap manually
        </li>
      </ul>

      <H>Search and info</H>

      <ul>
        <li>
          <Code>brew search ripgrep</Code> search formulae and casks
        </li>
        <li>
          <Code>brew info ripgrep</Code> description, version, dependencies, caveats
        </li>
        <li>
          <Code>brew home ripgrep</Code> open the homepage
        </li>
        <li>
          <Code>brew deps --tree ripgrep</Code> dependency tree
        </li>
        <li>
          <Code>brew uses --installed openssl</Code> which installed packages depend on it
        </li>
      </ul>

      <H>List installed</H>

      <ul>
        <li>
          <Code>brew list</Code> everything installed
        </li>
        <li>
          <Code>brew list --cask</Code> only casks
        </li>
        <li>
          <Code>brew leaves</Code> only what you installed explicitly, without their dependencies.
          Best way to see what you actually asked for
        </li>
        <li>
          <Code>brew list ripgrep</Code> files installed by a package
        </li>
        <li>
          <Code>brew --prefix</Code> install location, <Code>/opt/homebrew</Code> on Apple silicon
        </li>
      </ul>

      <H>Update and upgrade</H>

      <ul>
        <li>
          <Code>brew update</Code> refresh the list of available packages (not the packages
          themselves)
        </li>
        <li>
          <Code>brew outdated</Code> what has a newer version
        </li>
        <li>
          <Code>brew upgrade</Code> upgrade all outdated packages
        </li>
        <li>
          <Code>brew upgrade ripgrep</Code> upgrade one package
        </li>
        <li>
          <Code>brew upgrade --cask --greedy</Code> also upgrade casks which update themselves
        </li>
        <li>
          <Code>brew pin node</Code> / <Code>brew unpin node</Code> hold a package at its current
          version
        </li>
      </ul>

      <H>Remove and cleanup</H>

      <ul>
        <li>
          <Code>brew uninstall ripgrep</Code> remove a formula
        </li>
        <li>
          <Code>brew uninstall --cask ghostty</Code> remove a cask
        </li>
        <li>
          <Code>brew uninstall --zap --cask ghostty</Code> also remove the app preferences and
          caches
        </li>
        <li>
          <Code>brew autoremove</Code> remove dependencies which nothing needs anymore
        </li>
        <li>
          <Code>brew cleanup</Code> delete old versions and the download cache
        </li>
        <li>
          <Code>brew cleanup -n</Code> dry run, show what would be deleted
        </li>
      </ul>

      <H>Services</H>

      <p>Run background daemons (databases and so on) managed by launchd:</p>

      <ul>
        <li>
          <Code>brew services list</Code> status of services
        </li>
        <li>
          <Code>brew services start postgresql@16</Code> start now and at login
        </li>
        <li>
          <Code>brew services stop postgresql@16</Code> stop
        </li>
        <li>
          <Code>brew services restart postgresql@16</Code> restart
        </li>
      </ul>

      <H>Brewfile</H>

      <p>
        A <Code>Brewfile</Code> lists taps, formulae and casks, so a whole machine can be restored
        with one command. Keep it in a git-tracked config folder.
      </p>

      <Code block>{`
        brew bundle dump --file ~/configs/brew/Brewfile --force   # write installed packages to file
        brew bundle --file ~/configs/brew/Brewfile                # install everything from file
        brew bundle cleanup --file ~/configs/brew/Brewfile        # list what is installed but not in file
      `}</Code>

      <p>Example content:</p>

      <Code block>{`
        tap "nikitabobko/tap"
        brew "ripgrep"
        brew "lazygit"
        cask "ghostty"
        cask "raycast"
        cask "nikitabobko/tap/aerospace"
      `}</Code>

      <H>Troubleshooting</H>

      <ul>
        <li>
          <Code>brew doctor</Code> check the installation for problems
        </li>
        <li>
          <Code>brew reinstall ripgrep</Code> reinstall a broken package
        </li>
        <li>
          <Code>brew link ripgrep</Code> / <Code>brew unlink ripgrep</Code> (re)create or remove
          symlinks in the prefix
        </li>
        <li>
          <Code>brew --cache</Code> where downloads are kept
        </li>
        <li>
          <Code>brew config</Code> versions and environment, useful for bug reports
        </li>
      </ul>

      <Hs>Command not found after install</Hs>

      <p>
        On Apple silicon brew lives in <Code>/opt/homebrew</Code>, which is not in{" "}
        <Code>PATH</Code> by default. Add this to <Code>~/.zprofile</Code>:
      </p>

      <Code block>{`
        eval "$(/opt/homebrew/bin/brew shellenv)"
      `}</Code>

      <Hs>Auto update on every install</Hs>

      <p>
        Brew runs <Code>brew update</Code> before <Code>install</Code> and <Code>upgrade</Code>,
        which can be slow. Disable it, and update manually when needed:
      </p>

      <Code block>{`
        export HOMEBREW_NO_AUTO_UPDATE=1
      `}</Code>

      <H>Docs</H>

      <p>
        <Lnk path="https://docs.brew.sh">docs.brew.sh</Lnk>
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
