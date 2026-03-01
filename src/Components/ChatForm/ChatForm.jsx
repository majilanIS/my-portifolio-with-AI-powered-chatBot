import React, { useState } from "react";
import SendIcon from '@mui/icons-material/Send';
import classes from "./ChatInputForm.module.css"

const ChatInputform = ({ onSend }) => {

    const [input, setInput] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        onSend(input);
        setInput("");
    };

    return (
        <form onSubmit={handleSubmit} className={classes.chatInputContainer}>
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type message..."
            />

            <button type="submit">
                <SendIcon />
            </button>
        </form>
    );
};

export default ChatInputform;