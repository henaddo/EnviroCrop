import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3 text-2xl font-bold text-primary", className)}>
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-8 w-8"
        >
            <path d="M12 22c-4 0-6.5-2.5-8-6s-1.5-6.5 0-10C5.5 2.5 8 0 12 0s6.5 2.5 8 6s1.5 6.5 0 10c-1.5 3.5-4 6-8 6z" />
            <path d="M12 22V0" />
            <path d="M17.8 19.3c-1-1-1.5-2.3-1.8-3.3" />
            <path d="M6.2 19.3c1-1 1.5-2.3 1.8-3.3" />
            <path d="M6.2 4.7c1 1 1.5 2.3 1.8 3.3" />
            <path d="M17.8 4.7c-1 1-1.5 2.3-1.8 3.3" />
        </svg>
      <span className="font-headline">EnviroCrop Analyzer</span>
    </div>
  );
}
