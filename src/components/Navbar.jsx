import { useState } from "react";
import {
    FaVolumeMute,
    FaSearch,
    FaUser,
    FaBuilding,
} from "react-icons/fa";

const Navbar = () => {

    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="main-navbar">

            <div className="navbar-container">

                {/* LOGO */}
                <div className="navbar-logo">
                    <img
                        src="/1.png"
                        alt="i2c Logo"
                    />
                </div>


                {/* MAIN NAVIGATION */}
                <div className="navbar-links">

                    <a href="#features">
                        Who We Serve ↗
                    </a>

                    <a href="#stats">
                        What We Do ↗
                    </a>

                    <a href="#testimonials">
                        How We're Different ↗
                    </a>

                    <a href="#contact">
                        Who We Are ↗
                    </a>

                    <a href="#contact">
                        In The Know
                    </a>

                </div>


                {/* RIGHT SIDE */}
                <div className="navbar-actions">

                    {/* SOUND */}
                    <button className="nav-icon">
                        <FaVolumeMute />
                    </button>


                    {/* MENU */}
                    <button
                        className="nav-icon menu-button"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? "✕" : "☰"}
                    </button>


                    {/* SEARCH */}
                    <button className="nav-icon">
                        <FaSearch />
                    </button>


                    {/* USER */}
                    <button className="nav-square-icon">
                        <FaUser />
                    </button>


                    {/* BUSINESS */}
                    <button className="nav-square-icon orange-icon">
                        <FaBuilding />
                    </button>


                    {/* CONTACT */}
                    <button className="contact-button">
                        Contact Us ↗
                    </button>

                </div>

            </div>


            {/* ================= MEGA MENU ================= */}

            {isOpen && (

                <div className="mega-menu">

                    {/* SEARCH BAR */}

                    <div className="mega-search">

                        <FaSearch />

                        <input
                            type="text"
                            placeholder="Search..."
                        />

                    </div>


                    {/* MENU COLUMNS */}

                    <div className="mega-columns">


                        {/* ================= COLUMN 1 ================= */}

                        <div className="mega-column">

                            <h6>
                                Who We Serve ↗
                            </h6>

                            <a href="#">Banks</a>
                            <a href="#">Credit Unions</a>
                            <a href="#">Fintechs</a>
                            <a href="#">Governments</a>
                            <a href="#">Partners</a>

                            <h5>
                                Our Clients
                            </h5>

                            <a href="#">Client Map</a>
                            <a href="#">Client Testimonials</a>
                            <a href="#">Case Studies</a>
                            <a href="#">Client Login</a>
                            <a href="#">Developers</a>
                            <a href="#">API Library</a>

                        </div>


                        {/* ================= COLUMN 2 ================= */}

                        <div className="mega-column">

                            <h6>
                                What We Do ↗
                            </h6>

                            <a
                                href="#"
                                className="mega-main-link"
                            >
                                Issuer Processing
                            </a>

                            <a href="#">Credit</a>
                            <a href="#">Debit</a>
                            <a href="#">Prepaid</a>

                            <a
                                href="#"
                                className="mega-main-link mega-space"
                            >
                                Core Banking
                            </a>

                            <a
                                href="#"
                                className="mega-main-link"
                            >
                                Money Movement
                            </a>

                            <h5>
                                Value-Added Services
                            </h5>

                            <a href="#">
                                Implementation Management
                            </a>

                            <a href="#">
                                Program Management Support
                            </a>

                            <a href="#">
                                Fraud Risk Management
                            </a>

                            <a href="#">
                                Dispute & Chargeback Resolution
                            </a>

                            <a href="#">
                                Lifecycle Consultation
                            </a>

                            <a href="#">
                                Customer Care
                            </a>

                            <a href="#">
                                Rewards & Loyalty Engagement
                            </a>

                            <a href="#">
                                Reporting & Analytics
                            </a>

                            <a href="#">
                                C-Applications
                            </a>

                        </div>


                        {/* ================= COLUMN 3 ================= */}

                        <div className="mega-column">

                            <h6>
                                How We're Different ↗
                            </h6>

                            <a
                                href="#"
                                className="mega-main-link"
                            >
                                All-in-One Platform
                            </a>

                            <a
                                href="#"
                                className="mega-main-link"
                            >
                                Composable Solutions
                            </a>

                            <a
                                href="#"
                                className="mega-main-link"
                            >
                                Trusted Experience
                            </a>

                        </div>


                        {/* ================= COLUMN 4 ================= */}

                        <div className="mega-column">

                            <h6>
                                Who We Are ↗
                            </h6>

                            <a
                                href="#"
                                className="mega-main-link"
                            >
                                Our Story
                            </a>

                            <a
                                href="#"
                                className="mega-main-link"
                            >
                                Meet Our Leaders
                            </a>

                            <a
                                href="#"
                                className="mega-main-link"
                            >
                                Our Global Footprint
                            </a>

                            <a
                                href="#"
                                className="mega-main-link"
                            >
                                Supercharge Your Career
                            </a>

                            <a
                                href="#"
                                className="mega-main-link"
                            >
                                Power with Purpose
                            </a>

                        </div>


                        {/* ================= COLUMN 5 ================= */}

                        <div className="mega-column">

                            <h6>
                                In The Know
                            </h6>

                            <h5>
                                Newsroom
                            </h5>

                            <a href="#">News</a>
                            <a href="#">Awards</a>

                            <h5>
                                Insights
                            </h5>

                            <a href="#">Blogs & Podcasts</a>
                            <a href="#">Research Reports</a>
                            <a href="#">Playbooks</a>
                            <a href="#">Newsletters</a>

                            <h5>
                                Events
                            </h5>

                            <a href="#">In-Person</a>
                            <a href="#">Virtual</a>

                        </div>

                    </div>

                </div>

            )}

        </nav>
    );
};

export default Navbar;