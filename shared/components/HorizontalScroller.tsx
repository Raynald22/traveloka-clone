'use client';

import React from 'react';

export function HorizontalScroller({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      role="list"
      className={`flex gap-4 overflow-x-auto py-2 ${className ?? ''}`}
      style={{ WebkitOverflowScrolling: 'touch' }}
    >
      {children}
    </div>
  );
}