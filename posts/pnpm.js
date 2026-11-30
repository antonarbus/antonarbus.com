"use client";

import { Code, H, Lnk, jsxToStr } from "/components/post/reExport";

const postObj = {
  title: "pnpm",
  date: "2026.11.29",
  tags: ["tools", "node"],
  imgUrl: "https://antonarbus.com/imgs/xxx.png",
  desc: "pnpm cheatsheet: terms, why not npm, commands, workspaces",
  body: (
    <>
      <p>
        <Lnk path="https://pnpm.io">pnpm</Lnk> is a package manager, a drop-in replacement for npm:
        same <code>package.json</code>, same registry, mostly the same commands. It installs faster,
        uses much less disk and does not let you import what you did not declare.
      </p>

      <H>Terminology</H>

      <ul>
        <li>
          <b>store</b> one global folder (<Code>pnpm store path</Code>) with every file of every
          package version, kept once for all projects on the machine
        </li>
        <li>
          <b>lockfile</b> <code>pnpm-lock.yaml</code>, the exact resolved versions
        </li>
        <li>
          <b>workspace</b> the whole repo, set up by <code>pnpm-workspace.yaml</code>
        </li>
        <li>
          <b>member</b> (workspace project) a folder with its own <code>package.json</code> listed
          in that file. The root is a member too
        </li>
        <li>
          <b>workspace protocol</b> <Code>"lib": "workspace:*"</Code> depends on another member,
          linked locally, replaced by the real version when published
        </li>
        <li>
          <b>catalog</b> one place in <code>pnpm-workspace.yaml</code> with the versions, members
          write <Code>"react": "catalog:"</Code>
        </li>
        <li>
          <b>filter</b> <Code>--filter</Code> picks members for a command, <Code>-r</Code> runs it
          in all of them
        </li>
        <li>
          <b>dlx</b> runs a package without installing it, like <code>npx</code>. <b>exec</b> runs a
          binary that is already installed in the project
        </li>
      </ul>

      <H>Why better than npm</H>

      <ul>
        <li>
          <b>Disk</b> one copy of each version for all projects, not one per project
        </li>
        <li>
          <b>Speed</b> links instead of copies, usually faster, most of all with a warm store
        </li>
        <li>
          <b>Strict</b> only declared dependencies are reachable, so a missing declaration fails
          early, not on another machine
        </li>
        <li>
          <b>Monorepos</b> workspaces, filters, catalogs and the workspace protocol are built in
        </li>
        <li>
          <b>Safer</b> since v10 the install scripts of dependencies do not run unless allowed in{" "}
          <code>onlyBuiltDependencies</code> (<Code>pnpm approve-builds</Code>)
        </li>
      </ul>

      <H>Commands</H>

      <Code block bash>{`
        pnpm install                    # or pnpm i
        pnpm install --frozen-lockfile  # CI, fails if the lockfile does not match package.json
        pnpm add react                  # dependency
        pnpm add -D vitest              # devDependency
        pnpm add -w typescript          # to the workspace root
        pnpm remove react               # uninstall and drop from package.json
        pnpm update --latest -i         # interactive, ignores the ranges
        pnpm outdated                   # list packages with a newer version available

        pnpm run build                  # or pnpm build
        pnpm exec tsc --noEmit          # binary from node_modules
        pnpm dlx create-vite            # run without installing

        pnpm why react                  # who needs it, in which version
        pnpm ls --depth 0               # installed packages, top level only
        pnpm dedupe                     # merge duplicate versions in the lockfile

        pnpm -r run build               # all members
        pnpm --filter @scope/app run dev  # one member, by package name
        pnpm --filter ./apps/* run build  # members matched by folder

        pnpm store path                 # where the global store lives
        pnpm store prune                # delete unused packages from the store
        pnpm import                     # create pnpm-lock.yaml from package-lock.json
        pnpm self-update                # upgrade pnpm itself
      `}</Code>

      <H>Workspace</H>

      <Code block>{`
        # pnpm-workspace.yaml
        # folders with members, every one with a package.json is a member
        packages:
          - packages/*
          - apps/*

        # versions defined once for all members
        catalog:
          react: ^19.0.0

        # package.json of a member
        "dependencies": {
          # takes the version from the catalog above
          "react": "catalog:",
          # local member, linked from the repo instead of downloaded
          "@scope/lib": "workspace:*"
        }
      `}</Code>

      <H>Gotchas</H>

      <ul>
        <li>
          A library declared in the <b>root</b> <code>package.json</code> is still reachable from
          every member, because the lookup walks up to the root <code>node_modules</code>. Strict
          only for libraries declared in a sibling member
        </li>
        <li>
          <Code>pnpm add</Code> in the root of a workspace asks for <Code>-w</Code>
        </li>
        <li>
          Pin the version with the <code>packageManager</code> field, for example{" "}
          <Code>"packageManager": "pnpm@10.33.0"</Code>, Corepack uses it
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
