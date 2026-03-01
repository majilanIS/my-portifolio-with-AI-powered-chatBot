import React from "react";
import classes from "./Skill.module.css";
import CardSkill from "../cardSkill/CardSkill";

const Skill = () => {

    const skillData = [
        {
            id: 1,
            title: "Frontend Development",
            skills: ["HTML", "CSS", "JavaScript", "React"]
        },
        {
            id: 2,
            title: "Backend Development",
            skills: ["Node.js", "Express.js", "PHP"]
        },
        {
            id: 3,
            title: "Data Science",
            skills: ["Python", "Pandas", "NumPy", "Scikit-Learn"]
        },
        {
            id: 4,
            title: "Machine Learning & AI",
            skills: ["Machine Learning", "RAG Systems", "Model Training"]
        }
    ];

    return (
        <section id="skills" className={classes.skills}>
            <div className={classes.skills_container}>
                <h2 className={classes.section_title}>My Skills</h2>

                <div className={classes.skills_list}>
                    {skillData.map((item) => (
                        <CardSkill
                            key={item.id}
                            title={item.title}
                            skills={item.skills}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skill;