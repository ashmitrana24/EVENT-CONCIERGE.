import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { saveSearch, VenueProposal } from "@/lib/firestore";

// Initialize with modern SDK
const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY || "" 
});

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    const systemPrompt = `
      You are an expert corporate event planner. Based on the user's event description, suggest one perfect venue.
      
      Return ONLY a JSON object with this exact structure (no markdown, no extra text):
      {
        "venueName": "Name of the venue",
        "location": "City, State/Country",
        "estimatedCostUSD": "Estimated total cost in USD (e.g., $3,000 - $5,000)",
        "estimatedCostINR": "Estimated total cost in INR (e.g., ₹2,50,000 - ₹4,00,000)",
        "whyItFits": "A brief explanation of why this venue is ideal for the specific request",
        "highlights": ["3-4 bullet points of specific features"]
      }
    `;

    // Use the modern API as per docs
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `${systemPrompt}\n\nUser Request: ${prompt}`,
    });

    const text = response.text || "";
    console.log("Gemini-3 response text:", text);
    
    // Attempt to parse JSON (cleaning potential markdown wrappers)
    const jsonString = text.replace(/```json/g, "").replace(/```/g, "").trim();
    console.log("Cleaned JSON string:", jsonString);
    const venueData: VenueProposal = JSON.parse(jsonString);

    // Persist to Firestore
    console.log("Saving to Firestore...");
    await saveSearch(prompt, venueData);
    console.log("Saved successfully!");

    return NextResponse.json(venueData);
  } catch (error: any) {
    console.error("Gemini-3 API Error Detail:", error.message || error);
    return NextResponse.json({ 
      error: "Failed to generate suggestion", 
      details: error.message 
    }, { status: 500 });
  }
}
