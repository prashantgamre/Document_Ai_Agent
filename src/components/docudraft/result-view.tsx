import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Clipboard, FileCheck2, RefreshCw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ResultViewProps {
  data: Record<string, any>;
  documentType: string;
  onStartOver: () => void;
}

export function ResultView({ data, documentType, onStartOver }: ResultViewProps) {
  const { toast } = useToast();
  const [copied, setCopied] = React.useState(false);

  const jsonString = JSON.stringify(data, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonString).then(() => {
      setCopied(true);
      toast({
        title: 'Copied to clipboard!',
        description: 'The document data has been copied successfully.',
      });
      setTimeout(() => setCopied(false), 2000);
    }).catch(err => {
      console.error('Failed to copy text: ', err);
      toast({
        variant: 'destructive',
        title: 'Copy failed',
        description: 'Could not copy data to clipboard.',
      });
    });
  };

  return (
    <Card className="w-full shadow-2xl animate-in fade-in-50 zoom-in-95">
      <CardHeader>
        <div className="flex items-center space-x-4">
            <div className="p-3 bg-accent/10 rounded-full">
                <FileCheck2 className="h-8 w-8 text-accent" />
            </div>
            <div>
                <CardTitle className="font-headline text-3xl">Your {documentType} is ready!</CardTitle>
                <CardDescription>Here is the structured data for your document.</CardDescription>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="relative rounded-md bg-secondary/50 p-4 max-h-[400px] overflow-auto">
          <Button
            size="icon"
            variant="ghost"
            className="absolute top-2 right-2 h-8 w-8"
            onClick={handleCopy}
          >
            {copied ? <Check className="h-4 w-4 text-green-500" /> : <Clipboard className="h-4 w-4" />}
            <span className="sr-only">Copy JSON</span>
          </Button>
          <pre className="text-sm text-secondary-foreground whitespace-pre-wrap">
            <code>{jsonString}</code>
          </pre>
        </div>
      </CardContent>
      <CardFooter className="flex justify-end gap-2">
        <Button onClick={onStartOver} variant="outline">
          <RefreshCw className="mr-2 h-4 w-4" />
          Create Another Document
        </Button>
      </CardFooter>
    </Card>
  );
}
