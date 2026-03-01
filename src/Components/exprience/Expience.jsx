import React from "react";
import classes from "./Exprience.module.css";

const experiences = [
    {
        title: "Frontend Development",
        company: "Self-Learning",
        duration: "2025 - Present",
        details: "Building responsive websites using React and practicing UI/UX design."
    },
    {
        title: "RPG Creature Search App",
        company: "Personal Project",
        duration: "2025",
        details: "Developed a React app that fetches data from an external API."
    },
    {
        title: "Data Science Learning",
        company: "Self-Learning",
        duration: "2025",
        details: "Learning Python, Pandas, Scikit-learn for data analysis and modeling."
    }
];

const Expience = () => {
    return (
        <section id="experience" className={classes.experience}>
            <div className={classes.experience_container}>
                <h2 className={classes.section_title}>Experience</h2>

                <div className={classes.experience_list}>
                    {experiences.map((exp, index) => (
                        <div className={classes.exp_item} key={index}>
                            <h3>{exp.title}</h3>
                            <span className={classes.company}>{exp.company}</span>
                            <span className={classes.duration}>{exp.duration}</span>
                            <p>{exp.details}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Expience;