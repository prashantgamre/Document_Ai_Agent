import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Sparkles, Wand2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const formSchema = z.object({
  prompt: z.string().min(10, { message: 'Please describe the document you want to create in a bit more detail.' }),
});

type FormValues = z.infer<typeof formSchema>;

interface InitialViewProps {
  onSubmit: (prompt: string) => void;
}

const examplePrompts = [
  "Make an invoice for 2 laptops at ₹50,000 each for ABC Ltd.",
  "Write a resume for a data scientist with 3 years of experience.",
  "Create a LinkedIn post announcing our new product launch.",
  "Draft a purchase order for 20 chairs to XYZ Furniture.",
];

export function InitialView({ onSubmit }: InitialViewProps) {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { prompt: '' },
  });

  const handleFormSubmit = (values: FormValues) => {
    onSubmit(values.prompt);
  };
  
  const handleExampleClick = (example: string) => {
    form.setValue('prompt', example);
  };

  return (
    <div className="text-center animate-in fade-in-50">
      <div className="inline-block bg-primary/10 p-4 rounded-full mb-4">
        <Sparkles className="h-10 w-10 text-primary" />
      </div>
      <h1 className="font-headline text-5xl font-bold">Welcome to DocuDraft AI</h1>
      <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
        Simply describe the document you need, and our AI will draft it for you. From invoices to social media posts, let's get started.
      </p>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleFormSubmit)} className="mt-8 space-y-6">
          <FormField
            control={form.control}
            name="prompt"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Textarea
                    placeholder="e.g., 'Create a cover letter for a software engineer role at Google...'"
                    className="min-h-[120px] text-base resize-none shadow-lg"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" size="lg" className="w-full md:w-auto">
            <Wand2 className="mr-2 h-5 w-5" />
            Generate Document
          </Button>
        </form>
      </Form>
      
      <div className="mt-8">
        <p className="text-sm text-muted-foreground mb-2">Or try one of these examples:</p>
        <div className="flex flex-wrap justify-center gap-2">
          {examplePrompts.map((example, i) => (
            <Badge 
              key={i} 
              variant="secondary" 
              className="cursor-pointer hover:bg-muted"
              onClick={() => handleExampleClick(example)}
            >
              {example}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}
