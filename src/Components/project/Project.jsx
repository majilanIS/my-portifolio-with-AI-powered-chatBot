import React from "react";
import classes from "./Project.module.css";

const projects = [
    {
        title: "Stopwatch App",
        description: "A simple React stopwatch to track time efficiently.",
        tech: ["React", "JavaScript", "CSS"],
        github: "#",
        demo: "#"
    },
    {
        title: "Typing Tracker",
        description: "Tracks typing speed and accuracy in real-time.",
        tech: ["React", "JavaScript", "CSS"],
        github: "#",
        demo: "#"
    },
    {
        title: "Countdown App",
        description: "Countdown timer with customizable date and alert.",
        tech: ["React", "JavaScript", "CSS"],
        github: "#",
        demo: "#"
    },
    {
        title: "RPG Creature Search",
        description: "Search RPG creatures using an external API in React.",
        tech: ["React", "API", "CSS"],
        github: "#",
        demo: "#"
    }
];

const Project = () => {
    return (
        <section id="projects" className={classes.projects}>
            <div className={classes.projects_container}>
                <h2 className={classes.section_title}>Projects</h2>

                <div className={classes.projects_list}>
                    {projects.map((proj, index) => (
                        <div className={classes.project_card} key={index}>
                            <h3>{proj.title}</h3>
                            <p>{proj.description}</p>
                            <div className={classes.tech_stack}>
                                {proj.tech.map((tech, i) => (
                                    <span key={i}>{tech}</span>
                                ))}
                            </div>
                            <div className={classes.project_links}>
                                <a href={proj.github} target="_blank" rel="noreferrer">GitHub</a>
                                <a href={proj.demo} target="_blank" rel="noreferrer">Live Demo</a>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Project;