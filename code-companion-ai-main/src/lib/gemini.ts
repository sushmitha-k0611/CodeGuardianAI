const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export async function reviewCode(
  code: string,
  language: string
) {
  const prompt = `
You are an expert software engineer performing code review.

Analyze this ${language} code and identify:

1. Bugs
2. Security vulnerabilities
3. Performance issues
4. Code smells
5. Best practice violations

Provide detailed explanations and fixes.

Code:
${code}
`;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
        }),
      }
    );

    // HANDLE RATE LIMIT
    if (!response.ok) {
      if (response.status === 429) {
        return "Rate limit exceeded";
      }

      return "Error generating review";
    }

    const data = await response.json();

    return (
      data.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No review generated"
    );

  } catch (error) {
    console.error(error);

    return "Error generating review";
  }
}