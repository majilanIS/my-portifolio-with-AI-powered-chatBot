import React from "react";
import classes from "./CardSkill.module.css";

import {
    FaHtml5,
    FaCss3Alt,
    FaReact
} from "react-icons/fa";

import {
    SiJavascript,
    SiNodedotjs,
    SiExpress,
    SiPython
} from "react-icons/si";

const iconMap = {
    HTML: <FaHtml5 />,
    CSS: <FaCss3Alt />,
    JavaScript: <SiJavascript />,
    React: <FaReact />,
    Node: <SiNodedotjs />,
    Express: <SiExpress />,
    Python: <SiPython />
};

const CardSkill = ({ title, skills }) => {

    return (
        <div className={classes.skill_item}>
            <div>
                <h3>{title}</h3>
            </div>
            <div>
                <ul>
                    {skills.map((skill, index) => (
                        <li key={index}>
                            {iconMap[skill] || null}
                            <span>{skill}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default CardSkill;