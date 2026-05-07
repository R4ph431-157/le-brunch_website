export const events = [
  {
    id: 1,
    title: "Match Screenings",
    tagline: "Big screens, cold drinks, great food",
    date: "Game Days",
    time: "Check schedule",
    media: {
      type: "video" as const,
      src: "https://res.cloudinary.com/dh6rvtypf/video/upload/IMG_6444_eskoyu.mp4",
    },
    category: "social",
  },
  {
    id: 2,
    title: "Rooftop DJ Nights",
    tagline: "Sunset sessions with local DJs",
    date: "Fridays & Saturdays",
    time: "6PM – 1AM",
    media: {
      type: "image" as const,
      src: "https://readdy.ai/api/search-image?query=rooftop%20DJ%20night%20party%20at%20sunset%20with%20warm%20string%20lights%2C%20crowd%20dancing%2C%20tropical%20plants%2C%20vibrant%20nightlife%20energy%2C%20warm%20amber%20and%20orange%20lighting%2C%20professional%20event%20photography%2C%20luxury%20venue%20atmosphere%2C%20Instagram%20party%20vibes&width=600&height=400&seq=evt2&orientation=landscape",
    },
    category: "nightlife",
  },
  {
    id: 3,
    title: "Sunrise Yoga + FitBrunch",
    tagline: "Morning flow followed by a healthy feast",
    date: "Saturdays",
    time: "7AM – 10AM",
    media: {
      type: "image" as const,
      src: "https://readdy.ai/api/search-image?query=group%20yoga%20class%20on%20a%20sunny%20rooftop%20terrace%20with%20tropical%20plants%20and%20warm%20morning%20light%2C%20people%20in%20athletic%20wear%20doing%20poses%2C%20peaceful%20zen%20atmosphere%2C%20professional%20wellness%20photography%2C%20warm%20earthy%20tones%2C%20luxury%20lifestyle%20aesthetic&width=600&height=400&seq=evt3&orientation=landscape",
    },
    category: "fitness",
  },
  {
    id: 4,
    title: "Sunday Brunch & Beats",
    tagline: "Live acoustic + bottomless mimosas",
    date: "Every Sunday",
    time: "10AM – 2PM",
    media: {
      type: "image" as const,
      src: "https://readdy.ai/api/search-image?query=Sunday%20brunch%20event%20with%20live%20acoustic%20guitarist%20performing%20in%20a%20cozy%20modern%20restaurant%2C%20warm%20golden%20morning%20light%2C%20guests%20enjoying%20food%20and%20music%2C%20string%20lights%2C%20tropical%20plants%2C%20professional%20event%20photography%2C%20warm%20earthy%20tones%2C%20Instagram-worthy%20atmosphere&width=600&height=400&seq=evt1&orientation=landscape",
    },
    category: "brunch",
  },
];
