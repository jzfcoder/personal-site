export type Reading = {
  title: string;
  author: string;
  url: string;
  date: Date;      // publication date
  source?: string; // e.g. 'LessWrong'
  dateNote?: string; // shown after the date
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
  {
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    url: 'https://www.goodreads.com/book/show/54493401-project-hail-mary',
    date: new Date('06/01/2022'),
    dateNote: '(before it was cool)',
    source: 'Book',
  },
];
