import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Not found',
  robots: { index: false },
};

const LINK =
  'text-[#8fb4ff] underline decoration-white/25 underline-offset-4 hover:decoration-current';

/** Any address that leads nowhere — answered in the terminal's own voice. */
export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center bg-[#05060a] px-6 font-mono text-[#d7e0f2]">
      <div className="w-full max-w-xl text-sm leading-7 sm:text-base">
        <p>
          <span className="text-[#8fb4ff]">shubham@workspace ~ % </span>cd that-page
        </p>
        <h1 className="text-[#ff8f8f]">cd: no such file or directory (404)</h1>
        <p className="mt-4 text-[#7f8db0]">There are only two rooms here:</p>
        <p>
          <Link href="/" className={LINK}>
            ~/workspace
          </Link>
          <span className="text-[#7f8db0]"> the desk, the terminal, the rain</span>
        </p>
        <p>
          <Link href="/resume" className={LINK}>
            ~/resume
          </Link>
          <span className="text-[#7f8db0]"> everything on one plain page</span>
        </p>
      </div>
    </main>
  );
}
