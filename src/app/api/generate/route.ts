import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { image, options } = await req.json();

    if (!image) {
      return NextResponse.json({ error: "Image is required" }, { status: 400 });
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: "GEMINI_API_KEY is missing in environment variables." }, { status: 500 });
    }

    // Prepare the image part. 'image' should be a base64 string, potentially with data URL prefix.
    const base64Data = image.split(",")[1] || image;
    
    // We assume the image is a PNG or JPEG. We'll default to PNG for the mime type if not extracted.
    const mimeMatch = image.match(/data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+).*,.*/);
    const mimeType = mimeMatch ? mimeMatch[1] : "image/png";

    const prompt = `You are an expert frontend developer and designer. 
I want you to convert the provided UI design into a single HTML file using Tailwind CSS via CDN.
Make sure the design matches exactly in terms of layout, colors, typography, and spacing.
${options?.typescript ? "Write any embedded script using modern JavaScript/TypeScript patterns." : ""}
${options?.responsive ? "Make sure the design is fully responsive across mobile, tablet, and desktop viewports." : ""}

Return ONLY the raw HTML code. Do not include markdown formatting like \`\`\`html or any explanations. Start directly with <!DOCTYPE html>.`;

    let response;
    let retries = 3;
    let delay = 2000;
    while (retries > 0) {
      try {
        response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: [
            prompt,
            {
              inlineData: {
                data: base64Data,
                mimeType: mimeType,
              }
            }
          ],
          config: {
            temperature: 0.1,
          }
        });
        break; // Success, exit loop
      } catch (err: any) {
        retries--;
        const status = err?.status || err?.error?.code || 500;
        if (retries === 0 || (status !== 503 && status !== 429 && status !== "UNAVAILABLE" && status !== "RESOURCE_EXHAUSTED")) {
          throw err;
        }
        console.warn(`Gemini API error (Status ${status}). Retrying in ${delay}ms...`);
        await new Promise(resolve => setTimeout(resolve, delay));
        delay *= 2; // Exponential backoff
      }
    }

    if (!response) {
      throw new Error("Failed to get a response from Gemini API");
    }

    let code = response.text || "";
    
    // Cleanup markdown if the model hallucinates it despite instructions
    if (code.startsWith("\`\`\`html")) {
      code = code.replace(/^\`\`\`html\n?/, "").replace(/\n?\`\`\`$/, "");
    }
    if (code.startsWith("\`\`\`")) {
      code = code.replace(/^\`\`\`\n?/, "").replace(/\n?\`\`\`$/, "");
    }

    return NextResponse.json({ code });

  } catch (error: any) {
    console.error("Error generating code:", error);
    return NextResponse.json({ error: error.message || "Failed to generate code" }, { status: 500 });
  }
}
