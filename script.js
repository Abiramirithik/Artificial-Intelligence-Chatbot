// =======================================
// AI CHATBOT - script.js
// =======================================

// Elements
const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const typing = document.getElementById("typing");
const clearChat = document.getElementById("clearChat");
const newChat = document.getElementById("newChat");
const darkMode = document.getElementById("darkMode");
const voiceBtn = document.getElementById("voiceBtn");

// ===============================
// Send Button
// ===============================

sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {
        sendMessage();
    }

});

// ===============================
// Send Message
// ===============================

function sendMessage() {

    const message = userInput.value.trim();

    if (message === "") return;

    addUserMessage(message);

    userInput.value = "";

    typing.style.display = "block";

    setTimeout(() => {

        typing.style.display = "none";

        botReply(message);

    }, 1000);

}

// ===============================
// User Message
// ===============================

function addUserMessage(text) {

    chatBox.innerHTML += `

    <div class="message user">

        <div class="text">

            ${text}

        </div>

    </div>

    `;

    scrollBottom();

}

// ===============================
// Bot Reply
// ===============================

function botReply(message) {

    let reply = "";

    const msg = message.toLowerCase();

    if (msg.includes("hello") || msg.includes("hi")) {

        reply = "Hello 👋 How can I help you today?";

    }

    else if (msg.includes("how are you")) {

        reply = "I'm fine 😊 Thanks for asking.";

    }

    else if (msg.includes("your name")) {

        reply = "My name is AI Chatbot.";

    }

    else if (msg.includes("bye")) {

        reply = "Goodbye 👋 Have a nice day!";

    }

    else if (msg.includes("html")) {

        reply = "HTML is used to create web pages.";

    }

    else if (msg.includes("css")) {

        reply = "CSS is used for designing web pages.";

    }

    else if (msg.includes("javascript")) {

        reply = "JavaScript makes websites interactive.";

    }

    else if (msg.includes("thank")) {

        reply = "You're welcome 😊";

    }

    else {

        reply = "Sorry, I don't understand that. Please ask another question.";

    }

    chatBox.innerHTML += `

    <div class="message bot">

        <div class="text">

            ${reply}

        </div>

    </div>

    `;

    scrollBottom();

}

// ===============================
// Scroll
// ===============================

function scrollBottom() {

    chatBox.scrollTop = chatBox.scrollHeight;

}

// ===============================
// Clear Chat
// ===============================

clearChat.addEventListener("click", function () {

    chatBox.innerHTML = "";

});

// ===============================
// New Chat
// ===============================

newChat.addEventListener("click", function () {

    chatBox.innerHTML = `

    <div class="message bot">

        <div class="text">

            Hello 👋<br><br>

            I am your AI Chatbot.<br>

            Ask me anything.

        </div>

    </div>

    `;

});

// ===============================
// Dark Mode
// ===============================

darkMode.addEventListener("click", function () {

    document.body.classList.toggle("dark");

});

// ===============================
// Voice Recognition
// ===============================

if ('webkitSpeechRecognition' in window) {

    const recognition = new webkitSpeechRecognition();

    recognition.lang = "en-US";

    recognition.continuous = false;

    recognition.interimResults = false;

    voiceBtn.addEventListener("click", function () {

        recognition.start();

    });

    recognition.onresult = function (event) {

        userInput.value = event.results[0][0].transcript;

    };

}

// ===============================
// Auto Focus
// ===============================

window.onload = function () {

    userInput.focus();

};