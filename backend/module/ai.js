import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

export async function analyzeProblem(data) {
  const { problem, applianceType, image } = data;
  const userIssue = `Appliance: ${applianceType}. Problem: ${problem}`;

  // The user is using Groq (console.groq.com), not xAI.
  const apiKey = process.env.GROK_API_KEY;
  
  if (!apiKey || apiKey.trim() === "" || apiKey.includes('your_')) {
    console.log("⚠️ Groq API Key is missing or invalid. Returning mock response.");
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
    // Updated models as of May 2026:
    // Vision/Multimodal: meta-llama/llama-4-scout-17b-16e-instruct
    // Text-only: llama-3.3-70b-versatile
    const model = isVision ? "meta-llama/llama-4-scout-17b-16e-instruct" : "llama-3.3-70b-versatile";
    
    console.log(`📡 Sending request to Groq API using model: ${model}...`);
    
    let userMessageContent;
    if (isVision) {
      // Ensure image is a proper data URI
      let imageData = image;
      if (!image.startsWith('data:')) {
        imageData = `data:image/jpeg;base64,${image}`;
      }
      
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
If the issue is very complicated, dangerous, or requires specialized tools/knowledge (e.g., internal electrical failure, gas leaks, structural damage, compressor issues, or deep hardware failure):
1. Set "diyPossible" to false.
2. Set "cost" to "Contact Service Center".
3. The "reply" MUST state: "This issue is very complicated. For your safety and to ensure a proper fix, you must take your appliance to an authorized service center."

Provide your response in STRICT JSON format with the following keys:
{
  "title": "Short name of the issue",
  "description": "Brief explanation of what's wrong",
  "applianceType": "Type of appliance",
  "diyPossible": true/false,
  "cost": "Estimated repair cost in INR (or 'Contact Service Center')",
  "tools": "Estimated cost of basic tools in INR (or 'N/A')",
  "laborTime": "Estimated time (or 'N/A')",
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

    console.log("✅ Received response from Groq API");
    const content = response.data.choices[0].message.content;
    if (!content) throw new Error("Empty response from AI");

    const result = JSON.parse(content);
    
    // Version marker for debugging
    result._debug_version = "v2-llama4";
    
    // Ensure applianceType is present even if AI missed it
    if (!result.applianceType) {
      result.applianceType = applianceType || "Unknown";
    }
    
    return result;
  } catch (error) {
    if (error.response) {
      console.error("❌ Groq API Error Status:", error.response.status);
      console.error("❌ Groq API Error Details:", JSON.stringify(error.response.data, null, 2));
    } else {
      console.error("❌ Groq API Request Failed:", error.message);
    }
    return {
      title: "Analysis Results (Error)",
      description: "There was an error connecting to the Groq AI service.",
      reply: `I'm having trouble connecting to Groq: ${error.message}. Please check your API key and network.`,
      diyPossible: false,
      cost: "N/A",
      steps: []
    };
  }
}
