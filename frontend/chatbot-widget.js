(function() {
    const API_URL = "http://localhost:5000";
    const STORAGE_KEYS = {
        messages: "jobportal_assistant_messages_v2",
        session: "jobportal_assistant_session_v2",
        lastQuestion: "jobportal_assistant_last_question_v2",
        askedQuestions: "jobportal_assistant_asked_questions_v1",
        lastInterviewTopic: "jobportal_assistant_last_interview_topic_v1",
        lastInterviewOffset: "jobportal_assistant_last_interview_offset_v1"
    };

    const fallbackActions = [
        { id: "recommend-by-skills", label: "Recommend by Skills", prompt: "Recommend jobs based on my skills" },
        { id: "available-internships", label: "Available Internships", prompt: "Show available internships" },
        { id: "available-jobs", label: "Available Jobs", prompt: "Show available jobs" },
        { id: "aptitude-practice", label: "Aptitude Practice", prompt: "Aptitude Practice" },
        { id: "interview-questions", label: "Interview Prep", prompt: "Show interview questions" },
        { id: "resume-tips", label: "Resume Tips", prompt: "Resume Tips" }
    ];

    const state = {
        messages: [],
        quickActions: fallbackActions,
        lastQuestionId: localStorage.getItem(STORAGE_KEYS.lastQuestion) || "",
        askedQuestionIds: readStoredArray(STORAGE_KEYS.askedQuestions),
        lastDetectedSkills: [],
        lastInterviewTopicKey: localStorage.getItem(STORAGE_KEYS.lastInterviewTopic) || "",
        lastInterviewNextOffset: readStoredNumber(STORAGE_KEYS.lastInterviewOffset)
    };

    const elements = {
        launcher: document.getElementById("careerChatLauncher"),
        window: document.getElementById("careerChatWindow"),
        close: document.getElementById("careerChatClose"),
        clear: document.getElementById("careerChatClear"),
        actions: document.getElementById("careerChatActions"),
        messages: document.getElementById("careerChatMessages"),
        form: document.getElementById("careerChatForm"),
        input: document.getElementById("careerChatInput")
    };

    function readStoredArray(storageKey) {
        try {
            const parsed = JSON.parse(localStorage.getItem(storageKey) || "[]");
            return Array.isArray(parsed) ? parsed.filter(item => typeof item === "string" && item.trim()) : [];
        } catch (error) {
            return [];
        }
    }

    function readStoredNumber(storageKey) {
        const value = Number(localStorage.getItem(storageKey));
        return Number.isFinite(value) && value >= 0 ? value : 0;
    }

    function createId() {
        return `msg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    }

    function getStudentSkills() {
        const skillsInput = document.getElementById("skillsInput");
        return skillsInput && typeof skillsInput.value === "string" ? skillsInput.value.trim() : "";
    }

    function inferInterviewPrompt() {
        const contextualSkills = state.lastDetectedSkills.length ? state.lastDetectedSkills : [];
        const savedSkills = getStudentSkills();
        const normalizedSavedSkills = savedSkills
            .split(",")
            .map(item => item.trim())
            .filter(Boolean);
        const skills = contextualSkills.length ? contextualSkills : normalizedSavedSkills;
        const lowerSkills = skills.map(skill => skill.toLowerCase());

        const hasMernSkills =
            lowerSkills.includes("react") ||
            lowerSkills.includes("node.js") ||
            lowerSkills.includes("mongodb") ||
            lowerSkills.includes("express.js");

        if (hasMernSkills) {
            return "Show MERN Stack interview questions";
        }

        if (lowerSkills.includes("java") || lowerSkills.includes("spring boot")) {
            return "Show Java interview questions";
        }

        if (skills.length) {
            return `Show interview questions for ${skills.join(", ")}`;
        }

        return "Show interview questions";
    }

    function getTimeLabel() {
        return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    }

    function getSessionId() {
        let sessionId = localStorage.getItem(STORAGE_KEYS.session);

        if (!sessionId) {
            sessionId = `session_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
            localStorage.setItem(STORAGE_KEYS.session, sessionId);
        }

        return sessionId;
    }

    function saveMessages() {
        localStorage.setItem(STORAGE_KEYS.messages, JSON.stringify(state.messages));
    }

    function setLastQuestionId(questionId) {
        state.lastQuestionId = questionId || "";
        localStorage.setItem(STORAGE_KEYS.lastQuestion, state.lastQuestionId);
    }

    function setAskedQuestionIds(questionIds) {
        const normalizedIds = Array.from(new Set(
            (Array.isArray(questionIds) ? questionIds : [])
            .filter(questionId => typeof questionId === "string" && questionId.trim())
        ));
        state.askedQuestionIds = normalizedIds;
        localStorage.setItem(STORAGE_KEYS.askedQuestions, JSON.stringify(normalizedIds));
    }

    function rememberAskedQuestion(questionId) {
        if (!questionId || state.askedQuestionIds.includes(questionId)) {
            return;
        }

        setAskedQuestionIds(state.askedQuestionIds.concat(questionId));
    }

    function setInterviewProgress(topicKey, nextOffset) {
        state.lastInterviewTopicKey = topicKey || "";
        state.lastInterviewNextOffset = Number.isFinite(Number(nextOffset)) && Number(nextOffset) > 0 ? Number(nextOffset) : 0;

        if (state.lastInterviewTopicKey) {
            localStorage.setItem(STORAGE_KEYS.lastInterviewTopic, state.lastInterviewTopicKey);
        } else {
            localStorage.removeItem(STORAGE_KEYS.lastInterviewTopic);
        }

        if (state.lastInterviewNextOffset > 0) {
            localStorage.setItem(STORAGE_KEYS.lastInterviewOffset, String(state.lastInterviewNextOffset));
        } else {
            localStorage.removeItem(STORAGE_KEYS.lastInterviewOffset);
        }
    }

    function createMessage(sender, text, extras) {
        return {
            id: createId(),
            sender,
            text,
            time: getTimeLabel(),
            quickReplies: extras && extras.quickReplies ? extras.quickReplies : [],
            question: extras && extras.question ? extras.question : null,
            typing: extras && extras.typing ? true : false
        };
    }

    function addMessage(sender, text, extras) {
        const message = createMessage(sender, text, extras);
        state.messages.push(message);
        saveMessages();
        renderMessages();
        return message;
    }

    function removeTypingMessage() {
        state.messages = state.messages.filter(message => !message.typing);
        saveMessages();
        renderMessages();
    }

    function markQuestionAnswered(messageId, selectedOptionIndex) {
        state.messages = state.messages.map(message => {
            if (message.id !== messageId || !message.question) {
                return message;
            }

            return {
                ...message,
                question: {
                    ...message.question,
                    answered: true,
                    selectedOptionIndex
                }
            };
        });

        saveMessages();
        renderMessages();
    }

    function renderQuickActions() {
        elements.actions.innerHTML = "";

        state.quickActions.forEach(action => {
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = action.label;
            button.addEventListener("click", () => handleQuickAction(action));
            elements.actions.appendChild(button);
        });
    }

    function renderMessages() {
        elements.messages.innerHTML = "";

        if (!state.messages.length) {
            const emptyState = document.createElement("div");
            emptyState.className = "career-chat-empty-state";
            emptyState.textContent = "Start with a quick button or ask about jobs, aptitude, interviews, resumes, or skills.";
            elements.messages.appendChild(emptyState);
            return;
        }

        state.messages.forEach(message => {
            const row = document.createElement("div");
            row.className = `career-chat-row ${message.sender}`;

            const avatar = document.createElement("div");
            avatar.className = "career-chat-avatar";
            avatar.textContent = message.sender === "bot" ? "BOT" : "YOU";

            const wrap = document.createElement("div");
            wrap.className = "career-chat-bubble-wrap";

            const bubble = document.createElement("div");
            bubble.className = "career-chat-bubble";

            const text = document.createElement("p");
            text.textContent = message.text;
            bubble.appendChild(text);

            if (message.question) {
                bubble.appendChild(renderQuestionCard(message));
            }

            if (message.quickReplies && message.quickReplies.length) {
                bubble.appendChild(renderQuickReplyChips(message.quickReplies));
            }

            wrap.appendChild(bubble);

            const time = document.createElement("div");
            time.className = "career-chat-time";
            time.textContent = message.time;
            wrap.appendChild(time);

            row.appendChild(avatar);
            row.appendChild(wrap);
            elements.messages.appendChild(row);
        });

        elements.messages.scrollTop = elements.messages.scrollHeight;
    }

    function renderQuestionCard(message) {
        const questionCard = document.createElement("div");
        questionCard.className = "career-chat-question-card";

        const label = document.createElement("p");
        label.className = "career-chat-question-label";
        label.textContent = "Aptitude MCQ";
        questionCard.appendChild(label);

        const questionText = document.createElement("p");
        questionText.className = "career-chat-question-text";
        questionText.textContent = message.question.question;
        questionCard.appendChild(questionText);

        const optionsWrap = document.createElement("div");
        optionsWrap.className = "career-chat-options";

        message.question.options.forEach((option, index) => {
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = `${String.fromCharCode(65 + index)}. ${option}`;

            if (message.question.answered) {
                button.disabled = true;
                if (message.question.selectedOptionIndex === index) {
                    button.classList.add("selected");
                }
            } else {
                button.addEventListener("click", () => submitAptitudeAnswer(message.id, message.question, index));
            }

            optionsWrap.appendChild(button);
        });

        questionCard.appendChild(optionsWrap);
        return questionCard;
    }

    function renderQuickReplyChips(quickReplies) {
        const chipList = document.createElement("div");
        chipList.className = "career-chat-chip-list";

        quickReplies.forEach(label => {
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = label;
            button.addEventListener("click", () => handleQuickReply(label));
            chipList.appendChild(button);
        });

        return chipList;
    }

    function restoreMessages() {
        try {
            const savedMessages = JSON.parse(localStorage.getItem(STORAGE_KEYS.messages) || "[]");
            if (Array.isArray(savedMessages)) {
                state.messages = savedMessages;
            }
        } catch (error) {
            state.messages = [];
        }

        if (!state.messages.length) {
            addMessage(
                "bot",
                "Hello. I can recommend job roles from your skills, show available internships and jobs from this portal, give interview questions, start aptitude practice, share resume tips, and answer FAQs.",
                {
                    quickReplies: ["Recommend by Skills", "Available Internships", "Interview Prep", "Resume Tips"]
                }
            );
        } else {
            renderMessages();
        }
    }

    function clearChat() {
        state.messages = [];
        setLastQuestionId("");
        setAskedQuestionIds([]);
        setInterviewProgress("", 0);
        localStorage.removeItem(STORAGE_KEYS.messages);
        localStorage.removeItem(STORAGE_KEYS.session);
        restoreMessages();
    }

    function toggleChat(forceOpen) {
        const shouldOpen = typeof forceOpen === "boolean" ? forceOpen : !elements.window.classList.contains("is-open");
        elements.window.classList.toggle("is-open", shouldOpen);

        if (shouldOpen) {
            setTimeout(() => {
                elements.input.focus();
            }, 0);
        }
    }

    function buildActionPrompt(action) {
        const skills = getStudentSkills();

        if (action.id === "recommend-by-skills") {
            return skills ?
                `My skills are ${skills}. Recommend job roles and internship roles, and show matching opportunities available in the portal.` :
                action.prompt;
        }

        if (action.id === "available-internships") {
            return skills ? `Show available internships for ${skills}` : action.prompt;
        }

        if (action.id === "available-jobs") {
            return skills ? `Show available jobs for ${skills}` : action.prompt;
        }

        return action.prompt;
    }

    function handleQuickAction(action) {
        toggleChat(true);

        if (action.id === "aptitude-practice") {
            requestAptitudeQuestion("");
            return;
        }

        sendTextMessage(buildActionPrompt(action));
    }

    function handleQuickReply(label) {
        toggleChat(true);

        if (label === "Aptitude Practice" || label === "Start Aptitude Practice") {
            requestAptitudeQuestion("");
            return;
        }

        if (label === "Next Aptitude Question") {
            requestAptitudeQuestion(state.lastQuestionId);
            return;
        }

        if (label === "More Interview Questions") {
            if (state.lastInterviewTopicKey) {
                requestInterviewQuestions(state.lastInterviewTopicKey, state.lastInterviewNextOffset);
                return;
            }

            sendTextMessage(inferInterviewPrompt());
            return;
        }

        if (label === "Recommend by Skills") {
            sendTextMessage(buildActionPrompt({
                id: "recommend-by-skills",
                prompt: "Recommend jobs based on my skills"
            }));
            return;
        }

        if (label === "Available Internships") {
            sendTextMessage(buildActionPrompt({
                id: "available-internships",
                prompt: "Show available internships"
            }));
            return;
        }

        if (label === "Available Jobs") {
            sendTextMessage(buildActionPrompt({
                id: "available-jobs",
                prompt: "Show available jobs"
            }));
            return;
        }

        if (label === "Interview Prep") {
            sendTextMessage(inferInterviewPrompt());
            return;
        }

        sendTextMessage(label);
    }

    async function fetchJson(url, options) {
        const response = await fetch(url, options);
        const payload = await response.json();

        if (!response.ok) {
            throw new Error(payload.reply || payload.message || "Request failed");
        }

        return payload;
    }

    function handleBotPayload(payload) {
        removeTypingMessage();

        if (payload.question && payload.question.id) {
            if (payload.question.progressReset) {
                setAskedQuestionIds([]);
            }
            setLastQuestionId(payload.question.id);
            rememberAskedQuestion(payload.question.id);
        }

        if (Array.isArray(payload.skillsDetected)) {
            state.lastDetectedSkills = payload.skillsDetected;
        }

        if (typeof payload.interviewTopicKey === "string") {
            setInterviewProgress(payload.interviewTopicKey, payload.interviewHasMore ? payload.interviewNextOffset : 0);
        }

        addMessage("bot", payload.reply, {
            quickReplies: payload.quickReplies || [],
            question: payload.question || null
        });
    }

    async function requestQuickActions() {
        try {
            const payload = await fetchJson(`${API_URL}/chatbot/quick-actions`);
            if (payload.actions && Array.isArray(payload.actions) && payload.actions.length) {
                state.quickActions = payload.actions;
                renderQuickActions();
            }
        } catch (error) {
            renderQuickActions();
        }
    }

    async function sendTextMessage(text) {
        const trimmedText = text.trim();
        if (!trimmedText) {
            return;
        }

        addMessage("user", trimmedText);
        elements.input.value = "";
        addMessage("bot", "Thinking...", { typing: true });

        try {
            const payload = await fetchJson(`${API_URL}/chatbot`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    message: trimmedText,
                    sessionId: getSessionId()
                })
            });

            handleBotPayload(payload);
        } catch (error) {
            removeTypingMessage();
            addMessage("bot", "Assistant API is unavailable right now. Please make sure the backend server is running on port 5000.");
        }
    }

    async function requestAptitudeQuestion(currentQuestionId) {
        addMessage("user", currentQuestionId ? "Next aptitude question" : "Aptitude Practice");
        addMessage("bot", "Loading question...", { typing: true });

        const searchParams = new URLSearchParams({
            sessionId: getSessionId()
        });

        if (currentQuestionId) {
            searchParams.set("currentQuestionId", currentQuestionId);
        }

        state.askedQuestionIds.forEach(questionId => {
            searchParams.append("askedQuestionId", questionId);
        });

        try {
            const payload = await fetchJson(`${API_URL}/chatbot/aptitude-question?${searchParams.toString()}`);
            handleBotPayload(payload);
        } catch (error) {
            removeTypingMessage();
            addMessage("bot", "I could not load an aptitude question right now. Please try again.");
        }
    }

    async function requestInterviewQuestions(topicKey, offset) {
        const normalizedTopic = typeof topicKey === "string" && topicKey.trim() ? topicKey.trim() : "web";
        const normalizedOffset = Number.isFinite(Number(offset)) && Number(offset) >= 0 ? Number(offset) : 0;

        addMessage("user", normalizedOffset > 0 ? "More interview questions" : "Interview Prep");
        addMessage("bot", "Loading interview questions...", { typing: true });

        const searchParams = new URLSearchParams({
            topicKey: normalizedTopic,
            offset: String(normalizedOffset),
            sessionId: getSessionId()
        });

        try {
            const payload = await fetchJson(`${API_URL}/chatbot/interview-questions?${searchParams.toString()}`);
            handleBotPayload(payload);
        } catch (error) {
            removeTypingMessage();
            addMessage("bot", "I could not load interview questions right now. Please try again.");
        }
    }

    async function submitAptitudeAnswer(messageId, question, selectedOptionIndex) {
        const selectedOption = question.options[selectedOptionIndex];
        markQuestionAnswered(messageId, selectedOptionIndex);
        addMessage("user", `${String.fromCharCode(65 + selectedOptionIndex)}. ${selectedOption}`);
        addMessage("bot", "Checking your answer...", { typing: true });

        try {
            const payload = await fetchJson(`${API_URL}/chatbot/aptitude-answer`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    questionId: question.id,
                    selectedOptionIndex,
                    sessionId: getSessionId()
                })
            });

            handleBotPayload(payload);
        } catch (error) {
            removeTypingMessage();
            addMessage("bot", "I could not validate that answer right now. Please try another question.");
        }
    }

    function handleFormSubmit(event) {
        event.preventDefault();
        sendTextMessage(elements.input.value);
    }

    function bindEvents() {
        elements.launcher.addEventListener("click", () => toggleChat());
        elements.close.addEventListener("click", () => toggleChat(false));
        elements.clear.addEventListener("click", clearChat);
        elements.form.addEventListener("submit", handleFormSubmit);
    }

    function init() {
        renderQuickActions();
        restoreMessages();
        bindEvents();
        requestQuickActions();
    }

    window.careerAssistant = {
        open: function() {
            toggleChat(true);
        },
        close: function() {
            toggleChat(false);
        },
        openAndSend: function(text) {
            toggleChat(true);
            sendTextMessage(text || "");
        },
        startAptitude: function() {
            toggleChat(true);
            requestAptitudeQuestion("");
        }
    };

    init();
})();
