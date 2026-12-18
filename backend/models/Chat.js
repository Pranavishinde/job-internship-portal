// const mongoose = require("mongoose");

// const chatSchema = new mongoose.Schema(
//     {
//         sessionId: {
//             type: String,
//             required: true,
//             index: true
//         },
//         userMessage: {
//             type: String,
//             required: true,
//             trim: true
//         },
//         botReply: {
//             type: String,
//             required: true,
//             trim: true
//         },
//         source: {
//             type: String,
//             enum: ["faq", "ai", "error"],
//             default: "ai"
//         }
//     },
//     { timestamps: true }
// );

// module.exports = mongoose.model("Chat", chatSchema);
const mongoose = require("mongoose");

const chatSchema = new mongoose.Schema({
    sessionId: {
        type: String,
        required: true,
        index: true
    },
    userMessage: {
        type: String,
        required: true,
        trim: true
    },
    botReply: {
        type: String,
        required: true,
        trim: true
    },
    source: {
        type: String,
        enum: ["faq", "module", "ai", "error"],
        default: "ai"
    }
}, { timestamps: true });

module.exports = mongoose.model("Chat", chatSchema);
