import { FaLinkedinIn, FaInstagram } from "react-icons/fa";
const Footer = () => {
    return (
        <footer id="contact" className="site-footer">
            <div className="footer-container">
                <div className="footer-links-area">
                    <div className="footer-column">
                        <h6>Who We Serve ↗</h6>
                        <a href="#">Banks</a>
                        <a href="#">Credit Unions</a>
                        <a href="#">Fintechs</a>
                        <a href="#">Governments</a>
                        <a href="#">Partners</a>
                        <h6 className="footer-subheading">
                            Our Clients
                        </h6>
                        <a href="#">Client Map</a>
                        <a href="#">Client Testimonials</a>
                        <a href="#">Case Studies</a>
                        <a href="#">Client Login</a>
                        <a href="#">Developers</a>
                        <a href="#">→ API Library</a>
                    </div>
                    <div className="footer-column">
                        <h6>What We Do ↗</h6>
                        <a href="#" className="footer-main-link">
                            Issuer Processing
                        </a>
                        <a href="#">Credit</a>
                        <a href="#">Debit</a>
                        <a href="#">Prepaid</a>
                        <a href="#" className="footer-main-link footer-spacing">
                            Core Banking
                        </a>
                        <a href="#" className="footer-main-link">
                            Money Movement
                        </a>
                        <h6 className="footer-subheading">
                            Value-Added Services
                        </h6>
                        <a href="#">Implementation Management</a>
                        <a href="#">Program Management Support</a>
                        <a href="#">Fraud Risk Management</a>
                        <a href="#">Dispute & Chargeback Resolution</a>
                        <a href="#">Lifecycle Consultation</a>
                        <a href="#">Customer Care</a>
                        <a href="#">Rewards & Loyalty Engagement</a>
                        <a href="#">Reporting & Analytics</a>
                        <a href="#">C-Applications</a>
                    </div>
                    <div className="footer-column">
                        <h6>How We're Different ↗</h6>
                        <a href="#" className="footer-main-link">
                            All-in-One Platform
                        </a>
                        <a href="#" className="footer-main-link">
                            Composable Solutions
                        </a>
                        <a href="#" className="footer-main-link">
                            Trusted Experience
                        </a>
                    </div>
                    <div className="footer-column">
                        <h6>Who We Are ↗</h6>
                        <a href="#" className="footer-main-link">
                            Our Story
                        </a>
                        <a href="#" className="footer-main-link">
                            Meet Our Leaders
                        </a>
                        <a href="#" className="footer-main-link">
                            Our Global Footprint
                        </a>
                        <a href="#" className="footer-main-link">
                            Supercharge Your Career
                        </a>
                        <a href="#" className="footer-main-link">
                            Power with Purpose
                        </a>
                    </div>
                    <div className="footer-column">
                        <h6>In The Know</h6>
                        <h5>Newsroom</h5>
                        <a href="#">News</a>
                        <a href="#">Awards</a>
                        <h5 className="footer-subheading">
                            Insights
                        </h5>
                        <a href="#">Blogs & Podcasts</a>
                        <a href="#">Research Reports</a>
                        <a href="#">Playbooks</a>
                        <a href="#">Newsletters</a>
                        <h5 className="footer-subheading">
                            Events
                        </h5>
                        <a href="#">In-Person</a>
                        <a href="#">Virtual</a>
                    </div>
                </div>
                <div className="footer-pattern"></div>
                <div className="newsletter-box">
                    <div className="newsletter-logo">
                        <div className="inside-small">
                            THE
                        </div>
                        <div className="inside-logo">
                            INSIDE
                            <span>TR</span>
                            <span className="triangle-a">A</span>
                            <span>CK</span>
                        </div>
                    </div>
                    <p>
                        Your fast lane to banking and payments intelligence.
                    </p>
                    <button className="newsletter-button">
                        Subscribe to Our Newsletter
                        <span>↗</span>
                    </button>
                </div>
                <div className="footer-bottom">
                    <div className="footer-brand">
                        <div className="brand-symbol">
                            i2c
                        </div>
                        <div className="brand-text">
                            <strong>
                                Powered by innovation.
                            </strong>
                            <small>
                                Driven by trust.
                            </small>
                        </div>
                    </div>
                    <div className="footer-social">
                        <span>
                            Follow Us
                        </span>
                        <a href="#">
                            <FaLinkedinIn />
                        </a>
                        <a href="#">
                            <FaInstagram />
                        </a>
                    </div>
                </div>
                <div className="footer-last-row">
                    <p>
                        Copyright © {new Date().getFullYear()} i2c Inc.
                        All Rights Reserved.
                    </p>
                    <div className="footer-legal">
                        <a href="#">
                            Privacy Policy
                        </a>
                        <span>·</span>
                        <a href="#">
                            Contact Us
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
export default Footer;