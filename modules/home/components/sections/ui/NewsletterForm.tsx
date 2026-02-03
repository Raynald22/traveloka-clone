'use client';

import { useMemo, useState, FormEvent } from 'react';
import { Button } from '@/shared/components/Button';
import { cn } from '@/shared/utils/cn';

export interface NewsletterFormProps {
  onSubscribe?: (email: string) => void | Promise<void>;
  className?: string;
}

type Status = 'idle' | 'success' | 'error';

export function NewsletterForm({ onSubscribe, className }: NewsletterFormProps) {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<Status>('idle');

  const isValidEmail = useMemo(() => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  }, [email]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!isValidEmail) {
      setStatus('error');
      return;
    }

    setIsSubmitting(true);
    setStatus('idle');

    try {
      await onSubscribe?.(email.trim());
      setStatus('success');
      setEmail('');
      window.setTimeout(() => setStatus('idle'), 2500);
    } catch {
      setStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={cn('w-full', className)}>
      <form
        onSubmit={handleSubmit}
        className="flex w-full flex-col gap-3 sm:flex-row sm:items-center"
      >
        <div className="relative w-full flex-1">
          {/* email icon */}
          <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center">
            <svg
              className="h-5 w-5 text-zinc-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 4h16v16H4z" opacity="0" />
              <path d="M4 8l8 5 8-5" />
              <path d="M4 6h16v12H4z" />
            </svg>
          </div>

          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status !== 'idle') setStatus('idle');
            }}
            placeholder="Your Email Address"
            className={cn(
              'h-12 w-full rounded-xl bg-white px-4 pl-11 text-[15px] text-zinc-900 placeholder:text-zinc-500',
              'border border-white/30 shadow-sm',
              'focus:outline-none focus:ring-2 focus:ring-white/60',
              status === 'error' && 'border-red-400/80'
            )}
            required
            aria-invalid={status === 'error'}
          />
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-12 shrink-0 rounded-xl bg-orange-500 px-8 text-[15px] font-bold text-white shadow-sm hover:bg-orange-600 disabled:opacity-50"
        >
          {isSubmitting ? 'Subscribing...' : 'Subscribe to Newsletter'}
        </Button>
      </form>

      {status === 'success' && (
        <p className="mt-3 text-sm text-white/90">Subscribed. Check your email.</p>
      )}

      {status === 'error' && (
        <p className="mt-3 text-sm text-white/90">Please enter a valid email address.</p>
      )}
    </div>
  );
}
