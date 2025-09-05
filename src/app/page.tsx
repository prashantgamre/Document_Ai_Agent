'use client';

import * as React from 'react';
import { identifyDocumentType } from '@/ai/flows/identify-document-type';
import { askFollowUpQuestions } from '@/ai/flows/ask-follow-up-questions';
import { generateDocument } from '@/ai/flows/generate-document-flow';
import { useToast } from '@/hooks/use-toast';
import { Logo } from '@/components/icons/logo';
import { InitialView } from '@/components/docudraft/initial-view';
import { LoadingView } from '@/components/docudraft/loading-view';
import { FollowUpView } from '@/components/docudraft/follow-up-view';
import { ResultView } from '@/components/docudraft/result-view';
import { ErrorView } from '@/components/docudraft/error-view';

export type AppState =
  | { name: 'idle' }
  | { name: 'loading'; message: string }
  | {
      name: 'follow_up';
      documentType: string;
      questions: string[];
      initialPrompt: string;
    }
  | { name: 'result'; data: Record<string, any>; documentType: string }
  | { name: 'error'; message: string };

export default function Home() {
  const [state, setState] = React.useState<AppState>({ name: 'idle' });
  const { toast } = useToast();

  const processError = (error: any, prefix: string) => {
    console.error('Error during AI processing:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    setState({ name: 'error', message: `${prefix} ${errorMessage}` });
    toast({
      variant: 'destructive',
      title: 'Error',
      description: 'Could not process your request. Please try again.',
    });
  };

  const handleInitialSubmit = React.useCallback(async (prompt: string) => {
    setState({ name: 'loading', message: 'Analyzing your request...' });
    try {
      const { documentType } = await identifyDocumentType({ userInput: prompt });
      
      setState({ name: 'loading', message: `Identified: ${documentType}. Asking clarifying questions...` });

      const { followUpQuestions } = await askFollowUpQuestions({
        documentType,
        initialDetails: { userRequest: prompt },
      });

      if (followUpQuestions && followUpQuestions.length > 0) {
        setState({
          name: 'follow_up',
          documentType,
          questions: followUpQuestions,
          initialPrompt: prompt,
        });
      } else {
        setState({ name: 'loading', message: 'Generating your document...' });
        try {
          const { documentData } = await generateDocument({
            documentType,
            details: { userRequest: prompt },
          });
          setState({ name: 'result', data: documentData, documentType });
        } catch (genError) {
          processError(genError, 'Failed to generate your document.');
        }
      }
    } catch (error) {
      processError(error, 'Failed to process your request.');
    }
  }, [toast]);

  const handleFollowUpSubmit = React.useCallback(
    async (answers: Record<string, string>, initialPrompt: string, documentType: string) => {
      setState({ name: 'loading', message: 'Drafting your document...' });

      const allDetails = {
        initialRequest: initialPrompt,
        ...answers,
      };

      try {
        const { documentData } = await generateDocument({ documentType, details: allDetails });
        setState({ name: 'result', data: documentData, documentType });
      } catch (error) {
        processError(error, 'Failed to create your document.');
      }
    },
    []
  );

  const handleStartOver = React.useCallback(() => {
    setState({ name: 'idle' });
  }, []);

  const renderContent = () => {
    switch (state.name) {
      case 'idle':
        return <InitialView onSubmit={handleInitialSubmit} />;
      case 'loading':
        return <LoadingView message={state.message} />;
      case 'follow_up':
        return (
          <FollowUpView
            documentType={state.documentType}
            questions={state.questions}
            initialPrompt={state.initialPrompt}
            onSubmit={handleFollowUpSubmit}
            onStartOver={handleStartOver}
          />
        );
      case 'result':
        return (
          <ResultView
            data={state.data}
            documentType={state.documentType}
            onStartOver={handleStartOver}
          />
        );
      case 'error':
        return <ErrorView message={state.message} onStartOver={handleStartOver} />;
      default:
        return <InitialView onSubmit={handleInitialSubmit} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="p-4 border-b border-border/50">
        <div className="container mx-auto flex items-center justify-between">
          <Logo />
        </div>
      </header>
      <main className="flex-grow flex items-center justify-center p-4">
        <div className="w-full max-w-3xl mx-auto">
          {renderContent()}
        </div>
      </main>
      <footer className="p-4 text-center text-sm text-muted-foreground">
        <p>Powered by AI. Generated content may require review.</p>
      </footer>
    </div>
  );
}
