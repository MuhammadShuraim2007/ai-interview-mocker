// const {
//     GoogleGenerativeAI,
//     HarmCategory,
//     HarmBlockThreshold,
//   } = require("@google/generative-ai");
  
//   const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
//   const genAI = new GoogleGenerativeAI(apiKey);
  
//   const model = genAI.getGenerativeModel({
//     model: "gemini-2.5-flash-lite",
//   });
  
//   const generationConfig = {
//     temperature: 1,
//     topP: 0.95,
//     topK: 64,
//     maxOutputTokens: 8192,
//     responseMimeType: "text/plain",
//   };
  
//   const safetySettings = [
//     {
//       category: HarmCategory.HARM_CATEGORY_HARASSMENT,
//       threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
//     },
//     {
//       category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
//       threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
//     },
//     {
//       category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
//       threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
//     },
//     {
//       category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
//       threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
//     },
//   ];


//     export const chatSession = model.startChat({
//       generationConfig,
//       safetySettings,
//     });
  
  
  
const {
  GoogleGenerativeAI,
  HarmCategory,
  HarmBlockThreshold,
} = require("@google/generative-ai");

const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

const generationConfig = {
  temperature: 1,
  topP: 0.95,
  topK: 64,
  maxOutputTokens: 8192,
 responseMimeType: "application/json",
};

const safetySettings = [
  {
    category: HarmCategory.HARM_CATEGORY_HARASSMENT,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
];

// Priority order — pehle wala fail ho to agla try hoga
const MODEL_FALLBACK_LIST = [
  "gemini-2.5-flash",
  "gemini-2.0-flash-001",
  "gemini-flash-latest",
  "gemini-2.0-flash-lite-001",
];

// chatSession jaisa interface, lekin andar fallback + retry logic
export const chatSession = {
  sendMessage: async (prompt) => {
    let lastError;

    for (const modelName of MODEL_FALLBACK_LIST) {
      try {
        const model = genAI.getGenerativeModel({
          model: modelName,
          safetySettings,
        });
        const session = model.startChat({ generationConfig, history: [] });

        // Har model ko 2 attempts do (temporary overload ke liye)
        for (let attempt = 0; attempt < 2; attempt++) {
          try {
            console.log(`Trying model: ${modelName} (attempt ${attempt + 1})`);
            const result = await session.sendMessage(prompt);
            return result; // success!
          } catch (error) {
            lastError = error;
            const isOverloaded = error?.message?.includes("503");
            if (isOverloaded && attempt === 0) {
              await new Promise((res) => setTimeout(res, 3000)); // 3s wait, same model retry
              continue;
            }
            break; // agle model pe jao
          }
        }
      } catch (error) {
        lastError = error;
      }
    }

    // sab models fail ho gaye
    throw lastError;
  },
};