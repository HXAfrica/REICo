


const HeroVideo = ({ videoSrc, posterSrc = "" }) => {
    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden">

            <video
                autoPlay
                loop
                muted
                playsinline
                className="absolute z-10 w-auto min-w-full min-h-full max-w-none object-cover"
                poster={posterSrc}
            >
                <source src={videoSrc} type="video/mp4" />
                Your browser does not support the video tag.
            </video>

            <div className="absolute inset-0 z-20 bg-black/50"></div>

            <div className="relative z-30 text-center text-white px-6">
                <h1 className="text-5xl md:text-7xl font-bold mb-4">Captivating Headline</h1>
                <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
                    Engage your audience with stunning visuals that set the tone for your brand's experience.
                </p>
                <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg font-semibold transition">
                    Get Started
                </button>
            </div>
        </section>
    );
};

export default HeroVideo;


