const Stats = () => {
    return (
        <section id="stats" className="trusted-section">

            <div className="container">

                <div className="row">

                    {/* =========================================
                        LEFT SIDE
                    ========================================= */}
                    <div className="col-lg-5">

                        <div className="trusted-left">

                            {/* Triangle */}
                            <div className="trusted-triangle">

                                <img
                                    src="/9.png"
                                    alt="Trusted"
                                />

                                <div className="trusted-overlay"></div>

                                <div className="trusted-title">
                                    Trusted
                                </div>

                            </div>


                            {/* Statistics */}
                            <div className="trusted-stats">

                                {/* 1600+ */}
                                <div className="trusted-stat">

                                    <div className="trusted-value">
                                        1,600+
                                    </div>

                                    <p>
                                        Global Experts
                                        <br />
                                        Supporting Clients
                                        <br />
                                        Worldwide
                                    </p>

                                </div>


                                {/* 2x */}
                                <div className="trusted-stat">

                                    <div className="trusted-value">
                                        2x
                                    </div>

                                    <p>
                                        Monthly Software
                                        <br />
                                        Releases for Rapid
                                        <br />
                                        Market Delivery
                                    </p>

                                </div>


                                {/* 25+ */}
                                <div className="trusted-stat trusted-active">

                                    <div className="trusted-value">
                                        <span></span>
                                        25+
                                    </div>

                                    <p>
                                        Years of Operation in
                                        <br />
                                        Banking and Payments
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* =========================================
                        RIGHT SIDE
                    ========================================= */}
                    <div className="col-lg-7">

                        {/* Heading */}
                        <div className="trusted-heading">

                            <h2>
                                Decades of experience drive
                                <br />
                                innovation and speed to market.
                            </h2>

                        </div>


                        {/* Feature Cards */}
                        <div className="row trusted-feature-row">

                            {/* Card 1 */}
                            <div className="col-md-4">

                                <div className="trusted-feature-card">

                                    <div className="trusted-feature-icon">
                                        📈
                                    </div>

                                    <p>
                                        Speed past the
                                        <br />
                                        competition with rapid
                                        <br />
                                        product deployment.
                                    </p>

                                </div>

                            </div>


                            {/* Card 2 */}
                            <div className="col-md-4">

                                <div className="trusted-feature-card">

                                    <div className="trusted-feature-icon">
                                        🚀
                                    </div>

                                    <p>
                                        Implement fast with
                                        <br />
                                        accelerated, expert
                                        <br />
                                        GTM strategies.
                                    </p>

                                </div>

                            </div>


                            {/* Card 3 */}
                            <div className="col-md-4">

                                <div className="trusted-feature-card">

                                    <div className="trusted-feature-icon">
                                        🧭
                                    </div>

                                    <p>
                                        Navigate with a
                                        <br />
                                        guided track record of
                                        <br />
                                        banking and payments
                                        <br />
                                        ingenuity.
                                    </p>

                                </div>

                            </div>

                        </div>


                        {/* Description */}
                        <div className="trusted-description">

                            <h3>
                                Responsive handling. Guided navigation.
                            </h3>

                            <p>
                                Built on a foundation of stability and for
                                what's next.
                            </p>

                            <button className="trusted-btn">
                                Learn More
                                <span>↗</span>
                            </button>

                        </div>


                        {/* =====================================
                            VIDEO / TESTIMONIAL SECTION
                        ===================================== */}

                        <div className="front-section">

                            <h3>
                                Shift to the front of the pack.
                            </h3>

                            <p>
                                Watch how i2c helps these visionaries
                                outmaneuver competitors in an increasingly
                                crowded banking and payments race.
                            </p>


                            <div className="front-testimonials">

                                {/* Small Card 1 */}
                                <div className="front-card">

                                    <p>
                                        Building a bank
                                        <br />
                                        that drives
                                        <br />
                                        financial inclusion.
                                    </p>

                                    <div className="company-logo qik-logo">
                                        Qik
                                    </div>

                                </div>


                                {/* Small Card 2 */}
                                <div className="front-card cariq-card">

                                    <p>
                                        Issuing the world's
                                        <br />
                                        first payment
                                        <br />
                                        credential to a
                                        <br />
                                        machine.
                                    </p>

                                    <div className="company-logo cariq-logo">
                                        CarIQ
                                    </div>

                                </div>


                                {/* Video */}
                                <div className="front-video">

                                    <img
                                        src="/10.png"
                                        alt="Daniel Citron testimonial"
                                    />

                                    <div className="front-video-overlay"></div>

                                    <div className="front-video-info">

                                        <strong>
                                            Daniel Citron
                                        </strong>

                                        <small>
                                            Chief Solutions Officer | Jifiti
                                        </small>

                                    </div>

                                    <button className="front-play">
                                        ▶
                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default Stats;