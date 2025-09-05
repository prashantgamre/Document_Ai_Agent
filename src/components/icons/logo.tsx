import { FileSignature } from 'lucide-react';
import * as React from 'react';

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <FileSignature className="h-8 w-8 text-primary" />
      <span className="font-headline text-2xl font-bold text-foreground">
        DocuDraft AI
      </span>
    </div>
  );
}
