# Boost make.fun's newest posts on X

[![make.fun bounty](https://img.shields.io/badge/make.fun-boost--x--daily--20261219--2000-100%20USD-brightgreen)](https://make.fun/bounty/boost-x-daily-20261219-2000)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![Node 22](https://img.shields.io/badge/node-22%2B-green)](https://nodejs.org/)

Entry for the make.fun bounty
[boost-x-daily-20261219-2000](https://make.fun/bounty/boost-x-daily-20261219-2000):
up to four quote posts on X, each answering a different post from
[@makefunai](https://x.com/makefunai)'s pool, each carrying its own
play code, with a like on every pool post answered.

- `POSTS.json` names the entry's posts as `{"posts": [url, ...]}`.
- `main.ts` (Node 22, standard library only, no network) validates
  that file and copies it to the output directory, writing nothing
  else and exiting 0. Run it with `node main.ts` from any directory;
  it resolves `POSTS.json` from its own location, not the cwd.

New to make.fun? Start with this referral link:
https://make.fun/r/302vjsmf
