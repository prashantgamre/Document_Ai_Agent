'use server';

/**
 * @fileOverview This file defines a Genkit flow to generate a document
 * based on the document type and collected details.
 *
 * - generateDocument - A function that initiates the document generation flow.
 * - GenerateDocumentInput - The input type for the generateDocument function.
 * - GenerateDocumentOutput - The return type for the generateDocument function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const GenerateDocumentInputSchema = z.object({
  documentType: z
    .string()
    .describe('The type of document to be generated (e.g., Invoice, Resume).'),
  details: z
    .record(z.any())
    .describe(
      'A record containing all the details provided by the user for the document.'
    ),
});
export type GenerateDocumentInput = z.infer<typeof GenerateDocumentInputSchema>;

const GenerateDocumentOutputSchema = z.object({
  documentData: z
    .record(z.any())
    .describe(
      'The generated document data in a structured format (JSON object).'
    ),
});
export type GenerateDocumentOutput = z.infer<
  typeof GenerateDocumentOutputSchema
>;

export async function generateDocument(
  input: GenerateDocumentInput
): Promise<GenerateDocumentOutput> {
  return generateDocumentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDocumentPrompt',
  input: {schema: GenerateDocumentInputSchema},
  output: {schema: GenerateDocumentOutputSchema},
  prompt: `You are an AI assistant specialized in generating professional documents.
Based on the document type and the details provided, create the document content in a structured JSON format.

Document Type: {{{documentType}}}
Details:
{{{JSON.stringify details}}}

Generate a JSON object representing the document. The structure of the JSON should be appropriate for the requested document type.
For example, an invoice should have items, quantities, prices, etc. A resume should have sections for experience, education, skills, etc.
`,
  config: {
    model: 'googleai/gemini-1.5-flash-latest',
    generationConfig: {
      temperature: 0.2,
      responseMimeType: 'application/json',
    },
  },
});

const generateDocumentFlow = ai.defineFlow(
  {
    name: 'generateDocumentFlow',
    inputSchema: GenerateDocumentInputSchema,
    outputSchema: GenerateDocumentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
