import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

export async function analyzeProblem(data) {
  const { problem, applianceType, image } = data;
  const userIssue = `Appliance: ${applianceType}. Problem: ${problem}`;

  // Support both naming conventions for the API key
  const apiKey = process.env.GROQ_API_KEY || process.env.GROK_API_KEY;
  
  if (!apiKey || apiKey.trim() === "" || apiKey.includes('your_')) {
    console.warn("⚠️ Groq API Key is missing. Returning mock response.");
    return {
      title: "Analysis Results (Mock)",
      description: "Please set your Groq API Key in the .env file.",
      applianceType: applianceType || "Appliance",
      diyPossible: true,
      cost: "₹500 - ₹2000",
      tools: "₹200 - ₹500",
      laborTime: "45 - 90 min",
      steps: [
        { title: "Check Power", desc: "Ensure the device is plugged in." },
        { title: "Reset", desc: "Try a hard reset by unplugging for 10 minutes." }
      ],
      reply: "It looks like you need to set up your Groq API key. Once set, I can give you detailed repair advice!"
    };
  }

  try {
    const isVision = !!image;
    // Model selection based on input type
    const model = isVision ? "meta-llama/llama-4-scout-17b-16e-instruct" : "llama-3.3-70b-versatile";
    
    let userMessageContent;
    if (isVision) {
      const imageData = image.startsWith('data:') ? image : `data:image/jpeg;base64,${image}`;
      userMessageContent = [
        { type: "text", text: userIssue },
        { type: "image_url", image_url: { url: imageData } }
      ];
    } else {
      userMessageContent = userIssue;
    }

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: model,
        messages: [
          {
            role: "system",
            content: `You are an expert appliance repair AI. 
Analyze the user's appliance issue ${isVision ? 'using both their description and the provided image' : 'based on their description'}. 

CRITICAL: You MUST include "applianceType" in your response, set to "${applianceType}".

CRITICAL SAFETY RULE:
If the issue is very complicated, dangerous, or requires specialized tools/knowledge:
1. Set "diyPossible" to false.
2. Set "cost" to "Contact Service Center".
3. The "reply" MUST state: "This issue is very complicated. For your safety and to ensure a proper fix, you must take your appliance to an authorized service center."

Provide your response in STRICT JSON format:
{
  "title": "Short name of the issue",
  "description": "Brief explanation",
  "applianceType": "Type of appliance",
  "diyPossible": true/false,
  "cost": "Estimated repair cost in INR",
  "tools": "Estimated cost of tools in INR",
  "laborTime": "Estimated time",
  "steps": [{"title": "Step title", "desc": "Step description"}],
  "reply": "A helpful conversational reply."
}`
          },
          { role: "user", content: userMessageContent }
        ],
        response_format: { type: "json_object" }
      },
      {
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        }
      }
    );

    const content = response.data.choices[0].message.content;
    if (!content) throw new Error("Empty response from AI");

    const result = JSON.parse(content);
    
    // Ensure applianceType is present
    if (!result.applianceType) {
      result.applianceType = applianceType || "Unknown";
    }
    
    return result;
  } catch (error) {
    console.error("❌ AI Analysis Error:", error.response?.data || error.message);
    return {
      title: "Analysis Results (Error)",
      description: "There was an error connecting to the AI service.",
      reply: `I'm having trouble connecting: ${error.message}.`,
      diyPossible: false,
      cost: "N/A",
      steps: []
    };
  }
}
