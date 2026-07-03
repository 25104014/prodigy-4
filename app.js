// ==========================================
// ChatSphere - Frontend Chat Application
// Part 1
// ==========================================

// ------------ Select Elements ------------

const loginPage = document.getElementById("loginPage");
const chatPage = document.getElementById("chatPage");

const usernameInput = document.getElementById("username");
const roomInput = document.getElementById("room");

const joinBtn = document.getElementById("joinBtn");

const myName = document.getElementById("myName");
const roomTitle = document.getElementById("roomTitle");

const messages = document.getElementById("messages");

const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");

const logoutBtn = document.getElementById("logout");

const usersList = document.getElementById("users");

const typing = document.getElementById("typing");

// ------------ Variables ------------

let username = "";
let room = "";

// ------------ Default Online Users ------------

const onlineUsers = [
    "Alex",
    "Sophia",
    "David",
    "Emma",
    "James"
];

// ------------ Join Chat ------------

joinBtn.addEventListener("click", joinChat);

function joinChat(){

    username = usernameInput.value.trim();
    room = roomInput.value.trim();

    if(username==="" || room===""){

        alert("Please enter Username and Room Name");

        return;

    }

    loginPage.classList.add("hidden");
    chatPage.classList.remove("hidden");

    myName.innerHTML = username;
    roomTitle.innerHTML = room;

    loadUsers();

    loadMessages();

}

// ------------ Load Dummy Users ------------

function loadUsers(){

    usersList.innerHTML="";

    let allUsers=[username,...onlineUsers];

    allUsers.forEach(user=>{

        const li=document.createElement("li");

        li.innerHTML=`<span>${user}</span>`;

        usersList.appendChild(li);

    });

}

// ------------ Send Button ------------

sendBtn.addEventListener("click",sendMessage);

// ------------ Enter Key ------------

messageInput.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){

        sendMessage();

    }

});

// ------------ Send Message ------------

function sendMessage(){

    let text=messageInput.value.trim();

    if(text==="") return;

    const currentTime=getCurrentTime();

    addMessage(username,text,currentTime,true);

    saveMessage({

        user:username,

        text:text,

        time:currentTime,

        mine:true

    });

    messageInput.value="";

    scrollBottom();

}

// ------------ Add Message ------------

function addMessage(user,text,time,mine){

    const div=document.createElement("div");

    div.className=mine?"message sent":"message received";

    div.innerHTML=`

    <strong>${user}</strong>

    <p>${text}</p>

    <small>${time}</small>

    `;

    messages.appendChild(div);

}

// ------------ Time ------------

function getCurrentTime(){

    const now=new Date();

    return now.toLocaleTimeString([],{

        hour:'2-digit',

        minute:'2-digit'

    });

}

// ------------ Scroll ------------

function scrollBottom(){

    messages.scrollTop=messages.scrollHeight;

}

// ------------ Local Storage ------------

function saveMessage(message){

    let key="chat_"+room;

    let chat=JSON.parse(localStorage.getItem(key)) || [];

    chat.push(message);

    localStorage.setItem(key,JSON.stringify(chat));

}

// ------------ Load Chat ------------

function loadMessages(){

    messages.innerHTML="";

    let key="chat_"+room;

    let chat=JSON.parse(localStorage.getItem(key)) || [];

    chat.forEach(msg=>{

        addMessage(

            msg.user,

            msg.text,

            msg.time,

            msg.mine

        );

    });

    scrollBottom();

}

// ------------ Logout ------------

logoutBtn.addEventListener("click",()=>{

    localStorage.setItem("lastUser",username);

    location.reload();

});

// ------------ Auto Fill Username ------------

window.onload=()=>{

    const last=localStorage.getItem("lastUser");

    if(last){

        usernameInput.value=last;

    }

    usernameInput.focus();

};
// ==========================================
// PART 2
// Auto Bot + Typing + Notification
// ==========================================

// ------------ Welcome Message ------------

setTimeout(() => {

    if (room !== "") {

        const welcome = `Welcome to ${room}! 😊`;

        addMessage(
            "ChatSphere Bot",
            welcome,
            getCurrentTime(),
            false
        );

    }

}, 800);

// ------------ Bot Replies ------------

const botReplies = [

    "Hello! 👋",

    "Nice to meet you.",

    "How are you today?",

    "That's interesting!",

    "Can you explain more?",

    "Awesome! 😄",

    "I agree with you.",

    "Keep learning and coding! 💻",

    "ChatSphere is looking beautiful! ✨",

    "Hope you're having a great day!",

    "Frontend projects are fun! 🚀",

    "Thanks for your message."

];

// ------------ Typing Animation ------------

function showTyping(){

    typing.innerHTML = "🤖 ChatSphere Bot is typing...";

}

function hideTyping(){

    typing.innerHTML = "";

}

// ------------ Automatic Reply ------------

function botReply(){

    showTyping();

    const randomReply =
        botReplies[Math.floor(Math.random()*botReplies.length)];

    setTimeout(()=>{

        hideTyping();

        addMessage(

            "ChatSphere Bot",

            randomReply,

            getCurrentTime(),

            false

        );

        saveMessage({

            user:"ChatSphere Bot",

            text:randomReply,

            time:getCurrentTime(),

            mine:false

        });

        scrollBottom();

        notify(randomReply);

    },1800);

}

// ------------ Modify sendMessage ------------

// Replace ONLY this line inside sendMessage()

// scrollBottom();

// with

scrollBottom();

botReply();

// ------------ Browser Notification ------------

function notify(message){

    if(!("Notification" in window))

        return;

    if(Notification.permission==="granted"){

        new Notification("New Message",{

            body:message,

            icon:"https://cdn-icons-png.flaticon.com/512/4712/4712027.png"

        });

    }

}

// ------------ Ask Permission ------------

if("Notification" in window){

    Notification.requestPermission();

}

// ------------ Message Sound ------------

function playSound(){

    const audio=new Audio(

"https://actions.google.com/sounds/v1/cartoon/pop.ogg"

    );

    audio.play();

}

// ------------ Improve Bot Reply ------------

const oldBotReply=botReply;

botReply=function(){

    showTyping();

    playSound();

    const randomReply=

    botReplies[Math.floor(Math.random()*botReplies.length)];

    setTimeout(()=>{

        hideTyping();

        addMessage(

            "ChatSphere Bot",

            randomReply,

            getCurrentTime(),

            false

        );

        saveMessage({

            user:"ChatSphere Bot",

            text:randomReply,

            time:getCurrentTime(),

            mine:false

        });

        scrollBottom();

        notify(randomReply);

    },1800);

};

// ------------ Random Status ------------

const statusMessages=[

"🟢 Connected",

"✨ Everything looks good",

"😊 Have a nice chat",

"💬 Chat is active"

];

setInterval(()=>{

    const random=statusMessages[
        Math.floor(Math.random()*statusMessages.length)
    ];

    typing.innerHTML=random;

    setTimeout(()=>{

        typing.innerHTML="";

    },2500);

},15000);