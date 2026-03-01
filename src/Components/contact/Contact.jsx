import React from "react";
import classes from "./Contact.module.css";

const Contact = () => {
    return (
        <section id="contact" className={classes.contact}>
            <div className={classes.contact_container}>

                <h2 className={classes.section_title}>Contact Me</h2>

                <p className={classes.contact_intro}>
                    If you want to work with me, discuss a project, or just say hello,
                    feel free to send a message.
                </p>

                {/* Contact Information */}
                <div className={classes.contact_info}>
                    <a href="mailto:chekolengusalem@gmail.com">Email Me</a>
                    <a href="tel:+251950047951">Call Me</a>
                    <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
                    <a href="https://github.com/chekole" target="_blank" rel="noreferrer">GitHub</a>
                </div>

                {/* Contact Form */}
                <form className={classes.contact_form}
                    onSubmit={(e) => e.preventDefault()}>

                    <input type="text" placeholder="Your Name" required />
                    <input type="email" placeholder="Your Email" required />

                    <textarea
                        placeholder="Write your message..."
                        rows="6"
                        required
                    ></textarea>
                    <button type="submit" className={classes.contact_form_button}>Send</button>
                </form>

            </div>
        </section>
    );
};

export default Contact;