const Features = () => {
    return (<>
         <section className="imgId container-fluid">
                <img src="/5.png" className="imgId-image" alt="Efficiency and scalability" />
                <div className="imgId-overlay"></div>
                <div className="imgId-content">
                    <p className="imgTxt">Engineered for efficiency. <br />Streamlined for scalability.</p>
                </div>
            </section>
        <section className="features-section">

            <div className="container">

                <div className="row">
                    <div className="col-lg-5">
                        <div className="reliable-section">
                            <div className="reliable-triangle">
                                <img
                                    src="/5.png"
                                    alt="Reliable platform"
                                    className="reliable-image"
                                />
                                <div className="reliable-text">
                                    Reliable
                                </div>
                            </div>
                            <div className="statistics">
                                <div className="stat-item">
                                    <div className="stat-number blue">
                                        <span className="stat-dot"></span>
                                        99.999%
                                    </div>
                                    <div className="stat-label">
                                        Historical Availability
                                    </div>
                                </div>
                                <div className="stat-item">
                                    <div className="stat-number">
                                        360°
                                    </div>
                                    <div className="stat-label">
                                        Customer-Centric Data
                                        <br />
                                        Service Architecture
                                    </div>
                                </div>
                                <div className="stat-item">
                                    <div className="stat-number">
                                        1
                                    </div>
                                    <div className="stat-label">
                                        Unified Global Platform
                                        <br />
                                        and Technology Stack
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-7">
                        <div className="features-heading">
                            <h2>
                                Unified platform built upon
                                <br />
                                a customer-centric frame
                                <br />
                                to uncover growth and innovation.
                            </h2>
                        </div>
                        <div className="row feature-cards">
                            <div className="col-md-4">
                                <div className="feature-card">
                                    <div className="feature-icon">
                                        🏦
                                    </div>
                                    <p>
                                        Expand to new
                                        <br />
                                        markets & products,
                                        <br />
                                        faster.
                                    </p>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="feature-card">
                                    <div className="feature-icon">
                                        👥
                                    </div>
                                    <p>
                                        Drive smarter
                                        <br />
                                        customer
                                        <br />
                                        experiences.
                                    </p>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="feature-card">
                                    <div className="feature-icon">
                                        🛡️
                                    </div>
                                    <p>
                                        Enjoy less than 5
                                        <br />
                                        minutes downtime
                                        <br />
                                        per year.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="engine-section">
                            <h3>
                                One engine. All power.
                            </h3>
                            <p>
                                Infinite journeys without legacy limits
                                or public cloud instability.
                            </p>
                            <button className="explore-btn">
                                Start Exploring
                                <span>↗</span>
                            </button>
                        </div>
                        <div className="differential-section">
                            <h3>
                                Shift the power differential.
                            </h3>
                            <p>
                                Watch how i2c helps these visionaries
                                outperform outdated banking and payments
                                platforms to scale fast and modernize to last.
                            </p>
                            <div className="testimonial-row">
                                <div className="main-video-card">
                                    <img
                                        src="/6.png"
                                        alt="Customer testimonial"
                                    />
                                    <div className="video-info">
                                        <div>
                                            <strong>
                                                Mario Fujii
                                            </strong>
                                            <small>
                                                President & CEO | BB Americas Bank
                                            </small>
                                        </div>
                                        <button className="play-btn">
                                            ▶
                                        </button>
                                    </div>
                                </div>
                                <div className="small-testimonial">
                                    <p>
                                        Rapid, nearly frictionless
                                        integration and launch of
                                        credit self-service...
                                    </p>
                                    <div className="brand">
                                        belize
                                        <br />
                                        bank
                                    </div>
                                </div>
                                <div className="small-testimonial">
                                    <p>
                                        Powering people
                                        who fuel the
                                        economy.
                                    </p>
                                    <div className="brand payactive">
                                        payactiv
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>);
};
export default Features;