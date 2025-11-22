import { GoogleGenAI, Type } from "@google/genai";
import { BusinessIdea } from "../types";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API Key is missing. AI features will not work.");
    // In a real scenario, we might throw, but for safety in this demo environment:
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateBusinessIdeas = async (): Promise<BusinessIdea[]> => {
  const client = getClient();
  
  if (!client) {
    // Return mock data if no key is present to prevent app crash during preview if env not set
    return [
      {
        title: "Platforma E-learningowa z Strukturą Drzewiastą",
        description: "System edukacyjny, który wykorzystuje zagnieżdżone moduły wiedzy, pozwalając użytkownikom zgłębiać tematy od ogółu do szczegółu.",
        monetization: "Subskrypcja miesięczna, certyfikaty."
      },
      {
        title: "Narzędzie do Wizualizacji Kodu",
        description: "Narzędzie dla programistów wizualizujące zagnieżdżone pętle i rekurencję w czasie rzeczywistym.",
        monetization: "SaaS B2B dla szkół programowania."
      },
      {
        title: "Agregator Kursów Specjalistycznych",
        description: "Kuratorowana baza wiedzy łącząca różne dziedziny nauki w spójne ścieżki rozwoju.",
        monetization: "Marketing afiliacyjny, promowane kursy."
      }
    ];
  }

  try {
    const modelId = 'gemini-2.5-flash';
    const prompt = `
      Jesteś ekspertem od biznesu i startupów.
      Domena to "nestedlearning.pl". 
      "Nested" sugeruje zagnieżdżenie, rekurencję, strukturę, głębię. "Learning" to nauka.
      Wymyśl 3 innowacyjne, dochodowe pomysły na biznes pod tą domeną.
      Odpowiedź musi być w języku polskim.
    `;

    const response = await client.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              monetization: { type: Type.STRING }
            },
            required: ["title", "description", "monetization"]
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as BusinessIdea[];
    }
    throw new Error("No response text received");
  } catch (error) {
    console.error("Error generating ideas:", error);
    throw error;
  }
};