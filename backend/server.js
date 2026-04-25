const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({ status: 'Nexus Core Online', version: '1.0.0' }));

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

// Helper for structured JSON generation
const generateJSON = async (prompt) => {
  if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here') {
    throw new Error('GEMINI_API_KEY_MISSING');
  }

  const result = await model.generateContent([
    { text: `${prompt}\n\nIMPORTANT: Return ONLY a valid JSON object. Do not include markdown code blocks or any other text.` }
  ]);
  
  const response = await result.response;
  let text = response.text();
  
  // Clean up potential markdown formatting
  text = text.replace(/```json/g, '').replace(/```/g, '').trim();
  
  try {
    return JSON.parse(text);
  } catch (e) {
    console.error("JSON Parse Error. Raw Text:", text);
    throw new Error("Invalid response format from AI: " + e.message);
  }
};

// Main Generate Endpoint
app.post('/generate', async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) return res.status(400).json({ error: 'Prompt is required' });

    const systemPrompt = `
      Act as a Senior Product Architect at a top-tier venture studio.
      Given the user idea: "${prompt}", generate a comprehensive product architecture in the following JSON format:
      {
        "productBreakdown": {
          "targetAudience": "string",
          "uniqueValue": "string",
          "features": ["string", "string", "string", "string", "string"]
        },
        "executionPlan": {
          "roadmap": [
            { "phase": "string", "duration": "string", "description": "string" },
            { "phase": "string", "duration": "string", "description": "string" },
            { "phase": "string", "duration": "string", "description": "string" }
          ],
          "techStack": ["string", "string", "string"]
        },
        "monetization": {
          "models": ["string", "string", "string"]
        },
        "mvpBuilder": {
          "type": "code",
          "language": "javascript",
          "title": "string",
          "content": "string (valid code snippet)"
        },
        "ideaScore": {
          "feasibility": number (0-100),
          "complexity": number (0-100),
          "monetization": number (0-100),
          "summary": "string"
        }
      }
    `;

    const data = await generateJSON(systemPrompt);
    res.json(data);
  } catch (error) {
    console.error('Error:', error);
    if (error.message === 'GEMINI_API_KEY_MISSING') {
      return res.status(500).json({ error: 'Gemini API key is missing. Please add it to your .env file.' });
    }
    res.status(500).json({ error: 'Ideaforge synthesis failed. Check API key or connection.' });
  }
});

// Refine Endpoint
app.post('/refine', async (req, res) => {
  try {
    const { originalIdea, refinement, previousData } = req.body;
    
    const systemPrompt = `
      The user wants to refine their product idea: "${originalIdea}".
      Current data: ${JSON.stringify(previousData)}
      User refinement request: "${refinement}"
      
      Update the architecture based on this refinement. Maintain the same JSON structure.
      Be specific and professional.
    `;

    const data = await generateJSON(systemPrompt);
    res.json(data);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Refinement synthesis failed.' });
  }
});

// Compare Endpoint
app.post('/compare', async (req, res) => {
  try {
    const { ideaA, ideaB } = req.body;
    
    const systemPrompt = `
      Compare these two product ideas:
      Idea A: "${ideaA}"
      Idea B: "${ideaB}"
      
      Return a JSON object in this format:
      {
        "ideaA": { "name": "string", "pros": [], "cons": [], "feasibility": number, "marketPotential": number, "difficulty": "string" },
        "ideaB": { "name": "string", "pros": [], "cons": [], "feasibility": number, "marketPotential": number, "difficulty": "string" },
        "verdict": "string (which one is better for an MVP and why)"
      }
    `;

    const data = await generateJSON(systemPrompt);
    res.json(data);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Comparison analysis failed.' });
  }
});

// Pitch Endpoint
app.post('/pitch', async (req, res) => {
  try {
    const { idea, productData } = req.body;
    
    const systemPrompt = `
      Generate a professional venture capital pitch for the idea: "${idea}".
      Based on this product data: ${JSON.stringify(productData)}
      
      Return a JSON object in this format:
      {
        "elevatorPitch": "string",
        "problemStatement": "string",
        "solution": "string",
        "marketOpportunity": "string",
        "traction": "string",
        "askLine": "string"
      }
    `;

    const data = await generateJSON(systemPrompt);
    res.json(data);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Pitch deck generation failed.' });
  }
});

// Chat Endpoint (Continuous Integration)
app.post('/chat', async (req, res) => {
  try {
    const { idea, chatLog, newUserMessage } = req.body;
    
    const systemPrompt = `
      You are the Ideaforge assistant. You are helping a user refine their product idea: "${idea}".
      This is the current chat history: ${JSON.stringify(chatLog)}
      The user's new message is: "${newUserMessage}"
      
      Respond professionally as an AI architect. Help them expand their idea, answer technical questions, or discuss strategy.
      Keep the response concise and technical.
    `;

    const result = await model.generateContent(systemPrompt);
    const response = await result.response;
    res.json({ content: response.text() });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Chat processing failed.' });
  }
});

app.listen(PORT, () => {
  console.log(`Ideaforge backend running on http://localhost:${PORT}`);
});
