import AsciiBackground from "../AsciiBackground";
import { readings, Reading } from './readings';

function formatDate(date: Date) {
  return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

function ReadingItem({ reading }: { reading: Reading }) {
  return (
    <a
      href={reading.url}
      target='_blank'
      rel='noopener noreferrer'
      className='relative flex w-full max-w-2xl items-center p-4 min-w-[300px] transition-colors duration-200 hover:bg-gray-50 border-b border-gray-200 last:border-b-0'
    >
      <div className='flex-1 text-left'>
        <div className='text-xl mb-1'>
          {reading.title}
        </div>
        <p className='text-sm text-gray-600'>
          {formatDate(reading.date)}{reading.dateNote && <>{' '}{reading.dateNote}</>} | {reading.author}
        </p>
      </div>
    </a>
  );
}

export default function Readings() {
  return (
    <div className='min-h-screen text-center text-black overflow-y-auto'>
      <AsciiBackground />
      <div className='relative z-10 flex flex-col items-center min-h-screen'>
        <div className='w-full max-w-2xl bg-white min-h-screen p-5 md:p-20'>
          <h1 className='text-5xl'>Selected Readings</h1>
          <div>
            <span className='underline'><a href='/'>Return to Home</a></span>
          </div>
          <br />
          <div className='w-full'>
            {readings.map((reading) => (
              <ReadingItem reading={reading} key={reading.url} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
