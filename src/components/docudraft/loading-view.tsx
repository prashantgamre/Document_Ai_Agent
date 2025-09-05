import * as React from 'react';

function LoadingSpinner() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="animate-spin h-8 w-8 text-primary"
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  );
}

interface LoadingViewProps {
  message: string;
}

export function LoadingView({ message }: LoadingViewProps) {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 p-8 min-h-[300px] animate-in fade-in-50">
      <LoadingSpinner />
      <p className="text-lg font-medium text-muted-foreground">{message}</p>
    </div>
  );
}
