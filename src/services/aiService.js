import axios from 'axios';

export const generateAIContent = async (apiKey, type, content) => {
  if (!apiKey) {
    throw new Error('No Gemini API key provided. Please check your .env file or settings.');
  }

  try {
    let prompt = "";
    if (type === 'summary') {
      prompt = `Create a comprehensive, easy-to-understand summary for a student on the following topic/notes. Use bullet points and bold text for key terms: ${content}`;
    } else if (type === 'questions') {
      prompt = `Generate 5 challenging practice questions based on the following topic/notes to test a student's understanding: ${content}`;
    } else if (type === 'flashcards') {
      prompt = `Create 5 study flashcards based on this topic. Format exactly and strictly as:\nFront: <question>\nBack: <answer>\n\nTopic: ${content}`;
    }

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        contents: [{ parts: [{ text: prompt }] }]
      },
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    if (response.data.candidates && response.data.candidates[0].content.parts[0].text) {
      return response.data.candidates[0].content.parts[0].text;
    }
    throw new Error('Unexpected response format from Gemini API.');
  } catch (error) {
    console.error('AI Service Error:', error);
    throw new Error(error.response?.data?.error?.message || error.message || 'Failed to generate content. Please check your API key.');
  }
};
