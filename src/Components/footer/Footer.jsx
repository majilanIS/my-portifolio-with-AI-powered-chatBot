import React from "react";
import classes from "./Footer.module.css";

const Footer = () => {
    return (
        <footer className={classes.footer}>
            <div className={classes.footer_container}>
                <p>© 2026 Chekole Ngusalem. All rights reserved.</p>

                <div className={classes.social_links}>
                    <a href="https://github.com/chekole" target="_blank" rel="noreferrer">GitHub</a>
                    <a href="https://www.linkedin.com/in/chekole-ngusalem" target="_blank" rel="noreferrer">LinkedIn</a>
                    <a href="https://twitter.com/chekole" target="_blank" rel="noreferrer">Twitter</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;