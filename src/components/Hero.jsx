import Carousel from "react-bootstrap/Carousel";
const Hero = () => {
    return (
            <section className="hero-section">
                <div className="hero-container">
                    <div className="hero-left">
                        <h1 className="hero-title">
                            Powered by innovation<span>.</span><br />Driven by trust<span>.</span>
                        </h1>
                        <div className="hero-services">
                            <span>Issuer Processing</span>
                            <b>•</b>
                            <span>Core Banking</span>
                            <b>•</b>
                            <span>Money Movement</span>
                        </div>

                        <p className="hero-description">
                            i2c delivers bold innovation with rock-solid reliability to
                            supercharge your banking and payments. Our unified global
                            platform, composable building-block solutions and trusted
                            ingenuity help you ditch the legacy dinosaurs and modern
                            daredevils, scale steady and accelerate profits with ease.
                        </p>
                        <button className="btn-primary">
                            Contact Us <span>↗</span>
                        </button>
                    </div>
                    <div className="hero-right">
                        <Carousel controls={false} indicators={true} interval={4000} fade={true} className="hero-carousel">
                            <Carousel.Item>
                                <div className="hero-triangle">
                                    <img
                                        src="/2.png" alt="First slide" />
                                </div>
                            </Carousel.Item>
                            <Carousel.Item>
                                <div className="hero-triangle">
                                    <img src="/3.png" alt="Second slide" />
                                    </div>
                            </Carousel.Item>
                            <Carousel.Item>
                                <div className="hero-triangle">
                                    <img src="/4.png" alt="Third slide" />
                                    </div>
                            </Carousel.Item>
                        </Carousel>
                    </div>
                </div>
            </section>
    );
};
export default Hero;