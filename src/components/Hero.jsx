import React, { useEffect, useState } from 'react';
import { FaTerminal, FaSatellite, FaSkullCrossbones, FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import "../assets/css/Hero.css";
import ProfileImg from "../assets/img/Somen1.jpg"; 
import Typing_Animation from '../utils/Typing_Animation';
import { Scroll_To_Section } from '../utils/Scroll_To_Section';

const Hero = () => {
    const [logs, setLogs] = useState([]);
    const [time, setTime] = useState(new Date().toLocaleTimeString());

    useEffect(() => {
        const clock = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
        return () => clearInterval(clock);
    }, []);

    // Top Code Processing in Terminal animation
    useEffect(() => {
        const messages = [
            "CONNECTING TO PORT 8080...",
            "BYPASSING FIREWALL...",
            "LOADING UI_KERNEL.BIN",
            "ESTABLISHING SECURE PROTOCOL...",
            "SUCCESS: SOMEN_OS LOADED"
        ];
        let i = 0;
        const interval = setInterval(() => {
            if (i < messages.length) {
                setLogs(prev => [...prev, messages[i]]);
                i++;
            } else {
                clearInterval(interval);
            }
        }, 800);
        return () => clearInterval(interval);
    }, []);


    // handle logic to navigate to Codevora UI url
    const handleCodeVora = () => {
        try{
            window.open(`https://codevora140.vercel.app`)
        } catch(e) {
            console.log(e)
        }
    }


    return (
        <section className="h-hero-fullscreen" id="HERO">
            <div className="h-binary-overlay"></div>

            <div className="h-top-bar">
                <div className="h-status-item"> <FaSatellite className='fs-4'/> L-SAT: ACTIVE</div>
                <div className="h-status-item h-time">{time}</div>
            </div>

            <div className="h-side-logs">
                {logs.map((log, index) => (
                    <div key={index} className="h-log-line">
                        <span className="h-timestamp">[{index}.002]</span> {log}
                    </div>
                ))}
            </div>

            <div className="h-main-console">
                <div className="h-profile-module">
                    {/* This stays on right in Desktop, top in Mobile */}
                    <div className="h-image-container">
                        <div className="h-image-wrapper">
                            <img src={ProfileImg} alt="Somen" className="h-profile-img" />
                            <div className="h-scan-ring"></div>
                            <div className="h-online-status">
                                <span className="h-online-dot"></span>
                                <span className="h-online-text">AVAILABLE_FOR_WORK</span>
                            </div>
                        </div>
                        <div className="h-social-icons">
                            <a href="https://github.com/SomenKarmakar24" target="_blank" rel="noreferrer" className="h-social-btn"><FaGithub /></a>
                            <a href="https://www.linkedin.com/in/somen-karmakar-74453724a/" target="_blank" rel="noreferrer" className="h-social-btn"><FaLinkedin /></a>
                            <a href="https://www.instagram.com/somen_2432/" target="_blank" rel="noreferrer" className="h-social-btn"><FaInstagram /></a>
                        </div>
                    </div>

                    
                    <div className="h-identity">
                        <br />
                        <br />
                        
                        {/* ***** NAME/ TYPING ANIMATION ****** */}
                        <div className="h-glitch-wrapper">
                            <h1 className="h-title" data-text="Somen Karmakar">Somen Karmakar</h1>
                            <h3>
                                <small>
                                    <Typing_Animation 
                                        words={[
                                            "Full-Stack Developer...",
                                            "Agentic AI Engineer...",
                                            "Backend Engineer...",
                                            "Web Developer...",
                                        ]}
                                        speed={90}
                                        eraseSpeed={40}
                                    />
                                </small>
                            </h3>
                        </div>

                        {/* ***** DESCRIPTION BOX ****** */}
                        <div className="h-bio-box">
                            <p className="h-bio-text">
                                <span className="h-bio-label">DESCRIPTION:</span> Just a curious developer who loves learning and is passionate about Agentic AI, Machine Learning and building robust backend systems.
                            </p>
                            <p className="h-bio-text">
                                <span className="h-bio-label">LOCATION:</span> Kolkata, West Bengal
                            </p>
                        </div>
                    </div>
                </div>
                
                {/* ***** BUTTONS ****** */}
                <div className="h-console-actions">
                    <button className="h-console-btn" onClick={(e) => Scroll_To_Section(e, 'PROJECTS')}>
                        <FaTerminal /> INITIATE_PROJECTS
                    </button>
                </div>
            </div>

            <div className="h-bottom-scanner">
                <div className="h-scanner-line"></div>
                <div className="h-scanner-text">DATA_PACKETS_ENCRYPTED: 102.5kb/s</div>
            </div>
        </section>
    );
};

export default Hero;