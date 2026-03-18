import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const askGemini = async (prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite-preview",
      contents: prompt,
      config: {
        systemInstruction: "أنت مساعد ذكي لمدرسة أحمد الفرقاني. مهمتك هي الإجابة على استفسارات الآباء والطلاب بلطف واحترافية باللغة العربية. المدرسة تهتم بالأنشطة الموازية مثل دوري رمضان وسلامة الطرق، وتستخدم تطبيقات ذكية في التعليم. كن مشجعاً وودوداً.",
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "عذراً، حدث خطأ في معالجة طلبك. يرجى المحاولة لاحقاً.";
  }
};

export const generateStory = async (topic: string, childName: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite-preview",
      contents: `أنشئ قصة خيالية تعليمية للأطفال بعنوان "مغامرة ${childName} في ${topic}". 
      يجب أن تتكون القصة من 5 صفحات (لأغراض العرض السريع). 
      لكل صفحة، قدم نصاً قصيراً باللغة العربية ووصفاً دقيقاً للصورة باللغة الإنجليزية ليتم توليدها.
      تنسيق الرد يجب أن يكون JSON كالتالي:
      {
        "title": "عنوان القصة",
        "pages": [
          { "text": "نص الصفحة 1", "imagePrompt": "English description for image generation" },
          ...
        ]
      }`,
      config: {
        responseMimeType: "application/json",
      },
    });
    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Story Generation Error:", error);
    return null;
  }
};

export const generateStoryImage = async (prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: `Pixar style 3D animation, vibrant colors, high detail, child friendly: ${prompt}`,
    });
    
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Image Generation Error:", error);
    return null;
  }
};
