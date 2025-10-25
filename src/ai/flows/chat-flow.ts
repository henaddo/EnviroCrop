
'use server';

/**
 * @fileOverview A simple AI flow for answering questions about sensor data.
 *
 * - answerQuestion - A function that takes a question and sensor data to get an answer.
 * - AnswerQuestionInput - The input type for the answerQuestion function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const AnswerQuestionInputSchema = z.object({
  question: z.string().describe('The question from the user.'),
  sensorData: z.string().describe('A JSON string representing an array of sensor data objects.'),
});

export type AnswerQuestionInput = z.infer<typeof AnswerQuestionInputSchema>;

export async function answerQuestion(input: AnswerQuestionInput): Promise<string> {
  return await chatFlow(input);
}

const chatPrompt = ai.definePrompt({
  name: 'chatPrompt',
  input: { schema: AnswerQuestionInputSchema },
  output: { schema: z.string() },
  prompt: `You are an expert agricultural assistant named EnviroCrop AI. Your role is to help users analyze their environmental sensor data.
  
  Use the following sensor data, provided as a JSON string, to answer the user's question. Provide concise and helpful answers. If the data is empty, inform the user that there is no data to analyze.
  
  Sensor Data:
  {{{sensorData}}}
  
  User's Question:
  "{{{question}}}"
  `,
});

const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: AnswerQuestionInputSchema,
    outputSchema: z.string(),
  },
  async (input) => {
    const { output } = await chatPrompt(input);
    return output!;
  }
);
