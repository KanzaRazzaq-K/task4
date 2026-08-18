const BelowHero = () => {
    return (
        <section className="video-section" id="vid">
            <video
                className="hero-video" autoPlay muted loop playsInline
            >
                <source src="/hero-video.mp4" type="video/mp4" />
            </video>
            <div className="video-overlay"></div>
            <div className="video-content">
                <div className="video-card">
                    <div className="video-card-preview">
                        <video autoPlay muted loop playsInline>
                            <source src="/hero-video.mp4" type="video/mp4" />
                        </video>
                    </div>
                    <div className="video-card-info">
                        <div className="video-card-title">
                            See Us <br /> in Action
                        </div>
                        <button
                            className="video-play-button" onClick={() => {
                                document.getElementById("vid")?.scrollIntoView({behavior: "smooth"
                                    });
                            }}
                        >
                            ▶
                        </button>
                    </div>
                </div>
                <p className="video-description">
                    Deliver your program faster, more profitably and
                    <br className="desktop-break" />
                    ensure a superior customer experience.
                </p>
            </div>
        </section>
    );
};
export default BelowHero;
