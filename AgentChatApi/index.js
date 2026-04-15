const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// 🎓 MOOD THEMES (Moved from Frontend to Backend)
const MOOD_THEMES = {
  Chill: { 
    responses: [
      "I hear you. Let's just sit with that for a moment. 🧘",
      "That sounds like a lot. Remember to breathe.",
      "Everything is going to be okay. I'm here to listen.",
      "Slow and steady. Tell me more about that."
    ]
  },
  Energetic: { 
    responses: [
      "HELL YEAH! Let's keep that momentum going! 🚀",
      "I love that energy! What's the next big move?",
      "Nothing can stop us today! Let's GO!",
      "That is exactly what I wanted to hear! You're on fire!"
    ]
  },
  Focused: { 
    responses: [
      "Understood. I've noted that down for your productivity report.",
      "Excellent point. How does that align with your primary goal?",
      "Let's break that down into smaller, manageable tasks.",
      "Focus is the key to mastery. What's the next step?"
    ]
  },
  Playful: { 
    responses: [
      "Ooooh, I like the way you think! Tell me more! ✨",
      "That sounds like a blast! What else?",
      "Haha! You always have the best ideas! 🎈",
      "Let's make it even more exciting! What if we added sparkles?"
    ]
  },
  Random: { 
    responses: [
      "Interesting... tell me more about that.",
      "I see. How does that make you feel?",
      "I'm processing that. Can you explain further?",
      "That's a new perspective! I'm listening."
    ]
  },
};

// 🎓 Chat Endpoint
app.post('/v1/chat/respond', (req, res) => {
  const { message, mood } = req.body;
  
  console.log(`Received message: "${message}" for mood: ${mood}`);

  const theme = MOOD_THEMES[mood] || MOOD_THEMES.Random;
  const responsePool = theme.responses;
  const randomIndex = Math.floor(Math.random() * responsePool.length);
  const randomText = responsePool[randomIndex];

  // Logic can be added here to analyze the message or connect to a real AI (like Gemini)
  
  res.json({
    text: randomText,
    timestamp: new Date().toISOString(),
    agent: `${mood || 'Friendly'} AI`
  });
});

app.listen(PORT, () => {
  console.log(`AgentChat API is running on http://localhost:${PORT}`);
});
