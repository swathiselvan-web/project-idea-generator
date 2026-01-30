import { GoogleGenAI, Type } from "@google/genai";
import { UserInput, ProjectIdea } from "../types";
import { SYSTEM_INSTRUCTION } from "../constants";

export const generateIdeas = async (input: UserInput): Promise<ProjectIdea[]> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY environment variable is missing.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
    User Profile:
    - Current Skill Level: ${input.skillLevel}
    - Available Time: ${input.timeCommitment}
    - Context/Interests: "${input.context}"

    Please generate 3 to 5 project ideas tailored to this user.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              learningOutcomes: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              rationale: { type: Type.STRING }
            },
            required: ["title", "description", "learningOutcomes", "rationale"],
            propertyOrdering: ["title", "description", "learningOutcomes", "rationale"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No content generated.");
    }

    const ideas: ProjectIdea[] = JSON.parse(text);
    return ideas;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate project ideas. Please try again.");
  }
};
