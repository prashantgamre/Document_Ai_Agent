import * as React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { toCamelCase } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Send } from 'lucide-react';

interface FollowUpViewProps {
  documentType: string;
  questions: string[];
  initialPrompt: string;
  onSubmit: (answers: Record<string, string>, initialPrompt: string, documentType: string) => void;
  onStartOver: () => void;
}

export function FollowUpView({ documentType, questions, initialPrompt, onSubmit, onStartOver }: FollowUpViewProps) {
  const formSchema = React.useMemo(() => {
    const shape: Record<string, z.ZodString> = {};
    questions.forEach(q => {
      shape[toCamelCase(q)] = z.string().min(1, { message: 'This field is required.' });
    });
    return z.object(shape);
  }, [questions]);

  type FormValues = z.infer<typeof formSchema>;

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: Object.fromEntries(questions.map(q => [toCamelCase(q), '']))
  });

  const handleFormSubmit = (values: FormValues) => {
    onSubmit(values, initialPrompt, documentType);
  };

  return (
    <Card className="w-full shadow-2xl animate-in fade-in-50 slide-in-from-bottom-10">
      <CardHeader>
        <CardTitle className="font-headline text-3xl">Just a few more details for your {documentType}</CardTitle>
        <CardDescription>Please provide the following information to complete your document.</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleFormSubmit)}>
          <CardContent className="space-y-6">
            {questions.map((question) => {
              const fieldName = toCamelCase(question) as keyof FormValues;
              return (
                <FormField
                  key={fieldName as string}
                  control={form.control}
                  name={fieldName}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{question}</FormLabel>
                      <FormControl>
                        <Input placeholder={`Enter ${question.toLowerCase()}`} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              );
            })}
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button type="button" variant="outline" onClick={onStartOver}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
            <Button type="submit" size="lg" className="bg-accent hover:bg-accent/90">
              Create Document
              <Send className="ml-2 h-4 w-4" />
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
