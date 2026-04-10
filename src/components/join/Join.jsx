import React, { useRef } from "react";
import "./Join.css";
import emailjs from "@emailjs/browser";

const Join = () => {
    const ref = useRef();
    const sendEmail = (e) => {
        e.preventDefault();

        emailjs.sendForm("service_69bhcx9", "template_fr3cwa3", ref.current, {
            publicKey: "BQ2imj7ak18gkGuw8",
        })
            .then(
                () => {
                    console.log("SUCCESS!");
                },
                (error) => {
                    console.log("FAILED...", error.text);
                },
            );
    };
    return (
        <div className="join" id="join-us">
            <div className="left-j">
                <hr />
                <div>
                    <span className="stroke-text">Ready To</span>
                    <span>Level Up</span>
                </div>
                <div>
                    <span>Your Body</span>
                    <span className="stroke-text">With Us?</span>
                </div>
            </div>
            <div className="right-j">
                <form ref={ref} action="" className="email-container" onSubmit={sendEmail}>
                    <input
                        type="email"
                        name="user_email"
                        id=""
                        placeholder="Enter your Email address"
                    />
                    <button className="btn btn-j" type="submit">Join Now</button>
                </form>
            </div>
        </div>
    );
};

export default Join;
