"use client";

import { Code, H, Lnk, jsxToStr } from "/components/post/reExport";

const postObj = {
  title: "glob",
  date: "2026.11.29",
  tags: ["tools", "basics"],
  imgUrl: "https://antonarbus.com/imgs/xxx.png",
  desc: "Glob patterns cheatsheet: *, **, ?, [], {}, !",
  body: (
    <>
      <H>What it is</H>

      <p>
        Glob is a small pattern language to pick <b>files by their path</b>.
      </p>

      <p>
        It is <b>not a regexp</b>, a different and much simpler language. In a glob <Code>.</Code>{" "}
        is just a dot and <Code>*</Code> is "any characters in a name", in a regexp <Code>*</Code>{" "}
        repeats the previous thing. The glob <Code>*.ts</Code> is like the regexp{" "}
        <Code>^[^/]*[.]ts$</Code>.
      </p>

      <H>Where it is used</H>

      <ul>
        <li>
          shell and CLI tools: <Code>ls *.ts</Code>, <code>find -name '*.ts'</code>
        </li>
        <li>
          <code>.gitignore</code>: <Code>*.log</Code>, <Code>dist/</Code>
        </li>
        <li>
          configs: <code>tsconfig.json</code> <code>include</code>, vitest, Storybook,{" "}
          <code>pnpm-workspace.yaml</code>, GitHub Actions <code>paths</code>
        </li>
      </ul>

      <H>Who does the matching</H>

      <p>
        There is no single glob standard, support of <Code>**</Code>, <Code>{"{a,b}"}</Code> and{" "}
        <Code>@(a|b)</Code> differs per tool.
      </p>

      <ul>
        <li>
          <b>Shell</b> (bash, zsh) expands an unquoted pattern itself, before the command starts
        </li>
        <li>
          <b>Other programs</b> get a quoted pattern or a config file glob as text and match it
          themselves: <code>find</code>, git, Python, Node 22+ (<Code>fs.globSync</Code>), JS
          packages like fast-glob, micromatch, picomatch
        </li>
      </ul>

      <H>Syntax</H>

      <ul>
        <li>
          <Code>*</Code> any characters inside <b>one</b> path segment, never a <Code>/</Code>
        </li>
        <li>
          <Code>**</Code> any number of folders, also zero. Works only as a whole segment, in{" "}
          <Code>a**b</Code> it is the same as <Code>*</Code>
        </li>
        <li>
          <Code>?</Code> exactly one character
        </li>
        <li>
          <Code>[abc]</Code> <Code>[a-z]</Code> one character from the set, <Code>[!abc]</Code> not
          from the set
        </li>
        <li>
          <Code>{"{ts,tsx}"}</Code> alternatives
        </li>
        <li>
          <Code>@(ts|tsx)</Code> extglob, one of the options. Also <Code>!(x)</Code>,{" "}
          <Code>+(x)</Code>, <Code>*(x)</Code>, <Code>?(x)</Code>. Not every tool has it
        </li>
        <li>
          <Code>!pattern</Code> at the start negates, in <code>.gitignore</code> and some tools
        </li>
      </ul>

      <H>Examples</H>

      <Code block>{`
        *.ts                      # ts files in the current folder only
        **/*.ts                   # ts files in any folder, current one too
        src/**/*.ts               # ts files at any depth under src
        packages/*/src            # src of each package, exactly one folder between
        **/src/**/*.stories.@(ts|tsx)
        *.{unit,browser}.test.ts  # two kinds of test files

        dist                      # tsconfig exclude: only the dist next to tsconfig
        **/dist                   # dist at any depth, top level one too
      `}</Code>

      <H>Gotchas</H>

      <ul>
        <li>
          <Code>*</Code> and <Code>**</Code> skip names that start with a dot (
          <code>.storybook</code>, <code>.env</code>) in the shell and in most libs, unless a{" "}
          <code>dot</code> option is on
        </li>
        <li>
          The shell expands an unquoted glob before the command starts. Quote it when the tool must
          do the matching, <Code>{'eslint "src/**/*.ts"'}</Code>
        </li>
        <li>
          zsh fails with <code>no matches found</code> if an unquoted glob matches nothing, bash
          passes it as is
        </li>
        <li>
          <Code>**</Code> works in zsh out of the box, in bash 4+ after{" "}
          <Code>shopt -s globstar</Code>, the macOS bash 3.2 does not have it
        </li>
        <li>
          A glob is relative to something: the tsconfig file, the tool config, the current folder.
          Check what
        </li>
      </ul>

      <p>
        Details of the syntax in{" "}
        <Lnk path="https://github.com/mrmlnc/fast-glob#pattern-syntax">fast-glob</Lnk>.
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
