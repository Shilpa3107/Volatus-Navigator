'use server';

/**
 * @fileOverview A flow to generate footer quick links using AI based on existing website content.
 *
 * - generateFooterLinks - A function that generates footer quick links.
 * - GenerateFooterLinksInput - The input type for the generateFooterLinks function.
 * - GenerateFooterLinksOutput - The return type for the generateFooterLinks function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateFooterLinksInputSchema = z.object({
  websiteContent: z
    .string()
    .describe(
      'The content of the existing Volatus Aerospace websites to extract links from.'
    ),
});
export type GenerateFooterLinksInput = z.infer<typeof GenerateFooterLinksInputSchema>;

const GenerateFooterLinksOutputSchema = z.object({
  quickLinks: z
    .string()
    .describe(
      'A list of quick links for the footer, automatically generated from the website content.'
    ),
});
export type GenerateFooterLinksOutput = z.infer<typeof GenerateFooterLinksOutputSchema>;

export async function generateFooterLinks(input: GenerateFooterLinksInput): Promise<GenerateFooterLinksOutput> {
  return generateFooterLinksFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateFooterLinksPrompt',
  input: {schema: GenerateFooterLinksInputSchema},
  output: {schema: GenerateFooterLinksOutputSchema},
  prompt: `You are an AI assistant specialized in generating website footer quick links.

  Based on the provided website content, extract the most relevant links and create a list of quick links suitable for a website footer. The links should be concise and cover the major sections of the website.

  Website Content: {{{websiteContent}}}

  Return the quick links in a plain text format, with each link on a new line. Ensure your output strictly adheres to the requested format.
  `,
});

const generateFooterLinksFlow = ai.defineFlow(
  {
    name: 'generateFooterLinksFlow',
    inputSchema: GenerateFooterLinksInputSchema,
    outputSchema: GenerateFooterLinksOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
