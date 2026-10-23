export type Reading = {
  title: string;
  author: string;
  url: string;
  date: Date;      // publication date
  source?: string; // e.g. 'LessWrong'
};

// Newest first.
export const readings: Reading[] = [
  {
    title: 'I Did This Without Your Knowledge',
    author: 'joec',
    url: 'https://www.lesswrong.com/posts/3375SZNGA5dKHQMie/i-did-this-without-your-knowledge',
    date: new Date('10/17/2026'),
    source: 'LessWrong',
  },
];
