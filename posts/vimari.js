"use client";

import { Code, H, Lnk, jsxToStr } from "/components/post/reExport";

const postObj = {
  title: "vimari",
  date: "2026.12.08",
  tags: ["tools", "safari", "vim", "browser"],
  imgUrl: "https://antonarbus.com/imgs/xxx.png",
  desc: "Vimari Safari extension with vim-like keybindings: how to temporarily disable it or exclude some sites",
  body: (
    <>
      <p>
        <Lnk path="https://github.com/televator-apps/vimari">Vimari</Lnk> is a Safari extension
        that adds vim-like keyboard navigation to the browser: scroll with <Code>j</Code>/
        <Code>k</Code>, open links by hints with <Code>f</Code>, switch tabs and so on.
      </p>

      <H>Disable it for a while</H>

      <p>
        Insert mode: press <Code>i</Code> and all Vimari keys are ignored. <Code>Esc</Code> or{" "}
        <Code>Ctrl+[</Code> returns to normal mode. Handy for web apps with their own shortcuts.
      </p>

      <p>
        Fully off: Safari → Settings → Extensions → untick <Code>Vimari</Code>. Tick it again to
        bring it back.
      </p>

      <H>Disable it on some sites</H>

      <p>
        In the Vimari settings (toolbar button) fill the <Code>Excluded URLs</Code> field with a
        comma-separated list of sites, for example <Code>github.com, figma.com</Code>.
      </p>

      <H>Cheatsheet</H>

      <p>In-page navigation</p>

      <Code block>{`
        f      toggle links (hints)
        F      toggle links, open in new tab
        j / k  scroll down / up
        h / l  scroll left / right
        d / u  scroll down / up half page
        gg     top of page
        G      bottom of page
        gi     first input
      `}</Code>

      <p>Page and tab navigation</p>

      <Code block>{`
        H / L  history back / forward
        r      reload
        w      next tab
        q      previous tab
        x      close current tab
        t      new tab
      `}</Code>

      <p>Modes (v2.1+)</p>

      <Code block>{`
        i             insert mode, Vimari keys off
        Esc / Ctrl+[  normal mode
      `}</Code>

      <H>Docs</H>

      <p>
        Keybindings, settings and install instructions are in the GitHub repo:{" "}
        <Lnk path="https://github.com/televator-apps/vimari">
          github.com/televator-apps/vimari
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
