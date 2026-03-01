import React, { useState } from "react";
import { FaRobot } from "react-icons/fa";
import classes from "./ChatBot.module.css";

import ChatMessage from "../ChatMessage/ChatMessage";
import ChatInputform from "../ChatForm/ChatForm";

const ChatBot = () => {

    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState([]);

    const sendMessage = (text) => {

        if (!text.trim()) return;

        // User message
        setMessages(prev => [
            ...prev,
            { text, sender: "user" }
        ]);

        setTimeout(() => {

            //bot message
            setMessages(prev => [
                ...prev,
                {
                    text: "thinking...",
                    sender: "bot"
                }
            ]);
        }, 1000);
    };

    return (
        <>
            {/* Floating Chat Button */}
            <div
                className={classes.chatbot_button}
                onClick={() => setOpen(!open)}
            >
                <FaRobot size={24} />
            </div>

            {/* Chat Window */}
            {open && (
                <div className={classes.chatbot_container}>
                    <div className={classes.chatbot_header}>
                        {/* <button className={classes.restart} onClick={setMessages([])}>new</button> */}
                        {/* <button className={classes.hitory} onClick={}>history</button> */}
                    </div>
                    <div >
                        <ChatMessage messages={messages} />
                        <ChatInputform onSend={sendMessage} />
                    </div>
                </div>
            )}
        </>
    );
};

export default ChatBot;