import React from "react";
import classes from "./Hero.module.css";

const Hero = () => {
    return (
        <section id="home" className={classes.hero}>
            <div className={classes.hero_container}>

                <div className={classes.hero_text}>
                    <h1>
                        Hi, I'm <span>Chekole Ngusalem</span>
                    </h1>

                    <h3 className={classes.hero_subtitle}>
                        <span>FullStack Developer</span>
                        <span>AI Powered</span>
                        <span>Data Analysis</span>
                    </h3>

                    <p>
                        I specialize in building modern full-stack web applications using React, JavaScript, and Python.
                        I am passionate about Artificial Intelligence, data analysis, and solving real-world problems
                        through clean and efficient software solutions. I am continuously learning backend development,
                        machine learning fundamentals, and scalable web technologies.
                    </p>

                    <div className={classes.hero_buttons}>
                        <a href="#projects" className={classes.primary_btn}>
                            View Projects
                        </a>

                        <a href="https://drive.google.com/file/d/10XW_gyLSQPigT_EGnPAm9JXOaOQ4WkVv/view?usp=sharing" className={classes.secondary_btn}>
                            Download CV
                        </a>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Hero;