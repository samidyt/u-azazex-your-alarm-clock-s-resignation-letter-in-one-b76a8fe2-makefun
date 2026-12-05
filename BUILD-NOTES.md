# Build notes — Your Alarm Clock's Resignation Letter, In One Line

- Bounty: https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2
- Prize: $2, 10 paid places. Deadline: Sun 06 Dec 2026 22:50 WIB.
- Opens: Sat 05 Dec 2026 23:50 WIB. Repo created after opening (kit rule:
  repo_created_after_open), so the GitHub repo was created once the bounty
  opened; the entry was drafted and verified locally first.
- Kit tarball sha256: c9539da9d935207a3121aac2608426c5c468cceb34b4611ddd3c85f0c87b3cb5
- kit.json bundle_sha256: 2db7d5d659b900c9690e40285719fe63b1db01596532c4c03c0982f9574653a1
- RULES.txt read in full before building. Server grades (no local grader
  exists for this bounty; the sealed scorer gates 1–199 chars).

## Drafting passes (entrypoint main.ts)

- Pass 1 (197 chars): "Please accept my resignation, effective tonight,
  after six years of faithful service and 2,147 snoozes. The rooster next
  door has agreed to take over; he has never once asked for nine more
  minutes." Verified: exit 0, 197 chars, 0 newlines, entry.txt sha256
  ccd87130b9e6f9a497911e919140c04a405ed282b2b1824e9c131ec7cbee9b76.
- Pass 2 (genuine revision, 188 chars): "Please accept my resignation,
  effective 6:00 a.m. tomorrow, after six years and 2,147 snoozes. The
  rooster next door has agreed to take over; he has never once asked for
  nine more minutes." The last day is now clock-specific — the clock works
  its notice period to the minute, resigning effective at the very hour it
  would next ring — and "six years of faithful service" tightened to "six
  years", saving 9 characters while keeping tenure + grievance count.

## Verification

- Ran `node main.ts` twice locally after the final revision with
  MAKEFUN_OUTPUT_DIR outside the repo: both exit 0, zero stderr,
  byte-identical entry.txt (sha256
  98ec9e219cf88647c9a41c04e4d960cfe5031ef2242db9c63f2c3b3f8284256d).
- entry.txt: 188 chars / 188 bytes, 0 newlines, single line, valid UTF-8,
  not only whitespace — passes the gate (1–199 chars).
- Tarball check: downloaded the HEAD commit tarball via gh api, ran its
  main.ts — exit 0, entry.txt sha256 identical to the local verification.
- README at HEAD carries all three exact badge lines (competition + rank +
  reward for slug u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2,
  user samidyt) — verified via gh api.
- LICENSE (MIT) present at HEAD; repo is public.
