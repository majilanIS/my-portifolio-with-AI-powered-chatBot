import React from "react";
import classes from "./Navigation.module.css";
import profile from "../../assets/chekole_1.jpg";

// MUI icons
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import AttachEmailIcon from "@mui/icons-material/AttachEmail";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";
import TwitterIcon from "@mui/icons-material/Twitter";

const Navigation = () => {
    return (
        <nav className={classes.sidebar}>
            <div className={classes.profile_section}>
                <img src={profile} alt="my-profile" />
            </div>

            <ul className={classes.contact_info}>
                <li>
                    <a href="mailto:chekolengusalem@gmail.com">
                        <AttachEmailIcon />
                    </a>
                </li>
                <li>
                    <a href="tel:+251950049751">
                        <LocalPhoneIcon />
                    </a>
                </li>
                <li>
                    <a href="https://www.linkedin.com/in/chekole-majilan-8b4651336/" target="_blank" rel="noreferrer">
                        <LinkedInIcon />
                    </a>
                </li>
                <li>
                    <a href="https://github.com/majilanIS/" target="_blank" rel="noreferrer">
                        <GitHubIcon />
                    </a>
                </li>
                <li>
                    <a href="https://twitter.com/" target="_blank" rel="noreferrer">
                        <TwitterIcon />
                    </a>
                </li>
            </ul>

            <ul className={classes.nav_links}>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#skills">Skills</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#experience">Experience</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </nav>
    );
};

export default Navigation;