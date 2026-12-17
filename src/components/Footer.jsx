import React, { useEffect, useState } from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaCircle, FaEye, FaInstagram } from 'react-icons/fa';
import "../assets/css/Footer.css";

const Footer = () => {
    const currentYear = new Date().getFullYear();
    const [visitorCount, setVisitorCount] = useState(null);

    useEffect(() => {
        // CounterAPI: increments on each hit and returns the new count
        fetch('https://api.counterapi.dev/v1/somenkarmaka-me/visits/up')
            .then((res) => res.json())
            .then((data) => setVisitorCount(data?.count ?? null))
            .catch(() => setVisitorCount(null));
    }, []);

    return (
        <footer className="f-footer">
            <div className="f-footer-divider"></div>
            
            <div className="f-footer-container">
                {/* System Status Section */}
                <div className="f-footer-section">
                    <h4 className="f-footer-title">SYSTEM_STATUS</h4>
                    <div className="f-status-grid">
                        <div className="f-status-item">
                            <FaCircle className="f-status-icon f-online" />
                            <span>SERVER: ONLINE</span>
                        </div>
                        <div className="f-status-item">
                            <FaCircle className="f-status-icon f-online" />
                            <span>DATABASE: CONNECTED</span>
                        </div>
                        <div className="f-status-item">
                            <FaCircle className="f-status-icon f-online" />
                            <span>LIVE: SOMENKARMAKA.ME</span>
                        </div>
                        <div className="f-status-item">
                            <span className="f-blink-text">{">"} SYSTEM READY_</span>
                        </div>
                    </div>
                </div>

                {/* Navigation / Directory Section */}
                <div className="f-footer-section">
                    <h4 className="f-footer-title">DIRECTORY</h4>
                    <ul className="f-footer-links">
                        <li><a href="#root">/root</a></li>
                        <li><a href="#PROJECTS">/home/projects</a></li>
                        <li><a href="#ABOUT">/user/about_me</a></li>
                        <li><a href="#CONTACT">/bin/contact</a></li>
                    </ul>
                </div>

                {/* Social / Encrypted Links Section */}
                <div className="f-footer-section">
                    <h4 className="f-footer-title">SOCIAL_ENCRYPTION</h4>
                    <div className="f-social-icons">
                        <a href="https://github.com/SomenKarmakar24" target="_blank" rel="noreferrer" className="f-social-link">
                            <FaGithub /> <span className="f-tooltip">GITHUB</span>
                        </a>
                        <a href="https://www.linkedin.com/in/somen-karmakar-74453724a/" target="_blank" rel="noreferrer" className="f-social-link">
                            <FaLinkedin /> <span className="f-tooltip">LINKEDIN</span>
                        </a>
                        <a href="https://www.instagram.com/somen_2432/" target="_blank" rel="noreferrer" className="f-social-link">
                            <FaInstagram /> <span className="f-tooltip">INSTAGRAM</span>
                        </a>
                    </div>

                    {/* Visitor Counter */}
                    <div className="f-visitor-counter">
                        <FaEye className="f-visitor-icon" />
                        <span className="f-visitor-label">TOTAL_VISITORS:</span>
                        <span className="f-visitor-count">
                            {visitorCount === null
                                ? <span className="f-visitor-loading">LOADING_<span className="f-blink-text">_</span></span>
                                : <span className="f-visitor-number">[{visitorCount.toLocaleString()}]</span>
                            }
                        </span>
                    </div>
                </div>
            </div>

            {/* Copyright / Terminal Footer */}
            <div className="f-footer-bottom">
                <p>
                    COPYRIGHT (C) {currentYear} SOMEN_PORTFOLIO. 
                    ALL_RIGHTS_RESERVED. [V1.0.4-STABLE]
                </p>
            </div>
        </footer>
    );
};

export default Footer;