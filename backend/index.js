// require("dotenv").config();

// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const bcrypt = require("bcrypt");
// const { GoogleGenerativeAI } = require("@google/generative-ai");

// const User = require("./models/User");
// const Job = require("./models/Job");
// const Internship = require("./models/Internship");
// const Application = require("./models/Application");

// const app = express();

// app.use(express.json({ limit: "20mb" }));
// app.use(express.urlencoded({ extended: true, limit: "20mb" }));
// app.use(cors());

// const genAI = process.env.GEMINI_API_KEY ?
//     new GoogleGenerativeAI(process.env.GEMINI_API_KEY) :
//     null;

// function getPortalFallbackReply(message) {
//     const text = message.toLowerCase();

//     if (text.includes("login") || text.includes("sign in")) {
//         return "To login, open the login page, enter your username and password, select your role, and click Login.";
//     }

//     if (text.includes("register") || text.includes("signup") || text.includes("sign up")) {
//         return "To register, open the login page, switch to Signup, fill in your username, email, password, confirm password, choose your role, and submit the form.";
//     }

//     if (text.includes("apply") || text.includes("application")) {
//         return "To apply, log in as a student, complete your profile with at least your name and email, then open a job or internship and click Apply.";
//     }

//     if (text.includes("resume") || text.includes("photo") || text.includes("profile")) {
//         return "You can update your profile in the student dashboard. Add your name, email, location, education, skills, photo, and resume there.";
//     }

//     if (text.includes("company")) {
//         return "Companies can sign up with the company role, log in, post internships or jobs, and view applicants from the company dashboard.";
//     }

//     if (text.includes("student")) {
//         return "Students can sign up, log in, update their profile, browse jobs and internships, save favorites, and apply.";
//     }

//     if (text.includes("support") || text.includes("help") || text.includes("contact")) {
//         return "You can contact support at support@jobportal.com or call +91 98765 43210.";
//     }

//     return null;
// }

// function buildPortalPrompt(message) {
//     return `
// You are JobPortal Assistant for a job and internship portal.

// Answer only about:
// - login
// - signup
// - student dashboard
// - company dashboard
// - jobs
// - internships
// - applying
// - profile
// - resume upload
// - favorites
// - support

// Portal facts:
// - Students can sign up, log in, edit profile, upload photo and resume, browse jobs and internships, save favorites, and apply.
// - Companies can sign up, log in with the company role, post jobs or internships, and view applicants.
// - Students should complete profile details before applying.
// - Support email: support@jobportal.com
// - Support phone: +91 98765 43210

// Rules:
// - Keep answers short, simple, and helpful.
// - If the question is unrelated to the portal, reply exactly: "I can help only with JobPortal features and support."
// - If you are unsure, say you do not know instead of guessing.

// User question: ${message}
// `;
// }

// app.get("/", (req, res) => {
//     res.send("Server Running");
// });

// app.post("/signup", async(req, res) => {
//     try {
//         let { username, email, password, role } = req.body;

//         username = username.trim().toLowerCase();
//         email = email.trim().toLowerCase();

//         const existingUser = await User.findOne({
//             $or: [{ username }, { email }]
//         });

//         if (existingUser) {
//             return res.status(400).json({ message: "User already exists" });
//         }

//         const hashedPassword = await bcrypt.hash(password, 10);

//         const newUser = new User({
//             username,
//             email,
//             password: hashedPassword,
//             role
//         });

//         await newUser.save();

//         res.status(201).json({ message: "Signup successful!" });
//     } catch (error) {
//         console.error("Signup Error:", error);
//         res.status(500).json({ message: "Server error" });
//     }
// });

// app.post("/login", async(req, res) => {
//     try {
//         let { username, password, role } = req.body;

//         username = username.trim().toLowerCase();

//         if (process.env.ADMIN_USERNAME && username === process.env.ADMIN_USERNAME.trim().toLowerCase() && process.env.ADMIN_PASSWORD && password === process.env.ADMIN_PASSWORD && role === "admin") {
//             return res.json({
//                 message: "Admin login successful!",
//                 user: {
//                     username: "admin",
//                     role: "admin"
//                 }
//             });
//         }

//         const user = await User.findOne({ username });

//         if (!user) {
//             return res.status(400).json({ message: "Invalid username or password" });
//         }

//         const isMatch = await bcrypt.compare(password, user.password);

//         if (!isMatch) {
//             return res.status(400).json({ message: "Invalid username or password" });
//         }

//         if (user.role !== role) {
//             return res.status(400).json({ message: "Invalid role selection" });
//         }

//         user.lastLoginAt = new Date();
//         user.loginCount = (user.loginCount || 0) + 1;
//         await user.save();

//         res.json({
//             message: "Login successful!",
//             user: {
//                 id: user._id,
//                 username: user.username,
//                 email: user.email,
//                 role: user.role,
//                 lastLoginAt: user.lastLoginAt,
//                 loginCount: user.loginCount
//             }
//         });
//     } catch (error) {
//         console.error("Login Error:", error);
//         res.status(500).json({ message: "Server error" });
//     }
// });

// app.post("/apply", async(req, res) => {
//     try {
//         const { email, type, postId } = req.body;

//         let post;
//         if (type === "internship") {
//             post = await Internship.findById(postId);
//         } else {
//             post = await Job.findById(postId);
//         }

//         if (!post) {
//             return res.status(404).json({ message: "Post not found" });
//         }

//         const application = new Application({
//             studentEmail: email,
//             companyEmail: post.companyEmail,
//             postId,
//             postType: type
//         });

//         await application.save();

//         res.json({ success: true, message: "Applied successfully!" });
//     } catch (error) {
//         console.error("Apply Error:", error);
//         res.status(500).json({ message: "Server error" });
//     }
// });

// app.post("/chatbot", async(req, res) => {
//     try {
//         const { message } = req.body;

//         if (!message || !message.trim()) {
//             return res.status(400).json({ reply: "Please type a question." });
//         }

//         const fallbackReply = getPortalFallbackReply(message);
//         if (fallbackReply) {
//             return res.json({ reply: fallbackReply });
//         }

//         if (!genAI) {
//             return res.json({
//                 reply: "Chat assistant is not configured yet. Add GEMINI_API_KEY in the backend .env file."
//             });
//         }

//         const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
//         const result = await model.generateContent(buildPortalPrompt(message));
//         const reply = result.response.text();

//         res.json({
//             reply: reply && reply.trim() ?
//                 reply.trim() : "Sorry, I could not answer that right now."
//         });
//     } catch (error) {
//         console.error("Chatbot Error:", error.message);
//         res.status(500).json({
//             reply: "Sorry, the assistant is unavailable right now."
//         });
//     }
// });

// app.use("/jobs", require("./routes/job"));
// app.use("/internships", require("./routes/internship"));
// app.use("/profile", require("./routes/profile"));
// app.use("/company-login", require("./routes/companyLogin"));

// app.use((err, req, res, next) => {
//     if (err.type === "entity.too.large") {
//         return res.status(413).json({
//             message: "Uploaded file is too large. Please choose a smaller photo or resume."
//         });
//     }

//     console.error("Unhandled Error:", err);
//     res.status(500).json({ message: "Server error" });
// });

// const PORT = process.env.PORT || 5000;

// async function startServer() {
//     try {
//         await mongoose.connect(process.env.MONGO_URI);
//         console.log("✅ Connected to MongoDB Atlas");
//         app.listen(PORT, () => {
//             console.log(`🚀 Server running on port ${PORT}`);
//         });
//     } catch (error) {
//         console.error("Server Start Error:", error);
//     }
// }

// startServer();require("dotenv").config();require("dotenv").config();


require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const User = require("./models/User");
const Job = require("./models/Job");
const Internship = require("./models/Internship");
const Application = require("./models/Application");
const Chat = require("./models/Chat");
const Profile = require("./models/Profile");
const {
    buildChatbotResponse,
    buildHelpResponse,
    buildInterviewBatchResponse,
    extractSkills,
    evaluateAptitudeAnswer,
    getAptitudeQuestionById,
    getRequestedOpportunityType,
    getNextAptitudeQuestion,
    getStudentChatIntent,
    quickActions
} = require("./utils/chatbotEngine");

const app = express();

app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ extended: true, limit: "20mb" }));
app.use(cors());

const genAI = process.env.GEMINI_API_KEY ?
    new GoogleGenerativeAI(process.env.GEMINI_API_KEY) :
    null;

const CHAT_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";
const CHAT_HISTORY_LIMIT = 6;

function normalizeSessionId(sessionId) {
    if (typeof sessionId !== "string") return null;
    const trimmed = sessionId.trim();
    return trimmed ? trimmed.slice(0, 100) : null;
}

function includesAny(text, phrases) {
    return phrases.some(phrase => text.includes(phrase));
}

function getPortalFallbackReply(message) {
    const text = message.toLowerCase();

    if (includesAny(text, ["new here", "new to", "very new", "first time", "how to start", "where do i start", "getting started", "beginner", "confused"])) {
        return "No problem. Start with Login, choose Signup to create a student account, then complete your profile. After that you can browse jobs or internships and click Apply.";
    }

    if (includesAny(text, ["nervous", "worried", "scared", "afraid", "anxious", "fear"])) {
        return "It is okay to feel nervous. Take it one step at a time: create your account, complete your profile, upload your resume, then apply to beginner-friendly internships or jobs.";
    }

    if (includesAny(text, ["no internship", "no experience", "did not do any internship", "didn't do any internship", "never did internship", "not did any internship", "fresher"])) {
        return "That is okay. You can still apply as a fresher. Add your skills, education, resume, and any small projects to your profile, then apply for internships that match your skills.";
    }

    if (text === "why" || includesAny(text, ["why unavailable", "why assistant", "why this happened", "why this happen"])) {
        return "That message appears when the AI service cannot answer at that moment. I can still help with login, signup, applying, profile, internships, jobs, and support.";
    }

    if (text.includes("login") || text.includes("sign in")) {
        return "To login, open the login page, enter your username and password, select your role, and click Login.";
    }

    if (text.includes("register") || text.includes("signup") || text.includes("sign up")) {
        return "To register, open the login page, switch to Signup, fill in your username, email, password, confirm password, choose your role, and submit the form.";
    }

    if (text.includes("apply") || text.includes("application")) {
        return "To apply, log in as a student, complete your profile with at least your name and email, then open a job or internship and click Apply.";
    }

    if (includesAny(text, ["best internship", "internship", "internships", "find internship", "want internship", "looking for internship"])) {
        return "To find the best internship for you, log in as a student, complete your profile with your skills and education, then open the Internships or Recommended For You section to see matching opportunities.";
    }

    if (includesAny(text, ["best job", "jobs", "find job", "want job", "looking for job"])) {
        return "To find the best job for you, log in as a student, complete your profile with your skills and education, then open the Jobs or Recommended For You section to see matching opportunities.";
    }

    if (text.includes("resume") || text.includes("photo") || text.includes("profile")) {
        return "You can update your profile in the student dashboard. Add your name, email, location, education, skills, photo, and resume there.";
    }

    if (includesAny(text, ["company", "companies", "employer", "employers", "recruiter", "recruiters", "post job", "post jobs", "post internship", "post internships", "view applicants", "applicants", "hire"])) {
        return "Companies can sign up with the company role, log in, post internships or jobs, and view applicants from the company dashboard.";
    }

    if (text.includes("student")) {
        return "Students can sign up, log in, update their profile, browse jobs and internships, save favorites, and apply.";
    }

    if (text.includes("support") || text.includes("help") || text.includes("contact")) {
        return "You can contact support at support@jobportal.com or call +91 98765 43210.";
    }

    if (text.includes("forgot password") || text.includes("reset password")) {
        return "A reset-password feature is not added yet. Users currently need to log in with their registered password.";
    }

    if (text.includes("admin")) {
        return "Admin login is separate. Use the admin role on the login page with the configured admin credentials.";
    }

    return null;
}

function getPortalOfflineReply(message) {
    return getPortalFallbackReply(message) ||
        "I can still help with the basics: use Login to sign in or Signup, complete your student profile, then browse jobs or internships and click Apply. For support, contact support@jobportal.com or +91 98765 43210.";
}

function normalizeEmail(email) {
    return typeof email === "string" ? email.trim().toLowerCase() : "";
}

function uniqueNonEmptyValues(values, limit = 6) {
    return [...new Set(values
            .filter(Boolean)
            .map(value => String(value).trim())
            .filter(Boolean)
        )]
        .slice(0, limit);
}

function splitSkillValues(value) {
    if (typeof value !== "string") {
        return [];
    }

    return value
        .split(/[,;/|]+/)
        .map(item => item.trim())
        .filter(Boolean);
}

function formatPortalOpportunity(post, type) {
    const label = type === "internship" ? "Internship" : "Job";
    const skills = post.skills || "skills not specified";
    const location = post.location || "location not specified";

    return `- ${post.title || label} at ${post.companyName || "Unknown company"} | Location: ${location} | Skills: ${skills}`;
}

function isPortalOpportunityQuestion(message) {
    const text = message.toLowerCase();
    const mentionsOpportunity = includesAny(text, [
        "internship",
        "internships",
        "intern",
        "job",
        "jobs",
        "opening",
        "openings",
        "opportunity",
        "opportunities"
    ]);

    const asksForAvailability = includesAny(text, [
        "available",
        "type",
        "types",
        "which",
        "what",
        "show",
        "list",
        "best",
        "want",
        "looking",
        "find"
    ]);

    return mentionsOpportunity && asksForAvailability;
}

async function buildPortalOpportunityGuidance(message) {
    const text = message.toLowerCase();

    if (!isPortalOpportunityQuestion(message)) {
        return "";
    }

    const wantsInternship = includesAny(text, ["internship", "internships", "intern"]);
    const wantsJob = includesAny(text, ["job", "jobs"]);
    const shouldLoadInternships = wantsInternship || !wantsJob;
    const shouldLoadJobs = wantsJob && !wantsInternship;

    const [internships, jobs] = await Promise.all([
        shouldLoadInternships ?
        Internship.find({ status: { $ne: "Closed" } }).sort({ createdAt: -1 }).limit(6).lean() :
        Promise.resolve([]),
        shouldLoadJobs ?
        Job.find().sort({ createdAt: -1 }).limit(6).lean() :
        Promise.resolve([])
    ]);

    const lines = [];

    if (shouldLoadInternships) {
        if (!internships.length) {
            lines.push("No internships are available in the portal right now.");
        } else {
            const categories = uniqueNonEmptyValues(internships.map(post => post.category || post.jobType || post.mode));
            const skills = uniqueNonEmptyValues(internships.flatMap(post => splitSkillValues(post.skills)), 8);

            lines.push(categories.length ?
                `Available internship types include: ${categories.join(", ")}.` :
                "Available internships are listed in the Internships section."
            );

            if (skills.length) {
                lines.push(`Common internship skills currently listed: ${skills.join(", ")}.`);
            }

            lines.push("Latest internships in the portal:");
            lines.push(internships.slice(0, 4).map(post => formatPortalOpportunity(post, "internship")).join("\n"));
        }
    }

    if (shouldLoadJobs) {
        if (!jobs.length) {
            lines.push("No jobs are available in the portal right now.");
        } else {
            const categories = uniqueNonEmptyValues(jobs.map(post => post.category || post.jobType || post.mode));
            const skills = uniqueNonEmptyValues(jobs.flatMap(post => splitSkillValues(post.skills)), 8);

            lines.push(categories.length ?
                `Available job types include: ${categories.join(", ")}.` :
                "Available jobs are listed in the Jobs section."
            );

            if (skills.length) {
                lines.push(`Common job skills currently listed: ${skills.join(", ")}.`);
            }

            lines.push("Latest jobs in the portal:");
            lines.push(jobs.slice(0, 4).map(post => formatPortalOpportunity(post, "job")).join("\n"));
        }
    }

    lines.push("For best matches, log in as a student, complete your skills in Profile, then open Recommended For You.");

    return lines.filter(Boolean).join("\n");
}

async function getRecentChatHistory(sessionId) {
    if (!sessionId) return [];

    const history = await Chat.find({ sessionId })
        .sort({ createdAt: -1 })
        .limit(CHAT_HISTORY_LIMIT)
        .lean();

    return history.reverse();
}

async function saveChatExchange(sessionId, userMessage, botReply, source) {
    if (!sessionId) return;

    try {
        await Chat.create({
            sessionId,
            userMessage,
            botReply,
            source
        });
    } catch (error) {
        console.error("Chat Save Error:", error.message);
    }
}

function buildHistoryBlock(history) {
    if (!history.length) {
        return "No previous conversation history.";
    }

    return history
        .map(entry => `User: ${entry.userMessage}\nAssistant: ${entry.botReply}`)
        .join("\n\n");
}

function isInterviewTopicChoiceFollowUp(history) {
    if (!Array.isArray(history) || !history.length) {
        return false;
    }

    const lastExchange = history[history.length - 1];
    const lastReply = typeof lastExchange.botReply === "string" ? lastExchange.botReply : "";

    return lastReply.includes("Which interview topic do you want to practice?");
}

function buildPortalPrompt(message, history, suggestedGuidance = "") {
    return `
You are JobPortal Assistant for a job and internship portal.

Answer only about:
- login
- signup
- student dashboard
- company dashboard
- jobs
- internships
- applying
- profile
- resume upload
- favorites
- support

Portal facts:
- Students can sign up, log in, edit profile, upload photo and resume, browse jobs and internships, save favorites, and apply.
- Companies can sign up, log in with the company role, post jobs or internships, and view applicants.
- Students should complete profile details before applying.
- Support email: support@jobportal.com
- Support phone: +91 98765 43210

Suggested portal guidance:
${suggestedGuidance || "No predefined guidance. Answer from the portal facts."}

Rules:
- Keep answers short, simple, and helpful.
- Use the suggested portal guidance when it matches the user's question, but write the reply naturally.
- Use previous conversation context when useful.
- If the student says they are new, nervous, confused, or have no internship experience, reassure them and give the next portal step.
- If the question is unrelated to the portal, reply exactly: "I can help only with JobPortal features and support."
- If you are unsure, say you do not know instead of guessing.

Previous conversation:
${buildHistoryBlock(history)}

Current user question:
${message}
`;
}

function buildOpportunityContext(matches) {
    if (!matches) {
        return "No portal opportunity context is needed for this request.";
    }

    const lines = [];

    if (matches.skills && matches.skills.length) {
        lines.push(`Detected skills: ${matches.skills.join(", ")}`);
    }

    lines.push("Matching internships:");
    lines.push(matches.internships && matches.internships.length ? matches.internships.join("\n") : "- No matching internships found.");
    lines.push("");
    lines.push("Matching jobs:");
    lines.push(matches.jobs && matches.jobs.length ? matches.jobs.join("\n") : "- No matching jobs found.");

    return lines.join("\n");
}

function buildStudentAssistantPrompt(message, history, intent, matches) {
    return `
You are Career Assistant for the student dashboard of a job and internship portal.

You help students with:
- job role suggestions
- internships and jobs available in the portal
- resume improvement
- interview preparation
- aptitude preparation
- skill improvement guidance
- portal FAQs for students

Current request type: ${intent}

Rules:
- Keep answers practical, short, and student-friendly.
- For interview requests, give concise preparation tips, likely questions, and short sample answers when helpful.
- For resume requests, give specific improvements and review pasted resume content if the user shares it.
- For opportunity requests, use the portal opportunity context below and do not invent portal jobs or internships.
- For general requests, answer with career guidance or student portal help in simple language.
- Use simple language.

Previous conversation:
${buildHistoryBlock(history)}

Portal opportunity context:
${buildOpportunityContext(matches)}

Current user message:
${message}
`;
}

function buildAptitudeCoachPrompt(question, selectedOptionIndex, responsePayload) {
    const selectedOption = Number.isInteger(selectedOptionIndex) &&
        selectedOptionIndex >= 0 &&
        selectedOptionIndex < question.options.length ?
        `${String.fromCharCode(65 + selectedOptionIndex)}. ${question.options[selectedOptionIndex]}` :
        "Unknown";

    const formattedOptions = question.options
        .map((option, index) => `${String.fromCharCode(65 + index)}. ${option}`)
        .join("\n");

    return `
You are an aptitude coach for students preparing for interviews and placement tests.

Use the official solution below as the source of truth.

Official question:
${question.question}

Options:
${formattedOptions}

Student selected:
${selectedOption}

Official result:
${responsePayload.isCorrect ? "Correct" : "Incorrect"}

Official correct answer:
${responsePayload.correctAnswer}

Official explanation:
${question.explanation}

Instructions:
- Respect the official answer and explanation exactly.
- Give a short, beginner-friendly explanation in 2 or 3 lines.
- Then add one short line explaining why the selected option was correct or incorrect.
- Keep the response concise and well formatted.
`;
}

function buildAptitudeHybridReply(responsePayload, aiCoachReply) {
    return [
        responsePayload.isCorrect ? "Correct answer." : "Incorrect answer.",
        !responsePayload.isCorrect && responsePayload.correctAnswer ? `Correct answer: ${responsePayload.correctAnswer}` : "",
        "",
        "Gemini Explanation:",
        aiCoachReply
    ].filter(Boolean).join("\n");
}

function buildInterviewCoachPrompt(message, responsePayload) {
    const questions = Array.isArray(responsePayload.questions) ? responsePayload.questions : [];
    const formattedQuestions = questions
        .map((item, index) => [
            `Q${index + 1}: ${item.question}`,
            `Base answer: ${item.answer}`
        ].join("\n"))
        .join("\n\n");

    return `
You are an interview coach for students preparing for placements and internships.

Use the predefined interview set below as the source of truth.

Student request:
${message}

Interview topic:
${responsePayload.topicLabel || "Interview Preparation"}

Predefined interview set:
${formattedQuestions}

Instructions:
- Do not replace the predefined interview questions above.
- First write a short section titled "Answer Guidance" with 3 or 4 concise points on how to answer these questions well.
- Then write a short section titled "Extra Practice Questions" with 2 new questions for the same topic.
- For each extra question, include a short sample answer in 1 or 2 lines.
- Keep the response concise, practical, and student-friendly.
`;
}

function buildUnknownInterviewTopicPrompt(message, requestedTopic) {
    return `
You are an interview coach for students preparing for placements and internships.

The student requested interview preparation for this topic:
${requestedTopic}

Original student request:
${message}

Instructions:
- Generate useful interview preparation for the requested topic.
- Do not say the portal lacks this topic.
- Keep it beginner-friendly and practical.
- Start with the title "${requestedTopic} Interview Questions".
- Give 5 interview questions.
- For each question, include a short answer in 1 or 2 lines.
- Add a short "Answer Guidance" section with 3 concise tips.
- Do not invent company-specific facts.
`;
}

function getGeminiFailureReason(error) {
    const message = error && error.message ? error.message : "";

    if (message.includes("429") || message.toLowerCase().includes("quota")) {
        return "Gemini quota is reached right now";
    }

    if (message.toLowerCase().includes("api key")) {
        return "Gemini API key is not valid right now";
    }

    return "Gemini could not answer right now";
}

function buildUnknownInterviewTopicFallbackPayload(responsePayload, reason) {
    const requestedTopic = responsePayload.requestedTopic || "This Topic";

    return {
        ...responsePayload,
        intent: "interview",
        source: "module",
        topicLabel: `${requestedTopic} Interview Questions`,
        quickReplies: [
            "Interview Prep",
            "Recommend by Skills",
            "Resume Tips",
            "Aptitude Practice"
        ],
        reply: [
            `${requestedTopic} Interview Questions`,
            "",
            `${reason}, so here are starter questions from the portal fallback.`,
            "",
            `Q1: What is ${requestedTopic}, and where is it commonly used?`,
            `A: Explain the basic purpose of ${requestedTopic} and mention one real use case.`,
            "",
            `Q2: What are the main features or services in ${requestedTopic}?`,
            "A: Name the most important parts and explain each in simple words.",
            "",
            `Q3: Describe one project where you used ${requestedTopic}.`,
            "A: Explain the problem, your role, tools used, and the result.",
            "",
            `Q4: What are common challenges when working with ${requestedTopic}?`,
            "A: Mention setup, security, performance, debugging, or deployment issues.",
            "",
            `Q5: What best practices should beginners follow in ${requestedTopic}?`,
            "A: Talk about clean setup, documentation, security, testing, and continuous learning.",
            "",
            "Answer Guidance:",
            "- Start with a simple definition.",
            "- Add one project or practical example.",
            "- Keep answers short, clear, and honest."
        ].join("\n")
    };
}

function buildStructuredReplyForHistory(payload) {
    const lines = [payload.reply];

    if (payload.question) {
        lines.push(`Question: ${payload.question.question}`);
        payload.question.options.forEach((option, index) => {
            lines.push(`${String.fromCharCode(65 + index)}. ${option}`);
        });
    }

    return lines.filter(Boolean).join("\n");
}

function normalizeMessageText(message) {
    return typeof message === "string" ? message.trim().toLowerCase() : "";
}

function scoreOpportunity(post, skills, messageText) {
    const searchableText = [
        post.title,
        post.companyName,
        post.skills,
        post.description,
        post.category,
        post.location,
        post.mode,
        post.jobType
    ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

    let score = 0;

    skills.forEach(skill => {
        if (searchableText.includes(skill.toLowerCase())) {
            score += 4;
        }
    });

    ["frontend", "backend", "full stack", "java", "python", "angular", "node", "sql", "remote"].forEach(keyword => {
        if (messageText.includes(keyword) && searchableText.includes(keyword)) {
            score += 2;
        }
    });

    return score;
}

function formatOpportunityLine(post, type) {
    const salaryOrStipend = post.salary || post.paidStatus || "Not specified";
    const skills = post.skills || "Not specified";
    const extra = type === "internship" ?
        `Duration: ${post.duration || "Not specified"}` :
        `Experience: ${post.experience || "Not specified"}`;

    return `- ${post.title || "Untitled"} at ${post.companyName || "Unknown company"} | Skills: ${skills} | Location: ${post.location || "Not specified"} | ${extra} | ${type === "internship" ? "Stipend" : "Salary"}: ${salaryOrStipend}`;
}

async function findCareerMatches(message) {
    const skills = extractSkills(message);
    const messageText = normalizeMessageText(message);
    const requestedType = getRequestedOpportunityType(message);

    const shouldLoadInternships = requestedType !== "job";
    const shouldLoadJobs = requestedType !== "internship";

    const [internships, jobs] = await Promise.all([
        shouldLoadInternships ?
        Internship.find({ status: { $ne: "Closed" } }).sort({ createdAt: -1 }).limit(40).lean() :
        Promise.resolve([]),
        shouldLoadJobs ?
        Job.find().sort({ createdAt: -1 }).limit(40).lean() :
        Promise.resolve([])
    ]);

    const rankPosts = (posts, type) => {
        const ranked = posts
            .map(post => ({
                post,
                score: scoreOpportunity(post, skills, messageText)
            }))
            .filter(item => skills.length ? item.score > 0 : true)
            .sort((left, right) => {
                if (right.score !== left.score) {
                    return right.score - left.score;
                }

                const rightDate = right.post.createdAt ? new Date(right.post.createdAt).getTime() : 0;
                const leftDate = left.post.createdAt ? new Date(left.post.createdAt).getTime() : 0;
                return rightDate - leftDate;
            })
            .slice(0, 4)
            .map(item => formatOpportunityLine(item.post, type));

        return ranked;
    };

    return {
        internships: rankPosts(internships, "internship"),
        jobs: rankPosts(jobs, "job"),
        requestedType,
        skills
    };
}

function buildAvailabilityReply(message, matches) {
    const parts = [];
    const skillsLine = matches.skills.length ?
        `Skills detected: ${matches.skills.join(", ")}` :
        "";
    const noResults = !matches.internships.length && !matches.jobs.length;

    if (skillsLine) {
        parts.push(skillsLine, "");
    }

    if (matches.requestedType !== "job") {
        parts.push("Available Internships:");
        parts.push(matches.internships.length ? matches.internships.join("\n") : "- No matching internships found right now.");
        parts.push("");
    }

    if (matches.requestedType !== "internship") {
        parts.push("Available Jobs:");
        parts.push(matches.jobs.length ? matches.jobs.join("\n") : "- No matching jobs found right now.");
        parts.push("");
    }

    if (noResults) {
        parts.push("Try asking with skills like Angular, Java, Python, SQL, or Node.js for better matching.");
    }

    return {
        intent: "availability",
        quickReplies: ["Recommend by Skills", "Interview Prep", "Resume Tips"],
        reply: parts.filter(Boolean).join("\n")
    };
}

function enrichCareerReply(basePayload, matches) {
    const parts = [basePayload.reply];

    if (matches.internships.length) {
        parts.push("", "Matching Internships In Portal:", matches.internships.join("\n"));
    }

    if (matches.jobs.length) {
        parts.push("", "Matching Jobs In Portal:", matches.jobs.join("\n"));
    }

    if (!matches.internships.length && !matches.jobs.length) {
        parts.push("", "No exact matching opportunities are available in the portal right now.");
    }

    return {
        ...basePayload,
        quickReplies: ["Available Internships", "Available Jobs", "Interview Prep"],
        reply: parts.join("\n")
    };
}

function buildStudentAssistantFallbackPayload(message, intent, matches) {
    const structuredResponse = buildChatbotResponse(message);

    if (intent === "opportunity" && matches) {
        if (structuredResponse && structuredResponse.intent === "job-recommendation") {
            return enrichCareerReply(structuredResponse, matches);
        }

        return buildAvailabilityReply(message, matches);
    }

    if (structuredResponse) {
        return structuredResponse;
    }

    return buildHelpResponse();
}

async function generateGeminiText(prompt) {
    if (!genAI) {
        return "";
    }

    const model = genAI.getGenerativeModel({ model: CHAT_MODEL });
    const result = await model.generateContent(prompt);
    return result.response.text().trim();
}

async function handlePortalChatRequest(message, sessionId) {
    const fallbackReply = getPortalFallbackReply(message);
    const opportunityGuidance = await buildPortalOpportunityGuidance(message);
    const suggestedGuidance = opportunityGuidance || fallbackReply;

    if (!genAI) {
        const reply = suggestedGuidance || getPortalOfflineReply(message);
        await saveChatExchange(sessionId, message, reply, "fallback");
        return { reply, source: "fallback" };
    }

    try {
        const history = await getRecentChatHistory(sessionId);
        const reply = await generateGeminiText(buildPortalPrompt(message, history, suggestedGuidance)) ||
            suggestedGuidance ||
            getPortalOfflineReply(message);

        await saveChatExchange(sessionId, message, reply, "ai");
        return { reply, source: "ai" };
    } catch (error) {
        console.error("Portal AI Error:", error.message);
        const reply = suggestedGuidance || getPortalOfflineReply(message);
        await saveChatExchange(sessionId, message, reply, "fallback");
        return { reply, source: "fallback" };
    }
}

async function handleStudentAssistantAIRequest(message, sessionId, intent) {
    const shouldLoadMatches = intent === "opportunity";
    const matches = shouldLoadMatches ? await findCareerMatches(message) : null;

    if (!genAI) {
        const fallbackPayload = buildStudentAssistantFallbackPayload(message, intent, matches);
        await saveChatExchange(sessionId, message, buildStructuredReplyForHistory(fallbackPayload), "module");
        return {
            ...fallbackPayload,
            source: "module"
        };
    }

    try {
        const history = await getRecentChatHistory(sessionId);
        const reply = await generateGeminiText(
            buildStudentAssistantPrompt(message, history, intent, matches)
        ) || "Sorry, I could not answer that right now.";

        await saveChatExchange(sessionId, message, reply, "ai");

        return {
            reply,
            quickReplies: quickActions.map(action => action.label),
            source: "ai"
        };
    } catch (error) {
        console.error("Student Assistant AI Error:", error.message);

        const fallbackPayload = buildStudentAssistantFallbackPayload(message, intent, matches);
        await saveChatExchange(sessionId, message, buildStructuredReplyForHistory(fallbackPayload), "module");

        return {
            ...fallbackPayload,
            source: "module"
        };
    }
}

async function enrichAptitudeAnswerWithAI(questionId, selectedOptionIndex, responsePayload) {
    if (!genAI) {
        return responsePayload;
    }

    const question = getAptitudeQuestionById(questionId);
    if (!question) {
        return responsePayload;
    }

    try {
        const aiCoachReply = await generateGeminiText(
            buildAptitudeCoachPrompt(question, selectedOptionIndex, responsePayload)
        );

        if (!aiCoachReply) {
            return responsePayload;
        }

        return {
            ...responsePayload,
            reply: buildAptitudeHybridReply(responsePayload, aiCoachReply)
        };
    } catch (error) {
        console.error("Aptitude AI Enhancement Error:", error.message);
        return responsePayload;
    }
}

async function enrichInterviewResponseWithAI(message, responsePayload) {
    if (!genAI || !responsePayload || responsePayload.intent !== "interview") {
        return responsePayload;
    }

    if (!Array.isArray(responsePayload.questions) || !responsePayload.questions.length) {
        return responsePayload;
    }

    try {
        const aiCoachReply = await generateGeminiText(
            buildInterviewCoachPrompt(message, responsePayload)
        );

        if (!aiCoachReply) {
            return responsePayload;
        }

        return {
            ...responsePayload,
            reply: `${responsePayload.reply}\n\nGemini Guidance:\n${aiCoachReply}`
        };
    } catch (error) {
        console.error("Interview AI Enhancement Error:", error.message);
        return responsePayload;
    }
}

async function generateUnknownInterviewTopicWithAI(message, responsePayload) {
    if (!responsePayload || responsePayload.intent !== "interview-ai-topic") {
        return responsePayload;
    }

    if (!genAI) {
        return buildUnknownInterviewTopicFallbackPayload(responsePayload, "Gemini is not configured");
    }

    try {
        const requestedTopic = responsePayload.requestedTopic || "this topic";
        const aiReply = await generateGeminiText(
            buildUnknownInterviewTopicPrompt(message, requestedTopic)
        );

        if (!aiReply) {
            return buildUnknownInterviewTopicFallbackPayload(responsePayload, "Gemini returned an empty answer");
        }

        return {
            ...responsePayload,
            intent: "interview",
            source: "ai",
            topicLabel: `${requestedTopic} Interview Questions`,
            quickReplies: [
                "Interview Prep",
                "Recommend by Skills",
                "Resume Tips",
                "Aptitude Practice"
            ],
            reply: aiReply
        };
    } catch (error) {
        console.error("Unknown Interview Topic AI Error:", error.message);
        return buildUnknownInterviewTopicFallbackPayload(responsePayload, getGeminiFailureReason(error));
    }
}

app.get("/", (req, res) => {
    res.send("Server Running");
});

app.post("/signup", async(req, res) => {
    try {
        let { username, email, password, role } = req.body;

        username = username.trim().toLowerCase();
        email = email.trim().toLowerCase();

        const existingUser = await User.findOne({
            $or: [{ username }, { email }]
        });

        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            username,
            email,
            password: hashedPassword,
            role
        });

        await newUser.save();

        res.status(201).json({ message: "Signup successful!" });
    } catch (error) {
        console.error("Signup Error:", error);
        res.status(500).json({ message: "Server error" });
    }
});

app.post("/login", async(req, res) => {
    try {
        let { username, password, role } = req.body;

        username = username.trim().toLowerCase();

        if (process.env.ADMIN_USERNAME && username === process.env.ADMIN_USERNAME.trim().toLowerCase() && process.env.ADMIN_PASSWORD && password === process.env.ADMIN_PASSWORD && role === "admin") {
            return res.json({
                message: "Admin login successful!",
                user: {
                    id: "admin",
                    username: "admin",
                    email: "admin@interconnect.local",
                    role: "admin"
                }
            });
        }

        const user = await User.findOne({ username });

        if (!user) {
            return res.status(400).json({ message: "Invalid username or password" });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: "Invalid username or password" });
        }

        if (user.role !== role) {
            return res.status(400).json({ message: "Invalid role selection" });
        }

        user.lastLoginAt = new Date();
        user.loginCount = (user.loginCount || 0) + 1;
        await user.save();

        res.json({
            message: "Login successful!",
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role,
                lastLoginAt: user.lastLoginAt,
                loginCount: user.loginCount
            }
        });
    } catch (error) {
        console.error("Login Error:", error);
        res.status(500).json({ message: "Server error" });
    }
});

app.post("/apply", async(req, res) => {
    try {
        const { email, type, postId } = req.body;

        let post;
        if (type === "internship") {
            post = await Internship.findById(postId);
        } else {
            post = await Job.findById(postId);
        }

        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        let resume = null;
        const user = await User.findOne({ email }).select("_id").lean();

        if (user) {
            const profile = await Profile.findOne({ userId: user._id }).select("resume").lean();
            resume = profile && profile.resume ? profile.resume : null;
        }

        const application = new Application({
            studentEmail: email,
            companyEmail: post.companyEmail,
            postId,
            postType: type,
            resume
        });

        await application.save();

        res.json({ success: true, message: "Applied successfully!" });
    } catch (error) {
        console.error("Apply Error:", error);
        res.status(500).json({ message: "Server error" });
    }
});

async function findFavoritePost(type, postId) {
    if (!["internship", "job"].includes(type) || !mongoose.Types.ObjectId.isValid(postId)) {
        return null;
    }

    const Model = type === "internship" ? Internship : Job;
    return Model.findById(postId).lean();
}

async function buildFavoritePosts(user) {
    const favorites = Array.isArray(user.favorites) ? user.favorites : [];
    const favoritePosts = await Promise.all(
        favorites.map(async favorite => {
            const post = await findFavoritePost(favorite.type, favorite.postId);

            if (!post) {
                return null;
            }

            return {
                ...post,
                favoriteType: favorite.type,
                postType: favorite.type
            };
        })
    );

    return favoritePosts.filter(Boolean);
}

app.get("/favorites/:email", async(req, res) => {
    try {
        const email = normalizeEmail(req.params.email);

        if (!email) {
            return res.status(400).json({ success: false, message: "Email is required" });
        }

        const user = await User.findOne({ email, role: "student" }).lean();

        if (!user) {
            return res.status(404).json({ success: false, message: "Student not found" });
        }

        const favorites = await buildFavoritePosts(user);
        res.json({ success: true, favorites });
    } catch (error) {
        console.error("Load Favorites Error:", error);
        res.status(500).json({ success: false, message: "Failed to load favorites" });
    }
});

app.post("/favorites", async(req, res) => {
    try {
        const email = normalizeEmail(req.body.email);
        const type = typeof req.body.type === "string" ? req.body.type.trim().toLowerCase() : "";
        const postId = typeof req.body.postId === "string" ? req.body.postId.trim() : "";

        if (!email || !type || !postId) {
            return res.status(400).json({ success: false, message: "Email, type, and post ID are required" });
        }

        if (!["internship", "job"].includes(type)) {
            return res.status(400).json({ success: false, message: "Invalid favorite type" });
        }

        const post = await findFavoritePost(type, postId);

        if (!post) {
            return res.status(404).json({ success: false, message: "Post not found" });
        }

        const user = await User.findOne({ email, role: "student" });

        if (!user) {
            return res.status(404).json({ success: false, message: "Student not found" });
        }

        if (!Array.isArray(user.favorites)) {
            user.favorites = [];
        }

        const alreadySaved = user.favorites.some(favorite =>
            String(favorite.postId) === postId && favorite.type === type
        );

        if (!alreadySaved) {
            user.favorites.push({ postId, type });
            await user.save();
        }

        const favorites = await buildFavoritePosts(user);
        res.json({ success: true, message: "Favorite saved", favorites });
    } catch (error) {
        console.error("Save Favorite Error:", error);
        res.status(500).json({ success: false, message: "Failed to save favorite" });
    }
});

app.delete("/favorites/:email/:type/:postId", async(req, res) => {
    try {
        const email = normalizeEmail(req.params.email);
        const type = typeof req.params.type === "string" ? req.params.type.trim().toLowerCase() : "";
        const postId = typeof req.params.postId === "string" ? req.params.postId.trim() : "";

        if (!email || !type || !postId) {
            return res.status(400).json({ success: false, message: "Email, type, and post ID are required" });
        }

        const user = await User.findOne({ email, role: "student" });

        if (!user) {
            return res.status(404).json({ success: false, message: "Student not found" });
        }

        if (!Array.isArray(user.favorites)) {
            user.favorites = [];
        }

        user.favorites = user.favorites.filter(favorite =>
            !(String(favorite.postId) === postId && favorite.type === type)
        );
        await user.save();

        const favorites = await buildFavoritePosts(user);
        res.json({ success: true, message: "Favorite removed", favorites });
    } catch (error) {
        console.error("Remove Favorite Error:", error);
        res.status(500).json({ success: false, message: "Failed to remove favorite" });
    }
});

app.get("/admin/jobs", async(req, res) => {
    try {
        const jobs = await Job.find().sort({ createdAt: -1 });
        res.json(jobs);
    } catch (error) {
        console.error("Admin Jobs Error:", error);
        res.status(500).json({ message: "Failed to load jobs" });
    }
});

app.get("/admin/internships", async(req, res) => {
    try {
        const internships = await Internship.find().sort({ createdAt: -1 });
        res.json(internships);
    } catch (error) {
        console.error("Admin Internships Error:", error);
        res.status(500).json({ message: "Failed to load internships" });
    }
});

app.get("/admin/users", async(req, res) => {
    try {
        const users = await User.find().sort({ createdAt: -1 });
        res.json(users);
    } catch (error) {
        console.error("Admin Users Error:", error);
        res.status(500).json({ message: "Failed to load users" });
    }
});

app.get("/admin/applications", async(req, res) => {
    try {
        const applications = await Application.find().sort({ dateApplied: -1 });
        const enrichedApplications = await Promise.all(applications.map(async(application) => {
            const [student, job, internship] = await Promise.all([
                User.findOne({ email: application.studentEmail }).select("username email studentDetails"),
                Job.findById(application.postId).catch(() => null),
                Internship.findById(application.postId).catch(() => null)
            ]);

            const post = job || internship;
            return {
                ...application.toObject(),
                studentName: student?.studentDetails?.name || student?.username || application.studentEmail || "Unknown student",
                postTitle: post?.title || "Removed post",
                companyName: post?.companyName || application.companyEmail || "N/A",
                postStatus: post?.status || "Open"
            };
        }));

        res.json(enrichedApplications);
    } catch (error) {
        console.error("Admin Applications Error:", error);
        res.status(500).json({ message: "Failed to load applications" });
    }
});

app.patch("/admin/job/:id/status", async(req, res) => {
    try {
        const allowedStatuses = ["Pending", "Open", "Closed"];
        const status = typeof req.body.status === "string" ? req.body.status.trim() : "";

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({ message: "Invalid job status" });
        }

        const job = await Job.findByIdAndUpdate(req.params.id, { status }, { new: true });

        if (!job) {
            return res.status(404).json({ message: "Job not found" });
        }

        res.json({ success: true, message: "Job status updated", job });
    } catch (error) {
        console.error("Admin Update Job Status Error:", error);
        res.status(500).json({ message: "Failed to update job status" });
    }
});

app.patch("/admin/internship/:id/status", async(req, res) => {
    try {
        const allowedStatuses = ["Pending", "Open", "Closed"];
        const status = typeof req.body.status === "string" ? req.body.status.trim() : "";

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({ message: "Invalid internship status" });
        }

        const internship = await Internship.findByIdAndUpdate(req.params.id, { status }, { new: true });

        if (!internship) {
            return res.status(404).json({ message: "Internship not found" });
        }

        res.json({ success: true, message: "Internship status updated", internship });
    } catch (error) {
        console.error("Admin Update Internship Status Error:", error);
        res.status(500).json({ message: "Failed to update internship status" });
    }
});

app.delete("/admin/job/:id", async(req, res) => {
    try {
        const deletedJob = await Job.findByIdAndDelete(req.params.id);

        if (!deletedJob) {
            return res.status(404).json({ message: "Job not found" });
        }

        res.json({ success: true, message: "Job deleted successfully" });
    } catch (error) {
        console.error("Admin Delete Job Error:", error);
        res.status(500).json({ message: "Failed to delete job" });
    }
});

app.delete("/admin/internship/:id", async(req, res) => {
    try {
        const deletedInternship = await Internship.findByIdAndDelete(req.params.id);

        if (!deletedInternship) {
            return res.status(404).json({ message: "Internship not found" });
        }

        res.json({ success: true, message: "Internship deleted successfully" });
    } catch (error) {
        console.error("Admin Delete Internship Error:", error);
        res.status(500).json({ message: "Failed to delete internship" });
    }
});

app.delete("/admin/user/:id", async(req, res) => {
    try {
        const deletedUser = await User.findByIdAndDelete(req.params.id);

        if (!deletedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json({ success: true, message: "User deleted successfully" });
    } catch (error) {
        console.error("Admin Delete User Error:", error);
        res.status(500).json({ message: "Failed to delete user" });
    }
});

app.get("/chatbot/quick-actions", (req, res) => {
    res.json({ actions: quickActions });
});

app.get("/chatbot/interview-questions", async(req, res) => {
    const topicKey = typeof req.query.topicKey === "string" ? req.query.topicKey.trim().toLowerCase() : "";
    const offset = Number(req.query.offset);
    const sessionId = normalizeSessionId(req.query.sessionId);

    try {
        const responsePayload = buildInterviewBatchResponse(topicKey || "web", offset);
        const progressLabel = responsePayload.interviewHasMore ?
            `Interview questions ${responsePayload.interviewOffset + 1} to ${responsePayload.interviewNextOffset}` :
            `Interview questions ${responsePayload.interviewOffset + 1} to ${responsePayload.interviewTotal}`;

        await saveChatExchange(
            sessionId,
            `${progressLabel} for ${responsePayload.topicLabel}`,
            buildStructuredReplyForHistory(responsePayload),
            "module"
        );

        res.json({
            ...responsePayload,
            source: "module"
        });
    } catch (error) {
        console.error("Interview Question Error:", error.message);
        res.status(500).json({
            reply: "Sorry, I could not load interview questions right now.",
            source: "error"
        });
    }
});

app.get("/chatbot/aptitude-question", async(req, res) => {
    const currentQuestionId = typeof req.query.currentQuestionId === "string" ?
        req.query.currentQuestionId.trim() :
        "";
    const askedQuestionIds = Array.isArray(req.query.askedQuestionId) ?
        req.query.askedQuestionId :
        typeof req.query.askedQuestionId === "string" && req.query.askedQuestionId.trim() ?
        [req.query.askedQuestionId.trim()] :
        [];
    const sessionId = normalizeSessionId(req.query.sessionId);

    try {
        const question = getNextAptitudeQuestion(currentQuestionId, askedQuestionIds);
        const reply = currentQuestionId ?
            "Here is your next aptitude question." :
            "Let us start aptitude practice. Choose one option below.";

        await saveChatExchange(
            sessionId,
            currentQuestionId ? "Next aptitude question" : "Aptitude practice",
            buildStructuredReplyForHistory({ reply, question }),
            "module"
        );

        res.json({
            reply,
            intent: "aptitude",
            question,
            source: "module"
        });
    } catch (error) {
        console.error("Aptitude Question Error:", error.message);
        res.status(500).json({
            reply: "Sorry, I could not load an aptitude question right now.",
            source: "error"
        });
    }
});

app.post("/chatbot/aptitude-answer", async(req, res) => {
    const questionId = typeof req.body.questionId === "string" ? req.body.questionId.trim() : "";
    const selectedOptionIndex = Number(req.body.selectedOptionIndex);
    const sessionId = normalizeSessionId(req.body.sessionId);

    try {
        const basePayload = evaluateAptitudeAnswer(questionId, selectedOptionIndex);
        const responsePayload = await enrichAptitudeAnswerWithAI(
            questionId,
            selectedOptionIndex,
            basePayload
        );
        const responseSource = responsePayload.reply !== basePayload.reply ? "ai" : "module";

        await saveChatExchange(
            sessionId,
            `Aptitude answer for ${questionId}: ${selectedOptionIndex}`,
            responsePayload.reply,
            responseSource
        );

        res.json({
            ...responsePayload,
            source: responseSource
        });
    } catch (error) {
        console.error("Aptitude Answer Error:", error.message);
        res.status(500).json({
            reply: "Sorry, I could not validate that answer right now.",
            source: "error"
        });
    }
});

app.post("/portal-chatbot", async(req, res) => {
    const rawMessage = typeof req.body.message === "string" ? req.body.message : "";
    const message = rawMessage.trim();
    const sessionId = normalizeSessionId(req.body.sessionId);

    if (!message) {
        return res.status(400).json({ reply: "Please type a question." });
    }

    try {
        const responsePayload = await handlePortalChatRequest(message, sessionId);
        res.json(responsePayload);
    } catch (error) {
        console.error("Portal Chatbot Error:", error.message);
        const reply = "Sorry, the assistant is unavailable right now.";

        await saveChatExchange(sessionId, message, reply, "error");
        res.status(500).json({ reply, source: "error" });
    }
});

app.post("/chatbot", async(req, res) => {
    const rawMessage = typeof req.body.message === "string" ? req.body.message : "";
    const message = rawMessage.trim();
    const sessionId = normalizeSessionId(req.body.sessionId);

    if (!message) {
        return res.status(400).json({ reply: "Please type a question." });
    }

    try {
        let chatIntent = getStudentChatIntent(message);
        let effectiveMessage = message;

        if (chatIntent === "general" && sessionId) {
            const history = await getRecentChatHistory(sessionId);

            if (isInterviewTopicChoiceFollowUp(history)) {
                chatIntent = "interview";
                effectiveMessage = `interview questions on ${message}`;
            }
        }

        if (chatIntent === "aptitude") {
            const responsePayload = buildChatbotResponse(message);

            await saveChatExchange(
                sessionId,
                message,
                buildStructuredReplyForHistory(responsePayload),
                "module"
            );

            return res.json({
                ...responsePayload,
                source: "module"
            });
        }

        if (chatIntent === "interview") {
            const basePayload = buildChatbotResponse(effectiveMessage);

            if (!basePayload) {
                const responsePayload = buildHelpResponse();

                await saveChatExchange(
                    sessionId,
                    message,
                    buildStructuredReplyForHistory(responsePayload),
                    "module"
                );

                return res.json({
                    ...responsePayload,
                    source: "module"
                });
            }

            const responsePayload = basePayload && basePayload.intent === "interview-ai-topic" ?
                await generateUnknownInterviewTopicWithAI(effectiveMessage, basePayload) :
                await enrichInterviewResponseWithAI(effectiveMessage, basePayload);
            const responseSource = responsePayload.source ||
                (responsePayload.reply !== basePayload.reply ? "ai" : "module");

            await saveChatExchange(
                sessionId,
                message,
                buildStructuredReplyForHistory(responsePayload),
                responseSource
            );

            return res.json({
                ...responsePayload,
                source: responseSource
            });
        }

        const aiPayload = await handleStudentAssistantAIRequest(message, sessionId, chatIntent);
        res.json(aiPayload);
    } catch (error) {
        console.error("Chatbot Error:", error.message);
        const reply = "Sorry, the assistant is unavailable right now.";

        await saveChatExchange(sessionId, message, reply, "error");
        res.status(500).json({ reply, source: "error" });
    }
});

app.use("/jobs", require("./routes/job"));
app.use("/internships", require("./routes/internship"));
app.use("/profile", require("./routes/profile"));
app.use("/company-login", require("./routes/companyLogin"));

app.use((err, req, res, next) => {
    if (err.type === "entity.too.large") {
        return res.status(413).json({
            message: "Uploaded file is too large. Please choose a smaller photo or resume."
        });
    }

    console.error("Unhandled Error:", err);
    res.status(500).json({ message: "Server error" });
});

const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("✅ Connected to MongoDB Atlas");
        app.listen(PORT, () => {
            console.log(`🚀 Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server Start Error:", error);
    }
}

startServer();
