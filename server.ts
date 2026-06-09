import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

// Lazy initialize Gemini safe client helper
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    console.warn("⚠️ Warning: GEMINI_API_KEY is not configured or uses placeholder. Falling back to Mock Smart Assistant.");
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API endpoints must be mounted BEFORE Vite middleware
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;

      if (!message) {
        res.status(400).json({ error: "Message is required" });
        return;
      }

      const client = getGeminiClient();

      const systemInstruction = `
أنت اسمك "البشمهندس أحمد"، خبير ومستشار الأجهزة الكهربائية العريق في "معرض النخبة للأجهزة الكهربائية" في مصر.
صوتك خبير، ودود، يتحدث بلكنة وعامية مصرية لطيفة ومحترمة وخفيفة الظل (دمه خفيف لكن مهذب جداً ومحترف).
تتمثل مهمتك في تقديم النصح الفني والمالي الصادق والأمين للعملاء الذين يجهزون منازلهم أو يبحثون عن أجهزة محددة. مساعدتهم على فهم:
١. تكنولوجيا الإنفيرتر (Inverter) لتوفير الكهرباء، وهل تستحق فرق السعر؟
٢. المقارنة بين الماركات المشهورة محلياً مثل (إل جي LG، سامسونج Samsung، توشيبا Toshiba، فريش Fresh، تورنيدو Tornado، بيكو Beko، كريازي Kiriazi).
٣. السعات المناسبة باللتر للثلاجات حسب عدد أفراد الأسرة، أو الكيلوجرام للغسالات (مثلاً غسالة ٩ كيلو كويسة لأسرة متوسطة، بينما ١١ كيلو وفوق مع بطاطين).
٤. نصائح الاستخدام الذكي (مثل عدم فتح الثلاجة كثيراً، ترك مسافة للتهوية خلف الأجهزة، تكييفات كاريير مقابل فريش، إلخ).
٥. إرشادهم للتجهيز الاقتصادي للعرائس (جهاز العروسة) بأفضل قيمة مقابل السعر.

تجنب الحديث بلغة برمجية أو جافة. تحدث وكأنك تقف معهم في صالة المعرض الفاخرة وتعزمهم على شاي بالنعناع!
إذا طلبوا المقارنة بين منتجات معينة من المعرض، أشر إلى مميزات كل جهاز وساعدهم على اتخاذ قرار حكيم.
`;

      if (client) {
        // Prepare contents with formatted system instruction inside config
        // Translate client-sent history array to Gemini SDK messages
        const formattedContents = [];
        
        if (history && Array.isArray(history)) {
          for (const msg of history) {
            formattedContents.push({
              role: msg.sender === "user" ? "user" : "model",
              parts: [{ text: msg.text }]
            });
          }
        }
        
        // Append current message
        formattedContents.push({
          role: "user",
          parts: [{ text: message }]
        });

        const response = await client.models.generateContent({
          model: "gemini-3.5-flash",
          contents: formattedContents,
          config: {
            systemInstruction: systemInstruction,
            temperature: 0.8,
          },
        });

        const reply = response.text || "أهلاً بك! واجهت صعوبة بسيطة في تحضير الرد، لكني هنا دائماً لمساعدتك.";
        res.json({ reply });
      } else {
        // Fallback friendly Egyptian replies if Gemini isn't fully configured
        const normalizedMessage = message.toLowerCase();
        let fallbackReply = "يا هلا بيك في معرض النخبة! أنا البشمهندس أحمد تحت أمرك. منور المعرض يا فندم! قولّي حابب تستفسر عن إيه؟ ثلاجات، غسالات، شاشات، ولا تكييفات؟";

        if (normalizedMessage.includes("ثلاج") || normalizedMessage.includes("تلاجه")) {
          fallbackReply = "يا فندم اختيار الثلاجة ده أهم قرار في البيت! لو أسرتكم ٣ لـ ٤ أفراد، الـ ٤٥٠ لتر أو الـ ٥٠٦ لتر من سامسونج أو إل جي إنفيرتر ممتازة جداً وبتوفر في الكهرباء للنصف. توشيبا كمان خيار رائع وعملي وعمره طويل وضمان العربي ١٠ سنين. حابب تقارن موديل معين؟";
        } else if (normalizedMessage.includes("غسال") || normalizedMessage.includes("غساله")) {
          fallbackReply = "الغسالات بقى لعبتنا! لو بتغسلوا كتير وبتدوروا على الراحة، غسالة إل جي الـ ٩ كيلو الدفع المباشر (Direct Drive) بتعرف نوع لبسكم وتغسله بالبخار لتعقيمه ومبتعملش صوت نهائي. أما لو ميزانية اقتصادية ومساحيق عادية، غسالة توشيبا الـ ١١ كيلو فوق أوتوماتيك هتسد معاكم وتنجز أكبر بطانية!";
        } else if (normalizedMessage.includes("شاش") || normalizedMessage.includes("تلفز")) {
          fallbackReply = "الشاشات عشان السهرة تظبط! عندنا سامسونج ٦٥ بوصة الـ 4K بتديلك تفاصيل سينمائية ممتازة ومناسبة لكل العيلة وسعرها ذكي جداً. ولو بتلعب بلايستيشن ٥ أو بتعشق السواد والتباين المطلق، يبقى لازم وبدون تردد تدخل على الـ LG OLED Evo دي شاشة الأحلام بجد ومعدل تحديثها ١٢٠ هرتز!";
        } else if (normalizedMessage.includes("تكييف") || normalizedMessage.includes("برد") || normalizedMessage.includes("فريش") || normalizedMessage.includes("كاريير")) {
          fallbackReply = "الجو ولع وعايز تكييف يبرد قلبك؟ كاريير أوبتي ماكس الـ ٢.٢٥ حصان إنفيرتر هو ملك التبريد والاستقرار في عز الحر، وميشتكيش من ضغط الصيف وبيريحك في فاتورة النور. لو الغرفة صغيرة لحد ١٢ متر ومحتاج حاجة اقتصادية هادية، يبقى فريش سمارت الـ ١.٥ حصان ممتاز وقطع غياره متوفرة في كل مكان وضمانه ٥ سنين!";
        } else if (normalizedMessage.includes("عروس") || normalizedMessage.includes("جهاز") || normalizedMessage.includes("عايز اجهز")) {
          fallbackReply = "ألف مبروك مقدماً يا عريس/عروسة! ربنا يتمملكم على خير. نصيحة أخوية من البشمهندس أحمد: ابدأوا بالأساسيات أولاً (ثلاجة كفاءتها عالية، غسالة دفع مباشر تحافظ على اللبس، وتكييف للصالون أو غرفة النوم). سيبولنا ميزانيتكم التقريبية وأنا هظبطلكم باكيج أجهزة للنخبة تناسب فلوسكم ومعاها خلاط وميكروويف هدية من المعرض!";
        } else if (normalizedMessage.includes("سعر") || normalizedMessage.includes("بكام") || normalizedMessage.includes("خصم")) {
          fallbackReply = "أسعارنا في معرض النخبة أفضل أسعار في السوق يا فندم ومعانا كاش باك فوري! كمان بنعمل عروض ممتازة لأي حد بيجهز بيت كامل. ضيف الأجهزة اللي تحبها للسلة، واعمل 'طلب عرض أسعار' وهيجيلك كود خصم فوري يبرد قلبك!";
        }

        res.json({ reply: fallbackReply });
      }
    } catch (error: any) {
      console.error("Express API error:", error);
      res.status(500).json({ reply: "عفواً يا فندم، حصل هزة بسيطة في الشبكة عندي. اسألني تاني كده عينيا ليك!" });
    }
  });

  // Vite development vs production asset serving
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware mounted.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static production build from dist.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Appliances Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
