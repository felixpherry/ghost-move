import Image from 'next/image';
import Link from 'next/link';
import { Button } from './ui/button';

export default function Navbar() {
  return (
    <div className='flex items-center justify-between px-32 py-3 border-b border-border'>
      <Link href='/' className='flex items-center gap-2'>
        <Image src='/logo.svg' alt='logo' width={64} height={64} />
        <span className='text-base font-medium'>
          Ghost
          <span className='text-primary'>Move</span>
        </span>
      </Link>
      <div className='flex items-center gap-2'>
        <Button>Sign In</Button>
        <Button variant='outline'>Register</Button>
      </div>
    </div>
  );
}
