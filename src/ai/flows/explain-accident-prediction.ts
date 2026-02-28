'use server';
/**
 * @fileOverview A Genkit flow that generates a concise explanation for an accident severity prediction.
 *
 * - explainAccidentPrediction - A function that handles the generation of the explanation.
 * - ExplainAccidentPredictionInput - The input type for the explainAccidentPrediction function.
 * - ExplainAccidentPredictionOutput - The return type for the explainAccidentPrediction function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ExplainAccidentPredictionInputSchema = z.object({
  ruralUrban: z.enum(['Urban', 'Rural']).describe('The type of area where the accident occurred (Urban or Rural).'),
  cause: z.string().describe('The primary cause of the accident, e.g., "Overspeeding", "Driver Distraction".'),
  roadFeature: z.string().describe('Specific features of the road, e.g., "Junction", "Straight Road".'),
  roadCondition: z.string().describe('The condition of the road, e.g., "Dry", "Wet", "Icy".'),
  weatherCondition: z.string().describe('The weather conditions at the time of the accident, e.g., "Clear", "Rainy", "Foggy".'),
  vehicleResponsible: z.string().describe('The type of vehicle primarily responsible for the accident, e.g., "Car", "Truck", "Motorcycle".'),
  predictedSeverity: z.enum(['Minor', 'Moderate', 'Severe']).describe('The predicted severity level of the accident.'),
});
export type ExplainAccidentPredictionInput = z.infer<typeof ExplainAccidentPredictionInputSchema>;

const ExplainAccidentPredictionOutputSchema = z.object({
  explanation: z.string().describe('A concise explanation of why the accident severity was predicted as it was.'),
});
export type ExplainAccidentPredictionOutput = z.infer<typeof ExplainAccidentPredictionOutputSchema>;

export async function explainAccidentPrediction(input: ExplainAccidentPredictionInput): Promise<ExplainAccidentPredictionOutput> {
  return explainAccidentPredictionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainAccidentPredictionPrompt',
  input: { schema: ExplainAccidentPredictionInputSchema },
  output: { schema: ExplainAccidentPredictionOutputSchema },
  prompt: `You are an expert in road accident analysis. Your task is to provide a concise explanation for a given accident severity prediction, based on the provided input factors.

Input Factors:
- Area Type: {{{ruralUrban}}}
- Cause of Accident: {{{cause}}}
- Road Feature: {{{roadFeature}}}
- Road Condition: {{{roadCondition}}}
- Weather Condition: {{{weatherCondition}}}
- Vehicle Responsible: {{{vehicleResponsible}}}

Predicted Severity: {{{predictedSeverity}}}

Based on these factors, explain concisely why the accident was predicted to have a {{{predictedSeverity}}} severity. Focus on the most impactful factors.`,
});

const explainAccidentPredictionFlow = ai.defineFlow(
  {
    name: 'explainAccidentPredictionFlow',
    inputSchema: ExplainAccidentPredictionInputSchema,
    outputSchema: ExplainAccidentPredictionOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
