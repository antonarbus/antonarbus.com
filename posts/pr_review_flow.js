"use client";

import { Code, H, Lnk, jsxToStr } from "/components/post/reExport";

const postObj = {
  title: "pr review flow in terminal",
  date: "2026.12.06",
  tags: ["tools", "terminal", "git", "github"],
  imgUrl: "https://antonarbus.com/imgs/xxx.png",
  desc: "Reviewing GitHub pull requests without VS Code: gh-dash as the inbox, lazygit for the diff, nvim for the code, octo.nvim for line comments and the review",
  body: (
    <>
      <p>
        A plain terminal alternative to the VS Code GitHub Pull Requests extension. Each tool does
        one job and every step is a key press, no custom scripts. See the <code>gh dash</code> and{" "}
        <code>lazygit</code> posts for the details of the tools.
      </p>

      <H>The tools</H>

      <ul>
        <li>
          <b>gh-dash</b> is the inbox. It shows my PRs and the PRs where I am asked to review, and
          that is all
        </li>
        <li>
          <b>lazygit</b> is where the diff is read, in its own terminal tab
        </li>
        <li>
          <b>nvim</b> is where the real code is read and fixed, opened from lazygit with{" "}
          <Code>e</Code>
        </li>
        <li>
          <b>octo.nvim</b> is where the review is written: inline comments on the lines, then
          submit. See the <code>octo.nvim</code> post for the keys
        </li>
        <li>
          <b>browser</b> is the fallback, and the place to check the pending review before
          submitting
        </li>
      </ul>

      <H>Flow</H>

      <ol>
        <li>
          <b>Find the PR.</b> In the <code>gh dash</code> / <code>ghd</code> tab pick a PR under{" "}
          <b>Needs My Review</b>. Read the description in the preview pane, <Code>e</Code> shows the
          full text, <Code>]</Code> switches the preview tabs. <Code>o</Code> opens the PR in the
          browser, <Code>Y</Code> copies the link
        </li>
        <li>
          <b>Check the branch out.</b> <Code>C</Code> / <Code>Space</Code> in gh-dash, it is a plain{" "}
          <Code>gh pr checkout</Code> into the local clone
        </li>
        <li>
          <b>Open lazygit</b> in that repo, in another tab (<Code>lazygit</Code> / <Code>lg</Code> in the repo folder).
          It shows the checked out PR branch
        </li>
        <li>
          <b>Show the diff against main.</b> The Files panel stays empty here, it only shows
          uncommitted changes and the PR is already committed. Instead: press <Code>3</Code> for the
