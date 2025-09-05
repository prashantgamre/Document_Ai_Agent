'use server';

/**
 * @fileOverview This file defines a Genkit flow to ask follow-up questions
 * based on the identified document type. It takes a document type and initial
 * details as input and returns a list of follow-up questions.
 *
 * - askFollowUpQuestions - A function that initiates the follow-up questions flow.
 * - AskFollowUpQuestionsInput - The input type for the askFollowUpQuestions function.
 * - AskFollowUpQuestionsOutput - The return type for the askFollowUpQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AskFollowUpQuestionsInputSchema = z.object({
  documentType: z
    .string()
    .describe('The type of document to be generated (e.g., Invoice, Resume).'),
  initialDetails: z
    .record(z.any())
    .describe(
      'A record containing initial details provided by the user for the document.'
    ),
});
export type AskFollowUpQuestionsInput = z.infer<
  typeof AskFollowUpQuestionsInputSchema
>;

const AskFollowUpQuestionsOutputSchema = z.object({
  followUpQuestions: z
    .array(z.string())
    .describe('A list of follow-up questions to ask the user.'),
});
export type AskFollowUpQuestionsOutput = z.infer<
  typeof AskFollowUpQuestionsOutputSchema
>;

export async function askFollowUpQuestions(
  input: AskFollowUpQuestionsInput
): Promise<AskFollowUpQuestionsOutput> {
  return askFollowUpQuestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'askFollowUpQuestionsPrompt',
  input: {schema: AskFollowUpQuestionsInputSchema},
  output: {schema: AskFollowUpQuestionsOutputSchema},
  prompt: `You are an AI assistant specialized in generating professional documents.
Based on the type of document the user wants to create and the information they have already provided, identify what additional details are needed.

Document Type: {{{documentType}}}
Initial Details: {{{initialDetails}}}

Formulate a list of follow-up questions to gather the missing information from the user. The questions should be clear and concise.

{{#if (eq documentType \"Invoice\")}}
  Consider asking about:
  - Customer name and contact information
  - Items being invoiced
  - Prices and quantities of each item
  - Payment terms
  - Invoice number
{{/if}}

{{#if (eq documentType \"Resume\")}}
  Consider asking about:
  - Work experience (company, dates, job title, responsibilities)
  - Education (degree, school, graduation date)
  - Skills
  - Contact Information
{{/if}}

{{#if (eq documentType \"Social Media Post\")}}
  Consider asking about:
  - The platform for the post (e.g., Facebook, Twitter, LinkedIn)
  - The message or content of the post
  - Any specific hashtags to include
{{/if}}

Return the follow up questions as a JSON array of strings.
`,
});

const askFollowUpQuestionsFlow = ai.defineFlow(
  {
    name: 'askFollowUpQuestionsFlow',
    inputSchema: AskFollowUpQuestionsInputSchema,
    outputSchema: AskFollowUpQuestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
