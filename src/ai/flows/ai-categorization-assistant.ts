'use server';
/**
 * @fileOverview An AI assistant for categorizing mobile money transactions.
 *
 * - aiCategorizationAssistant - A function that suggests and refines transaction categories.
 * - AICategorizationAssistantInput - The input type for the aiCategorizationAssistant function.
 * - AICategorizationAssistantOutput - The return type for the aiCategorizationAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AICategorizationAssistantInputSchema = z.object({
  smsDetails: z
    .string()
    .describe('The details of the new transaction from an SMS message.'),
  historicalTransactions: z
    .array(
      z.object({
        description: z
          .string()
          .describe('Description of a past transaction.'),
        category: z.string().describe('The category assigned to the past transaction.'),
      })
    )
    .describe(
      'A list of historical transactions with their descriptions and assigned categories to learn user patterns.'
    ),
});
export type AICategorizationAssistantInput = z.infer<
  typeof AICategorizationAssistantInputSchema
>;

const AICategorizationAssistantOutputSchema = z.object({
  suggestedCategory: z
    .string()
    .describe('The AI-suggested category for the new transaction.'),
  explanation: z
    .string()
    .describe('An explanation of why the AI chose the suggested category.'),
});
export type AICategorizationAssistantOutput = z.infer<
  typeof AICategorizationAssistantOutputSchema
>;

export async function aiCategorizationAssistant(
  input: AICategorizationAssistantInput
): Promise<AICategorizationAssistantOutput> {
  return aiCategorizationAssistantFlow(input);
}

const categorizationPrompt = ai.definePrompt({
  name: 'categorizationPrompt',
  input: {schema: AICategorizationAssistantInputSchema},
  output: {schema: AICategorizationAssistantOutputSchema},
  prompt: `You are an expert financial categorization assistant. Your task is to analyze mobile money transaction details from an SMS and suggest the most appropriate category, providing a clear explanation for your choice.

Use the provided historical transaction patterns to understand the user's past categorization preferences, if available. This will help you refine your suggestions to match their personal habits.

Historical Transaction Patterns:
{{#if historicalTransactions}}
{{#each historicalTransactions}}
- Description: "{{{this.description}}}" -> Category: "{{{this.category}}}"
{{/each}}
{{else}}
No historical patterns available. Categorize based on general financial practices.
{{/if}}

New Transaction SMS Details:
"{{{smsDetails}}}"

Based on the above, suggest a category and provide a brief explanation. Your response must be a JSON object with 'suggestedCategory' and 'explanation' fields.`,
});

const aiCategorizationAssistantFlow = ai.defineFlow(
  {
    name: 'aiCategorizationAssistantFlow',
    inputSchema: AICategorizationAssistantInputSchema,
    outputSchema: AICategorizationAssistantOutputSchema,
  },
  async input => {
    const {output} = await categorizationPrompt(input);
    return output!;
  }
);
