import * as FileSystem from "expo-file-system/legacy";

const GEMINI_KEY = process.env.EXPO_PUBLIC_GEMINI_KEY;

const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_KEY}`;

export const PROMPTS: Record<string, string> = {
  academic: `
Act as a university professor.

Analyze this image.

Return ONLY valid JSON:

{
  "objects": ["string"],
  "context": "string",
  "activities": "string",
  "recommendations": "string"
}

Focus on educational explanation.
`,

  safety: `
Act as a workplace safety inspector.

Analyze this image.

Return ONLY valid JSON:

{
  "objects": ["string"],
  "context": "string",
  "activities": "string",
  "recommendations": "string"
}

Focus on hazards or confirm safety.
`,

  inventory: `
Act as an asset management clerk.

Analyze this image.

Return ONLY valid JSON:

{
  "objects": ["string"],
  "context": "string",
  "activities": "string",
  "recommendations": "string"
}

Put ALL visible items inside "objects".
`,
};

export async function imageToBase64(uri: string): Promise<string> {
  return await FileSystem.readAsStringAsync(uri, {
    encoding: FileSystem.EncodingType.Base64,
  });
}

export async function analyzeImage(base64Image: string, prompt: string) {
  const response = await fetch(GEMINI_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            { text: prompt },
            {
              inline_data: {
                mime_type: "image/jpeg",
                data: base64Image,
              },
            },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: "application/json",
      },
    }),
  });

  const json = await response.json();

  console.log("Gemini Response:", JSON.stringify(json, null, 2));

  return json;
}
