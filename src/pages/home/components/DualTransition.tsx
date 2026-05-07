import { useNavigate } from "react-router-dom";

const BRUNCH_IMAGE = "https://readdy.ai/api/search-image?query=luxury%20brunch%20scene%20with%20beautifully%20plated%20eggs%20benedict%20fresh%20tropical%20fruit%20and%20sparkling%20wine%20on%20marble%20table%2C%20warm%20golden%20morning%20light%2C%20close%20up%20food%20photography%2C%20creamy%20warm%20tones%2C%20high-end%20restaurant%20aesthetic%2C%20rich%20earthy%20tones%2C%20Instagram-worthy%20presentation&width=720&height=900&seq=dual1&orientation=portrait";
const GYM_IMAGE = "https://readdy.ai/api/search-image?query=dramatic%20fitness%20gym%20scene%20with%20athlete%20doing%20deadlift%20in%20dark%20industrial%20gym%20with%20warm%20orange%20accent%20lighting%2C%20cinematic%20moody%20atmosphere%2C%20high%20contrast%2C%20professional%20fitness%20photography%2C%20dark%20charcoal%20background%20with%20warm%20amber%20highlights%2C%20luxury%20gym%20aesthetic&width=720&height=900&seq=dual2&orientation=portrait";

export default function DualTransition() {
  const navigate = useNavigate();

  return (
    <section className="relative h-[80vh] md:h-screen overflow-hidden">
      {/* Split background */}
      <div className="absolute inset-0 flex">
        {/* Left: Brunch */}
        <div className="w-1/2 relative overflow-hidden">
          <img
            src={BRUNCH_IMAGE}
            alt="Brunch side"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        </div>
        {/* Right: Gym */}
        <div className="w-1/2 relative overflow-hidden">
          <img
            src={GYM_IMAGE}
            alt="Gym side"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-black/30 to-transparent" />
        </div>
      </div>

      {/* Center content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <span className="text-[10px] tracking-[0.4em] uppercase text-white/50 font-inter mb-6">
          Two Worlds. One Destination.
        </span>
        <h2
          className="text-4xl md:text-6xl lg:text-8xl text-white leading-[0.95] mb-6"
          style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300 }}
        >
          Fuel Your
          <br />
          <span className="italic" style={{ fontWeight: 400 }}>Body</span>
        </h2>
        <p className="text-sm md:text-base text-white/50 font-inter tracking-wide mb-10 max-w-md">
          Train your mind. Nourish your soul. Two brands. One lifestyle.
        </p>
        <button
          onClick={() => navigate("/gym")}
          className="px-10 py-4 bg-white/10 backdrop-blur-sm border border-white/30 text-white text-sm tracking-[0.15em] uppercase font-medium rounded-full hover:bg-white hover:text-charcoal transition-all duration-500 cursor-pointer whitespace-nowrap"
        >
          Discover Le Gym
        </button>
      </div>
    </section>
  );
}
