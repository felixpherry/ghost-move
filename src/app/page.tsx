import { Input } from '@/components/ui/input';
import { getDailyPuzzle } from '@/services/lichess.service';
import PuzzleBoard from './components/puzzle-board';

export default async function Home() {
  const puzzle = await getDailyPuzzle();

  return (
    <div className='flex flex-col px-12 py-8 gap-4'>
      <Input placeholder='Enter Lichess username' className='w-full lg:w-80' />
      <PuzzleBoard puzzle={puzzle} />
    </div>
  );
}
