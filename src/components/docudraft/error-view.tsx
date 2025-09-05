import * as React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface ErrorViewProps {
  message: string;
  onStartOver: () => void;
}

export function ErrorView({ message, onStartOver }: ErrorViewProps) {
  return (
    <Card className="w-full text-center shadow-2xl animate-in fade-in-50 zoom-in-95">
      <CardHeader>
        <div className="mx-auto bg-destructive/10 rounded-full p-3 w-fit">
          <AlertCircle className="h-10 w-10 text-destructive" />
        </div>
        <CardTitle className="font-headline text-3xl mt-4">An Error Occurred</CardTitle>
        <CardDescription>{message}</CardDescription>
      </CardHeader>
      <CardContent>
        <Button onClick={onStartOver} size="lg" variant="destructive">
          <RefreshCw className="mr-2 h-4 w-4" />
          Try Again
        </Button>
      </CardContent>
    </Card>
  );
}
