
'use server';

import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { explainAccidentPrediction, ExplainAccidentPredictionInput } from "@/ai/flows/explain-accident-prediction";

export type PredictionInput = ExplainAccidentPredictionInput & {
  userId: string;
};

export async function submitPrediction(input: PredictionInput) {
  try {
    // Mock ML Logic
    let severity: 'Minor' | 'Moderate' | 'Severe' = 'Minor';
    
    if (input.weatherCondition === 'Rainy' && input.roadCondition === 'Wet') {
      severity = 'Severe';
    } else if (input.cause === 'Overspeeding') {
      severity = 'Moderate';
    } else if (input.vehicleResponsible === 'Truck' && input.ruralUrban === 'Rural') {
      severity = 'Severe';
    }

    // AI Explanation
    const aiExplanation = await explainAccidentPrediction({
      ...input,
      predictedSeverity: severity
    });

    // Save to Firestore
    const docRef = await addDoc(collection(db, "accident_predictions"), {
      userId: input.userId,
      ruralUrban: input.ruralUrban,
      cause: input.cause,
      roadFeature: input.roadFeature,
      roadCondition: input.roadCondition,
      weatherCondition: input.weatherCondition,
      vehicleResponsible: input.vehicleResponsible,
      predictedSeverity: severity,
      explanation: aiExplanation.explanation,
      createdAt: serverTimestamp()
    });

    return {
      success: true,
      predictionId: docRef.id,
      severity,
      explanation: aiExplanation.explanation
    };
  } catch (error) {
    console.error("Prediction error:", error);
    return { success: false, error: "Failed to process prediction" };
  }
}
