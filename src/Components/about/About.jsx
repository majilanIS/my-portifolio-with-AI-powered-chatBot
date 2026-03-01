import React from "react";
import classes from "./About.module.css";

const About = () => {
    return (
        <section id="about" className={classes.about}>
            <div className={classes.about_container}>

                <h2 className={classes.section_title}>About Me</h2>

                <div className={classes.about_content}>
                    <p>
                        I am a software developer passionate about building intelligent and scalable digital solutions.
                        I am interested in AI-assisted development, modern web technologies, and data-driven problem solving.
                        My focus is on creating efficient applications that combine software engineering with artificial intelligence concepts.
                    </p>

                    <p>
                        I am currently improving my skills in full-stack development, exploring backend systems using Node.js,
                        and learning how AI-generated tools can support software development productivity and automation.
                    </p>

                    <p>
                        My long-term goal is to grow as a professional software developer specializing in AI-integrated systems,
                        data analysis, and intelligent application development that helps developers and businesses work more efficiently.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default About;