'use server';

/**
 * @fileOverview Identifies the type of document requested by the user.
 *
 * - identifyDocumentType - A function that takes user input and returns the identified document type.
 * - IdentifyDocumentTypeInput - The input type for the identifyDocumentType function.
 * - IdentifyDocumentTypeOutput - The return type for the identifyDocumentType function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const IdentifyDocumentTypeInputSchema = z.object({
  userInput: z.string().describe('The user input requesting a document.'),
});
export type IdentifyDocumentTypeInput = z.infer<typeof IdentifyDocumentTypeInputSchema>;

const IdentifyDocumentTypeOutputSchema = z.object({
  documentType: z.string().describe('The identified type of document (e.g., Invoice, Resume, Cover Letter).'),
});
export type IdentifyDocumentTypeOutput = z.infer<typeof IdentifyDocumentTypeOutputSchema>;

export async function identifyDocumentType(input: IdentifyDocumentTypeInput): Promise<IdentifyDocumentTypeOutput> {
  return identifyDocumentTypeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'identifyDocumentTypePrompt',
  input: {schema: IdentifyDocumentTypeInputSchema},
  output: {schema: IdentifyDocumentTypeOutputSchema},
  prompt: `Determine the type of document the user is requesting based on their input.

User Input: {{{userInput}}}

Identify the document type and respond ONLY with the document type (e.g., Invoice, Resume, Cover Letter) as a JSON object with a "documentType" key. Do not add any other formatting, or text.
`,
  config: {
    model: 'googleai/gemini-1.5-flash-latest',
    generationConfig: {
        responseMimeType: 'application/json',
    }
  } 
});

const identifyDocumentTypeFlow = ai.defineFlow(
  {
    name: 'identifyDocumentTypeFlow',
    inputSchema: IdentifyDocumentTypeInputSchema,
    outputSchema: IdentifyDocumentTypeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
