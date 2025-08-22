'use server';

/**
 * @fileOverview Implements the findMyClass flow, allowing students to input a subject or class name
 * and receive the building location highlighted on the campus map.
 *
 * @exports findMyClass - The main function to find a class location.
 * @exports FindMyClassInput - The input type for the findMyClass function.
 * @exports FindMyClassOutput - The return type for the findMyClass function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FindMyClassInputSchema = z.object({
  subjectOrClass: z.string().describe('The subject or class name to locate.'),
});
export type FindMyClassInput = z.infer<typeof FindMyClassInputSchema>;

const FindMyClassOutputSchema = z.object({
  buildingLocation: z
    .string()
    .describe(
      'The building location of the class, suitable for highlighting on a campus map.'
    ),
  confidenceLevel: z
    .number()
    .describe(
      'A numerical value (0-1) indicating the confidence level of the building location.'
    ),
});
export type FindMyClassOutput = z.infer<typeof FindMyClassOutputSchema>;

export async function findMyClass(input: FindMyClassInput): Promise<FindMyClassOutput> {
  return findMyClassFlow(input);
}

const findMyClassPrompt = ai.definePrompt({
  name: 'findMyClassPrompt',
  input: {schema: FindMyClassInputSchema},
  output: {schema: FindMyClassOutputSchema},
  prompt: `You are a helpful AI assistant designed to locate classes within a college campus.

  Given the subject or class name provided by the student, your task is to identify the corresponding building on campus.
  Return the building location and a confidence level (0-1) indicating the certainty of the match.

  Subject/Class Name: {{{subjectOrClass}}}

  Consider factors such as common abbreviations, variations in class names, and potential ambiguity.
  The building location should be a string that can be directly used to highlight the location on a campus map.
  The confidence level should reflect the accuracy of the location based on available information.

  Ensure that the output is accurate and provides a clear location for the student.
  If you cannot find the class location or not sure, respond with a low confidence score like 0.2.
  `,
});

const findMyClassFlow = ai.defineFlow(
  {
    name: 'findMyClassFlow',
    inputSchema: FindMyClassInputSchema,
    outputSchema: FindMyClassOutputSchema,
  },
  async input => {
    const {output} = await findMyClassPrompt(input);
    return output!;
  }
);
