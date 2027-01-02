export interface Problem {
  title: string;
  url: string;
  /** Optional: where it was used, e.g. the contest name and year. */
  source?: string;
  /** Shown when the problem's dropdown is opened. */
  description?: string;
}

// Shown on the Less Serious Stuff page, in this order. Add one line per problem:
//   { title: 'Problem name', url: 'https://...', source: 'Contest 2026', description: `A brief description.` },
export const problems: Problem[] = [
  { title: 'Lemon', url:'https://codebreaker.xyz/problem/lemon', source:'NOI 2026 Finals P5',
    description: `One of my best problems, a rare communication problem in NOI.\
    After my IOI25 experience, I thought about how few non-batch problems NOI has, so I was determined to set one myself.\
    I came up with the premise right after returning to SG, based on the quote "when life gives you lemons".\
    Interestingly I spent 3 months optimising the solution with zyq69, but somebody in China still found a better one.` },
  { title: 'Troublesome Trip', url:'https://tlx.toki.id/problems/seatst-2026/2C', source:'SEATST 2026 Day 2 P3',
    description: `I came up with this problem all the way back in 2023!
    When I first found a subquadratic solution I started prancing around and sent it to EGOI. Unfortunately it was rejected because I was still in high school.\
    I later optimised the sqrt solution to almost linear, which you may notice from the problem constraints.\
    Honestly I think it might be possible to answer Q queries in subquadratic time if you combine the sqrt observation with the intended solution.` },
  { title: 'Mononono', url:'https://codebreaker.xyz/problem/mononono', source:'Dec Course 2023 BAPS',
    description: `My first published problem. I actually only solved up to the log solution, the intended inv ack solution was provided by sheep.\
    It ended up being a really cool problem, but turns out there was a very similar problem on Codebreaker called queuestack, by lida, oolimry and cstuart.\
    However the intended solution for queuestack was log^2, so I guess this can be considered queuestack_ex?` },
  { title: 'Reveille', url:'https://codebreaker.xyz/problem/reveille', source:'Singapore Informatics League 2026 Finals',
    description: `Setting for SIL made me realise how difficult it is to set good easy problems. This is a rare NS-inspired problem \
    (there isn't much interesting stuff in NS). I like it because it seems so simple yet requires an annoying amount of meticulousness to work out the details.\
    As a result even seasoned competitive programmers can fakesolve quite easily.` },
  { title: 'Akari 313', url:'https://dailyakari.com/archive/313', source: 'Daily akari',
    description: `Akari.`}
];
