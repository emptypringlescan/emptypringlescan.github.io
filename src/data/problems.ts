export interface Problem {
  title: string;
  url: string;
  /** Optional: where it was used, e.g. the contest name and year. */
  source?: string;
}

// Shown on the Less Serious Stuff page, in this order. Add one line per problem:
//   { title: 'Problem name', url: 'https://...', source: 'Contest 2026' },
export const problems: Problem[] = [
  { title: 'Lemon', url:'https://codebreaker.xyz/problem/lemon', source:'NOI 2026 Finals P5'},
  { title: 'Troublesome Trip', url:'https://tlx.toki.id/problems/seatst-2026/2C', source:'SEATST 2026 Day 2 P3'},
  { title: 'Mononono', url:'https://codebreaker.xyz/problem/mononono', source:'Dec Course 2023 BAPS'},
  { title: 'Reveille', url:'https://codebreaker.xyz/problem/reveille', source:'Singapore Informatics League 2026 Finals'}
];
