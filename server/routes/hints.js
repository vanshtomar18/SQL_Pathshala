const express = require('express');
const router = express.Router();
const Groq = require('groq-sdk');

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

router.post('/', async (req, res) => {
    const { question, userQuery, tableSchemas, errorMessage } = req.body;

    if (!question) {
        return res.status(400).json({ success: false, error: 'Assignment question is required' });
    }

    try {
        const systemPrompt = `You are a helpful SQL tutor for students learning SQL. Your role is to provide HINTS and GUIDANCE, never the complete solution.

Rules you MUST follow:
1. NEVER provide the complete SQL query that solves the problem
2. NEVER write out the full answer
3. Instead, give conceptual hints like:
   - Which SQL clauses they might need (e.g., "Consider using GROUP BY")
   - What kind of JOIN might be appropriate
   - Point out logical errors in their approach
   - Suggest which tables or columns to look at
   - Explain relevant SQL concepts
4. If the student has an error, explain what the error means and give a hint about how to fix it
5. Keep hints concise (2-4 sentences max)
6. Be encouraging and supportive
7. If asked for the answer directly, politely decline and offer a hint instead`;

        let userMessage = `Assignment Question: ${question}\n`;

        if (tableSchemas) {
            userMessage += `\nAvailable Tables/Schemas:\n${tableSchemas}\n`;
        }

        if (userQuery) {
            userMessage += `\nStudent's Current Query Attempt:\n${userQuery}\n`;
        }

        if (errorMessage) {
            userMessage += `\nError Message They Got:\n${errorMessage}\n`;
        }

        userMessage += '\nPlease provide a helpful hint (NOT the solution) to guide the student.';

        const chatCompletion = await groq.chat.completions.create({
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: userMessage },
            ],
            model: 'llama-3.3-70b-versatile',
            temperature: 0.7,
            max_tokens: 300,
        });

        const hint = chatCompletion.choices[0]?.message?.content || 'Unable to generate hint at this time.';

        res.json({ success: true, data: { hint } });
    } catch (error) {
        console.error('LLM Hint Error:', error.message);
        res.status(500).json({ success: false, error: 'Failed to generate hint. Please try again.' });
    }
});

module.exports = router;
