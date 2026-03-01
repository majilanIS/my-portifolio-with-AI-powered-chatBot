import React from "react";
import classes from "./ChatMessage.module.css";

const ChatMessage = ({ messages }) => {
    return (
        <div className={classes.chat_box}>
            {messages.map((msg, index) => (
                <div
                    key={index}
                    className={
                        msg.sender === "user"
                            ? classes.user_message
                            : classes.bot_message
                    }
                >
                    {msg.text}
                </div>
            ))}
        </div>
    );
};

export default ChatMessage;