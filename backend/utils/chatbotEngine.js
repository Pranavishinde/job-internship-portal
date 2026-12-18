const {
    aptitudeQuestions,
    faqAnswers,
    interviewQuestionSets,
    quickActions,
    resumeGeneralTips,
    skillGuides,
    skillRoleMappings
} = require("../data/chatbotData");

const INTERVIEW_BATCH_SIZE = 5;

const skillAliases = {
    angular: "Angular",
    "angular js": "Angular",
    "angularjs": "Angular",
    backend: "Node.js",
    bootstrap: "CSS",
    dsa: "DSA",
    css: "CSS",
    "c++": "C++",
    django: "Django",
    excel: "Excel",
    express: "Express.js",
    "express.js": "Express.js",
    flask: "Flask",
    frontend: "Angular",
    "full stack": "Node.js",
    html: "HTML",
    java: "Java",
    javascript: "JavaScript",
    "machine learning": "Python",
    mongodb: "MongoDB",
    mysql: "SQL",
    node: "Node.js",
    "node.js": "Node.js",
    "power bi": "Power BI",
    python: "Python",
    react: "React",
    spring: "Spring Boot",
    "spring boot": "Spring Boot",
    sql: "SQL",
    typescript: "TypeScript"
};

function escapeRegex(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function normalizeText(value) {
    return typeof value === "string" ? value.trim().toLowerCase() : "";
}

function hasKeyword(text, keyword) {
    const pattern = new RegExp(`\\b${escapeRegex(keyword.toLowerCase())}\\b`, "i");
    return pattern.test(text);
}

function hasPhrase(text, phrases) {
    return phrases.some(phrase => text.includes(phrase));
}

function formatLines(lines) {
    return lines.filter(Boolean).join("\n");
}

function formatList(items) {
    return items.map(item => `- ${item}`).join("\n");
}

function extractSkills(message) {
    const text = normalizeText(message);
    const detectedSkills = [];

    Object.entries(skillAliases).forEach(([keyword, label]) => {
        if (hasKeyword(text, keyword) && !detectedSkills.includes(label)) {
            detectedSkills.push(label);
        }
    });

    return detectedSkills;
}

function buildHelpResponse() {
    return {
        intent: "help",
        quickReplies: quickActions.map(action => action.label),
        reply: formatLines([
            "I can help with career support inside this portal.",
            "",
            "Available modules:",
            "- Recommend job roles based on skills",
            "- Show available internships in the portal",
            "- Show available jobs in the portal",
            "- Aptitude Practice",
            "- Interview Preparation",
            "- Resume Tips",
            "- Skill Improvement Guidance",
            "- FAQ and portal help"
        ])
    };
}

function buildJobRecommendationResponse(message) {
    const skills = extractSkills(message);

    if (!skills.length) {
        return {
            intent: "job-recommendation",
            skillsDetected: [],
            quickReplies: [
                "I know Angular and Node.js",
                "I know Java and SQL",
                "I know Python and Django",
                "Show available internships"
            ],
            reply: formatLines([
                "Share your skills and I will suggest job roles, internship roles, and matching opportunities from the portal.",
                "Example: I know Angular and Node.js"
            ])
        };
    }

    const rankedMatches = skillRoleMappings
        .map(mapping => {
            const matchedSkills = mapping.skills.filter(skill => skills.includes(skill));
            return {
                ...mapping,
                matchedSkills,
                score: matchedSkills.length
            };
        })
        .filter(mapping => mapping.score > 0)
        .sort((left, right) => right.score - left.score);

    if (!rankedMatches.length) {
        return {
            intent: "job-recommendation",
            skillsDetected: skills,
            quickReplies: ["Available Internships", "Available Jobs", "Resume Tips"],
            reply: formatLines([
                `I detected these skills: ${skills.join(", ")}.`,
                "You can target roles like Software Developer Intern, Web Developer Intern, or Junior Developer.",
                "Add one backend skill and one project to make your profile stronger."
            ])
        };
    }

    const primaryMatch = rankedMatches[0];
    const secondaryRoles = rankedMatches
        .slice(1, 3)
        .map(mapping => mapping.jobRole)
        .filter(Boolean);

    return {
        intent: "job-recommendation",
        skillsDetected: skills,
        quickReplies: ["Available Internships", "Available Jobs", "Interview Prep"],
        reply: formatLines([
            `Recommended Job Role: ${primaryMatch.jobRole}`,
            `Recommended Internship Role: ${primaryMatch.internshipRole}`,
            `Matched Skills: ${primaryMatch.matchedSkills.join(", ")}`,
            `Why: ${primaryMatch.summary}`,
            secondaryRoles.length ? `Also consider: ${secondaryRoles.join(", ")}` : ""
        ])
    };
}

function getInterviewTopic(message) {
    const text = normalizeText(message);

    if (hasPhrase(text, ["hr", "human resources", "tell me about yourself"])) {
        return "hr";
    }

    if (hasPhrase(text, ["mern", "mern stack", "react", "mongodb", "mongo", "express", "express.js"])) {
        return "mern";
    }

    if (hasPhrase(text, ["java", "spring", "oops"])) {
        return "java";
    }

    if (hasPhrase(text, ["python", "django", "flask", "pandas", "numpy"])) {
        return "python";
    }

    if (hasPhrase(text, ["web", "angular", "javascript", "frontend", "html", "css", "node"])) {
        return "web";
    }

    return "";
}

function getInterviewTopicLabel(topic) {
    return topic === "mern" ? "MERN Stack Interview Questions" :
        topic === "hr" ? "HR Interview Questions" :
        topic === "java" ? "Java Interview Questions" :
        topic === "python" ? "Python Interview Questions" :
        "Web Development Interview Questions";
}

function buildInterviewTopicChoiceResponse() {
    return {
        intent: "interview-topic-choice",
        quickReplies: [
            "Web Development Interview Questions",
            "MERN Stack Interview Questions",
            "Java Interview Questions",
            "Python Interview Questions",
            "HR Interview Questions"
        ],
        reply: formatLines([
            "Which interview topic do you want to practice?",
            "",
            "Choose one:",
            "- Web Development",
            "- MERN Stack",
            "- Java",
            "- Python",
            "- HR"
        ])
    };
}

function isGenericInterviewRequest(text) {
    return [
        "interview",
        "interview questions",
        "interview prep",
        "interview preparation",
        "show interview questions",
        "show interview question",
        "technical questions",
        "technical question"
    ].includes(text);
}

function toTitleCase(value) {
    return value
        .split(/\s+/)
        .filter(Boolean)
        .map(word => word.length <= 3 ? word.toUpperCase() : word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

function extractUnknownInterviewTopic(message) {
    const text = normalizeText(message);
    const cleaned = text
        .replace(/\b(interview|questions?|prep|preparation|technical|practice|show|give|share|provide|some|me|please|for|on|about|topic|topics|of|the|a|an)\b/g, " ")
        .replace(/[^a-z0-9+#.\s-]/g, " ")
        .replace(/\s+/g, " ")
        .trim();

    if (!cleaned || cleaned.length < 2) {
        return "";
    }

    return toTitleCase(cleaned);
}

function buildUnknownInterviewTopicResponse(message) {
    const requestedTopic = extractUnknownInterviewTopic(message);

    if (!requestedTopic) {
        return buildInterviewTopicChoiceResponse();
    }

    return {
        intent: "interview-ai-topic",
        requestedTopic,
        quickReplies: [
            "Web Development Interview Questions",
            "MERN Stack Interview Questions",
            "Java Interview Questions",
            "Python Interview Questions",
            "HR Interview Questions"
        ],
        reply: formatLines([
            `I do not have stored questions for ${requestedTopic} yet.`,
            "If Gemini is configured, I can generate interview questions for this topic."
        ])
    };
}

function buildInterviewBatchResponse(topic, offset, options) {
    const selectedTopic = interviewQuestionSets[topic] ? topic : "web";
    const topicLabel = getInterviewTopicLabel(selectedTopic);
    const questionSet = interviewQuestionSets[selectedTopic] || interviewQuestionSets.web;
    const totalQuestions = questionSet.length;
    const normalizedOffset = Number.isFinite(Number(offset)) && Number(offset) >= 0 ? Number(offset) : 0;
    const batchStart = normalizedOffset >= totalQuestions ? 0 : normalizedOffset;
    const questionBatch = questionSet.slice(batchStart, batchStart + INTERVIEW_BATCH_SIZE);
    const batchEnd = batchStart + questionBatch.length;
    const hasMore = batchEnd < totalQuestions;
    const formattedQuestions = questionBatch.map((item, index) => formatLines([
        `Q${batchStart + index + 1}: ${item.question}`,
        `A: ${item.answer}`
    ]));
    const responseOptions = options || {};
    const lines = [
        responseOptions.replyTitle || topicLabel,
        "",
        responseOptions.introText || "",
        responseOptions.introText ? "" : "",
        `Showing ${batchStart + 1} to ${batchEnd} of ${totalQuestions} questions.`,
        "",
        formattedQuestions.join("\n\n")
    ];

    if (responseOptions.footerText) {
        lines.push("", responseOptions.footerText);
    }

    if (hasMore && !responseOptions.hideMoreHint) {
        lines.push("", 'Use "More Interview Questions" to continue.');
    }

    return {
        intent: "interview",
        topicKey: selectedTopic,
        topicLabel,
        questions: questionBatch,
        interviewTopicKey: selectedTopic,
        interviewOffset: batchStart,
        interviewNextOffset: hasMore ? batchEnd : null,
        interviewHasMore: hasMore,
        interviewTotal: totalQuestions,
        quickReplies: Array.isArray(responseOptions.quickReplies) && responseOptions.quickReplies.length ?
            responseOptions.quickReplies.filter(Boolean) :
            [
                hasMore ? "More Interview Questions" : "",
                "Recommend by Skills",
                "Resume Tips",
                "Aptitude Practice"
            ].filter(Boolean),
        reply: formatLines(lines)
    };
}

function buildInterviewResponse(message) {
    const text = normalizeText(message);
    const topic = getInterviewTopic(text);

    if (!topic && isGenericInterviewRequest(text)) {
        return buildInterviewTopicChoiceResponse();
    }

    if (!topic) {
        return buildUnknownInterviewTopicResponse(text);
    }

    return buildInterviewBatchResponse(topic, 0);
}

function getNextAptitudeQuestion(currentQuestionId, askedQuestionIds) {
    const seenQuestionIds = new Set(
        (Array.isArray(askedQuestionIds) ? askedQuestionIds : [])
        .filter(questionId => typeof questionId === "string" && aptitudeQuestions.some(item => item.id === questionId))
    );

    if (typeof currentQuestionId === "string" && currentQuestionId.trim()) {
        seenQuestionIds.add(currentQuestionId.trim());
    }

    let progressReset = false;
    let availableQuestions = aptitudeQuestions.filter(question => !seenQuestionIds.has(question.id));

    if (!availableQuestions.length) {
        progressReset = true;
        const currentId = typeof currentQuestionId === "string" ? currentQuestionId.trim() : "";
        availableQuestions = aptitudeQuestions.filter(question => question.id !== currentId);

        if (!availableQuestions.length) {
            availableQuestions = aptitudeQuestions.slice();
        }
    }

    const randomIndex = Math.floor(Math.random() * availableQuestions.length);
    const nextQuestion = availableQuestions[randomIndex];

    return {
        id: nextQuestion.id,
        question: nextQuestion.question,
        options: nextQuestion.options,
        progressReset
    };
}

function evaluateAptitudeAnswer(questionId, selectedOptionIndex) {
    const question = aptitudeQuestions.find(item => item.id === questionId);

    if (!question) {
        return {
            intent: "aptitude-result",
            isCorrect: false,
            quickReplies: ["Aptitude Practice"],
            reply: "I could not find that aptitude question. Please start a new practice question."
        };
    }

    const correctLabel = `${String.fromCharCode(65 + question.correctOptionIndex)}. ${question.options[question.correctOptionIndex]}`;
    const isCorrect = Number(selectedOptionIndex) === question.correctOptionIndex;

    return {
        intent: "aptitude-result",
        isCorrect,
        correctAnswer: correctLabel,
        officialExplanation: question.explanation,
        quickReplies: ["Next Aptitude Question", "Interview Prep", "Resume Tips"],
        reply: isCorrect ? formatLines([
            "Correct answer.",
            `Explanation: ${question.explanation}`
        ]) : formatLines([
            "Incorrect answer.",
            `Correct answer: ${correctLabel}`,
            `Explanation: ${question.explanation}`
        ])
    };
}

function buildResumeResponse(message) {
    const text = message.trim();
    const lowerText = normalizeText(message);
    const resumeText = lowerText.includes("resume:") ? text.slice(lowerText.indexOf("resume:") + 7).trim() : "";
    const targetedSuggestions = [];

    if (resumeText) {
        if (!/objective|summary|profile/i.test(resumeText)) {
            targetedSuggestions.push("Add a short objective or summary at the top.");
        }

        if (!/skills?/i.test(resumeText)) {
            targetedSuggestions.push("Add a dedicated skills section for tools, languages, and frameworks.");
        }

        if (!/project/i.test(resumeText)) {
            targetedSuggestions.push("Add 2 to 3 projects with technologies used and the features you built.");
        }

        if (resumeText.length > 1200) {
            targetedSuggestions.push("Shorten the content so it fits into one page.");
        }

        if (!/\d|improved|developed|built|created/i.test(resumeText)) {
            targetedSuggestions.push("Use action verbs and measurable impact where possible.");
        }
    }

    return {
        intent: "resume",
        quickReplies: ["Recommend by Skills", "Interview Prep", "Available Internships"],
        reply: formatLines([
            "Resume Improvement Tips",
            "",
            formatList(resumeGeneralTips),
            targetedSuggestions.length ? "" : "",
            targetedSuggestions.length ? "Suggestions for the resume text you shared:" : "",
            targetedSuggestions.length ? formatList(targetedSuggestions) : ""
        ])
    };
}

function buildSkillGuideResponse(message) {
    const text = normalizeText(message);
    const matchedGuide = skillGuides
        .map(guide => ({
            ...guide,
            score: guide.keywords.filter(keyword => text.includes(keyword)).length
        }))
        .sort((left, right) => right.score - left.score)[0];

    const guide = matchedGuide && matchedGuide.score > 0 ? matchedGuide : skillGuides[0];

    return {
        intent: "skill-guidance",
        quickReplies: ["Recommend by Skills", "Interview Prep", "Resume Tips"],
        reply: formatLines([
            guide.title,
            "",
            `Learning platforms: ${guide.platforms.join(", ")}`,
            "",
            "Practice strategies:",
            formatList(guide.strategies),
            "",
            `Project ideas: ${guide.projectIdeas.join(", ")}`
        ])
    };
}

function findFaqResponse(message) {
    const text = normalizeText(message);

    const match = faqAnswers.find(entry => entry.keywords.some(keyword => text.includes(keyword)));
    return match ? match.answer : "";
}

function isJobRecommendationRequest(message) {
    const text = normalizeText(message);
    const detectedSkills = extractSkills(message);

    return detectedSkills.length >= 2 || hasPhrase(text, [
        "job recommendation",
        "recommend job",
        "recommend by skills",
        "recommended role",
        "my skills",
        "i know",
        "skills are"
    ]);
}

function isInterviewRequest(message) {
    const text = normalizeText(message);

    return hasPhrase(text, [
        "interview",
        "technical question",
        "technical questions",
        "hr question",
        "hr questions",
        "python question",
        "python questions",
        "mongodb",
        "mongo",
        "mern",
        "react",
        "node",
        "express",
        "on python",
        "interview prep",
        "interview preparation"
    ]);
}

function isAptitudeRequest(message) {
    const text = normalizeText(message);

    return hasPhrase(text, [
        "aptitude",
        "mcq",
        "quiz",
        "reasoning question",
        "practice test"
    ]);
}

function isResumeRequest(message) {
    const text = normalizeText(message);

    if (text.includes("upload resume")) {
        return false;
    }

    return hasPhrase(text, [
        "resume tips",
        "improve resume",
        "resume improve",
        "resume:",
        "cv tips",
        "resume review"
    ]);
}

function isSkillGuideRequest(message) {
    const text = normalizeText(message);

    return hasPhrase(text, [
        "improve coding",
        "improve skill",
        "skill improvement",
        "learning platform",
        "practice strategy",
        "project ideas",
        "how to improve coding",
        "how to improve angular",
        "how to improve java",
        "how to improve python"
    ]);
}

function isAvailabilityRequest(message) {
    const text = normalizeText(message);
    const hasAvailabilityWord = hasPhrase(text, [
        "available",
        "show",
        "list",
        "opening",
        "openings",
        "vacancy",
        "vacancies",
        "opportunity",
        "opportunities"
    ]);

    const hasOpportunityType = hasPhrase(text, [
        "internship",
        "internships",
        "job",
        "jobs",
        "role",
        "roles"
    ]);

    return hasAvailabilityWord && hasOpportunityType;
}

function isOpportunityRequest(message) {
    const text = normalizeText(message);

    return isAvailabilityRequest(text) ||
        isJobRecommendationRequest(message) ||
        hasPhrase(text, [
            "internship",
            "internships",
            "intern",
            "job",
            "jobs",
            "job role",
            "job roles",
            "internship role",
            "internship roles",
            "recommend by skills",
            "career match"
        ]);
}

function getRequestedOpportunityType(message) {
    const text = normalizeText(message);
    const wantsInternship = hasPhrase(text, ["internship", "internships", "intern"]);
    const wantsJob = hasPhrase(text, ["job", "jobs", "role", "roles"]);

    if (wantsInternship && !wantsJob) {
        return "internship";
    }

    if (wantsJob && !wantsInternship) {
        return "job";
    }

    return "both";
}

function getStudentChatIntent(message) {
    const text = normalizeText(message);

    if (!text) {
        return "general";
    }

    if (isAptitudeRequest(text)) {
        return "aptitude";
    }

    if (isInterviewRequest(text)) {
        return "interview";
    }

    if (isResumeRequest(message)) {
        return "resume";
    }

    if (isOpportunityRequest(message)) {
        return "opportunity";
    }

    return "general";
}

function getAptitudeQuestionById(questionId) {
    const question = aptitudeQuestions.find(item => item.id === questionId);

    if (!question) {
        return null;
    }

    return {
        id: question.id,
        question: question.question,
        options: question.options,
        correctOptionIndex: question.correctOptionIndex,
        explanation: question.explanation
    };
}

function buildChatbotResponse(message) {
    const text = normalizeText(message);

    if (!text) {
        return null;
    }

    if (text === "help" || text === "faq" || text === "what can you do") {
        return buildHelpResponse();
    }

    if (isAptitudeRequest(text)) {
        return {
            intent: "aptitude",
            quickReplies: ["Next Aptitude Question", "Interview Prep"],
            question: getNextAptitudeQuestion(),
            reply: "Let us start aptitude practice. Choose one option below."
        };
    }

    if (isInterviewRequest(text)) {
        return buildInterviewResponse(text);
    }

    if (isResumeRequest(message)) {
        return buildResumeResponse(message);
    }

    if (isSkillGuideRequest(text)) {
        return buildSkillGuideResponse(text);
    }

    if (isJobRecommendationRequest(message)) {
        return buildJobRecommendationResponse(message);
    }

    const faqReply = findFaqResponse(text);
    if (faqReply) {
        return {
            intent: "faq",
            quickReplies: quickActions.map(action => action.label),
            reply: faqReply
        };
    }

    return null;
}

module.exports = {
    buildChatbotResponse,
    buildHelpResponse,
    buildInterviewBatchResponse,
    extractSkills,
    evaluateAptitudeAnswer,
    getAptitudeQuestionById,
    getRequestedOpportunityType,
    getNextAptitudeQuestion,
    getStudentChatIntent,
    isAvailabilityRequest,
    quickActions
};
