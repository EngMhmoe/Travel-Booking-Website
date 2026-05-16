export const tours = [
  {
    id: 1,
    title: "Paris Romantic Escape",
    image: "/Images/Img Tours/photo1.jfif",
    
    location: "Paris, France",
    
    category: "romantic",
    badge: "Featured",
    tag: "Excellent",
    
    rating: 4.9,
    reviews: 384,
    
    price: 450,
    discount: 0, // 20%
    tax: 0.14,     // 14%

    quantity: 1,
    
    adults: 2,
    children: 0,

    date: "Jun 10 - Jun 15 (5 nights)",
 
    duration: "5days",
    durationLabel: "5 Days 4 Nights Trip",
    
    GroupSize: 15,
    places: 6,
    
    TourType: "Couple Tour",
    
    Description: "Romantic trip including Eiffel Tower, Seine cruise, and luxury dining.",
    
    language: "english",
    // languages: ["French", "English"],
    
    attractions: ["Eiffel Tower", "cruise"],
    //     attractions: [
      //   "Eiffel Tower",
      //   "Seine River Cruise",
      //   "Louvre Museum",
      // ],


      services: ["pickup", "breakfast", "guide"],
      // services: [
      //   "airport pickup",
      //   "4-star hotel",
      //   "breakfast",
      //   "private dinner",
      //   "river cruise",
      //   "couple guide",
      // ],

      StyleAddToCart: false,
    },
    
    {
      id: 2,
      title: "Rome Historical Journey",
      price: 300,
      quantity: 1,
      adults: 2,
    children: 1,
    persons: 3,
    date: "Jul 1 - Jul 6 (5 nights)",
    services: ["pickup", "guide"],
    image: "/Images/Img Tours/photo2.jfif",

    location: "Rome, Italy",
    tag: "Excellent",
    badge: "Popular",
    rating: 4.7,
    reviews: 384,

    category: "historical",
    duration: "5days",
    durationLabel: "5 Days 4 Nights Trip",
    GroupSize: 25,
    TourType: "Historical Tour",
    Description: "Explore Colosseum, Vatican, and Roman history.",
    language: "english",
    attractions: ["colosseum", "vatican"],
    places: 8,

    // 💰 Pricing
    discount: 0.2, // 20%
    tax: 0.14,     // 14%
    subtotal: 900, // price * persons
    total: 876,     // بعد الخصم + الضريبة

      StyleAddToCart: false,

  },

  {
    id: 3,
    title: "Dubai Luxury Experience",
    price: 600,
    quantity: 1,
    adults: 2,
    children: 2,
    persons: 4,
    date: "Aug 1 - Aug 6 (6 nights)",
    services: ["pickup", "breakfast", "safari"],
    image: "/Images/Img Tours/photo3.jfif",

    location: "Dubai, UAE",
    tag: "Excellent",
    badge: "30% Save",
    rating: 4.9,
    reviews: 384,

    category: "luxury",
    duration: "5days",
    durationLabel: "6 Days Luxury Trip",
    GroupSize: 20,
    TourType: "Luxury Tour",
    Description: "Burj Khalifa, desert safari, and luxury shopping.",
    language: "english",
    attractions: ["desert", "burj khalifa"],
    places: 7,

    StyleAddToCart: false,

    // 💰 Pricing
    discount: 0.2, // 20%
    tax: 0.14,     // 14%
    subtotal: 900, // price * persons
    total: 876     // بعد الخصم + الضريبة
    
  },

  {
    id: 4,
    title: "Bali Beach Escape",
    price: 500,
    quantity: 1,
    adults: 2,
    children: 0,
    persons: 2,
    date: "Sep 10 - Sep 13 (3 nights)",
    services: ["pickup", "spa"],
    image: "/Images/Img Tours/photo4.jfif",

    location: "Bali, Indonesia",
    tag: "Excellent",
    badge: "25% Save",
    rating: 4.8,
    reviews: 384,

    category: "beach",
    duration: "3days",
    durationLabel: "3 Days 1 Nights Relax Trip",
    GroupSize: 15,
    TourType: "Relaxation",
    Description: "Enjoy beaches, spas, and island vibes.",
    language: "english",
    attractions: ["beach", "spa"],
    places: 6,


    StyleAddToCart: false,

        // 💰 Pricing
    discount: 0.2, // 20%
    tax: 0.14,     // 14%
    subtotal: 900, // price * persons
    total: 876     // بعد الخصم + الضريبة
  },

  {
    id: 5,
    title: "New York City Tour",
    price: 400,
    quantity: 1,
    adults: 2,
    children: 1,
    persons: 3,
    date: "Oct 5 - Oct 10 (5 nights)",
    services: ["guide", "transport"],
    image: "/Images/Img Tours/photo5.jfif",

    location: "New York, USA",
    tag: "Excellent",
    badge: "Popular",
    rating: 4.6,
    reviews: 384,

    category: "city",
    duration: "5days",
    durationLabel: "5 Days 2 Nights City Trip",
    GroupSize: 30,
    TourType: "City Tour",
    Description: "Visit Times Square, Central Park, and Statue of Liberty.",
    language: "english",
    attractions: ["city", "statue"],
    places: 9,

    StyleAddToCart: false,

        // 💰 Pricing
    discount: 0.2, // 20%
    tax: 0.14,     // 14%
    subtotal: 900, // price * persons
    total: 876     // بعد الخصم + الضريبة
  },

  // 👇 اختصار (هكمل بنفس الجودة)
  {
    id: 6,
    title: "London Explorer",
    price: 350,
    quantity: 1,
    adults: 2,
    children: 1,
    persons: 3,
    date: "Nov 1 - Nov 7",
    services: ["breakfast"],
    image: "/Images/Img Tours/photo6.webp",

    location: "London, UK",
    tag: "Excellent",
     badge: "20% Save",
    rating: 4.5,
    reviews: 384,

    category: "city",
    duration: "7days",
    durationLabel: "7 Days 3 Nights City Trip",
    GroupSize: 35,
    TourType: "Explorer",
    Description: "Discover London landmarks and royal palaces.",
    language: "english",
    attractions: ["big ben"],
    places: 7,

    
    StyleAddToCart: false,

        // 💰 Pricing
    discount: 0.2, // 20%
    tax: 0.14,     // 14%
    subtotal: 900, // price * persons
    total: 876     // بعد الخصم + الضريبة

    
  },

  {
    id: 7,
    title: "Maldives Paradise",
    price: 900,
    quantity: 1,
    adults: 2,
    children: 0,
    persons: 2,
    date: "Dec 1 - Dec 6",
    services: ["pickup", "breakfast"],
        image: "/Images/Img Tours/photo7.jfif",


    location: "Maldives",
        tag: "Excellent",
    badge: "35% Save",
    rating: 5.0,
    reviews: 384,
    
    category: "beach",
    duration: "5days",
    durationLabel: "5 Days 2 Nights Luxury Beach",
    GroupSize: 10,
    TourType: "Relax",
    Description: "Crystal clear water and overwater villas.",
    language: "english",
    attractions: ["beach"],
    places: 5,

    StyleAddToCart: false,

        // 💰 Pricing
    discount: 0.2, // 20%
    tax: 0.14,     // 14%
    subtotal: 900, // price * persons
    total: 876     // بعد الخصم + الضريبة
  },

  // 👇 كمل لحد 20 بنفس النمط (أنا هكمّل لك بسرعة)
  {
    id: 8,
    title: "Istanbul Culture Trip",
    price: 250,
    quantity: 1,
    adults: 2,
    children: 1,
    persons: 3,
    date: "Jan 5 - Jan 10",
    services: ["guide"],
        image: "/Images/Img Tours/photo8.jfif",

    location: "Istanbul, Turkey",
        tag: "Excellent",
    badge: "18% Save",
    rating: 4.7,
    reviews: 384,

    category: "historical",
    duration: "5days",
        durationLabel: "5 Days 2 Nights Culture Tour",
    GroupSize: 20,
    TourType: "Cultural",
    Description: "Mosques, bazaars, and history.",
    language: "english",
    attractions: ["mosque"],
    places: 8,


    StyleAddToCart: false,
    
        // 💰 Pricing
    discount: 0.2, // 20%
    tax: 0.14,     // 14%
    subtotal: 900, // price * persons
    total: 876     // بعد الخصم + الضريبة
  },

  // 👇 اختصار الباقي (هكمل IDs بس بنفس الفكرة)
  { id: 9, title: "Tokyo Experience", price: 650, quantity: 1, adults: 2, children: 0, persons: 2, date: "Feb 15 - Feb 20", services: ["guide"], image: "/Images/Img Tours/photo9.jfif", location: "Tokyo, Japan",     tag: "Excellent",
     badge: "20% Save", rating: 4.8, reviews: 384, category: "modern", duration: "5days", durationLabel: "5 Days 2 Nights City", GroupSize: 15, TourType: "City", Description: "Tech city vibes.", language: "english", attractions: ["city"], places: 7 ,     // 💰 Pricing

     StyleAddToCart: false,

    discount: 0.2, // 20%
    tax: 0.14,     // 14%
    subtotal: 900, // price * persons
    total: 876     // بعد الخصم + الضريبة
     },

  { id: 10, title: "Egypt Pyramids Tour", price: 150, quantity: 1, adults: 2, children: 1, persons: 3, date: "Mar 13 - Mar 16", services: ["guide"], image: "/Images/Img Tours/photo10.jfif", location: "Giza, Egypt", tag: "Excellent",
     badge: "10% Save", rating: 4.9, reviews: 384, category: "historical", duration: "3days", durationLabel: "3 Days 1 Nights Short Trip", GroupSize: 40, TourType: "History", Description: "Pyramids & Sphinx.", language: "english", attractions: ["pyramids"], places: 5 , // 💰 Pricing

     StyleAddToCart: false,

    discount: 0.2, // 20%
    tax: 0.14,     // 14%
    subtotal: 900, // price * persons
    total: 876     // بعد الخصم + الضريبة
    },

  { id: 11, title: "Barcelona Vibes", price: 320, quantity: 1, adults: 2, children: 0, persons: 2,date: "Apr 13 - Apr 18", services: ["pickup"], image: "/Images/Img Tours/photo11.jpg", location: "Barcelona, Spain", tag: "Excellent",
     badge: "15% Save", rating: 4.6, reviews: 384, category: "city", duration: "5days", durationLabel: "5 Days 1 Nights Trip", GroupSize: 25, TourType: "City", Description: "Beach + city life.", language: "english", attractions: ["beach"], places: 6 , // 💰 Pricing

     StyleAddToCart: false,

    discount: 0.2, // 20%
    tax: 0.14,     // 14%
    subtotal: 900, // price * persons
    total: 876     // بعد الخصم + الضريبة
    },

  { id: 12, title: "Cape Town Safari", price: 500, quantity: 1, adults: 2, children: 1, persons: 3, date: "May 19 - May 24", services: ["guide"], image: "/Images/Img Tours/photo12.jfif", location: "Cape Town, South Africa", tag: "Excellent",
     badge: "22% Save",
      rating: 4.7, reviews: 384, category: "adventure", duration: "6days", durationLabel: "5 Days 1 Nights Safari", GroupSize: 18, TourType: "Safari", Description: "Wild animals & nature.", language: "english", attractions: ["safari"], places: 9 , // 💰 Pricing

      StyleAddToCart: false,

    discount: 0.2, // 20%
    tax: 0.14,     // 14%
    subtotal: 900, // price * persons
    total: 876     // بعد الخصم + الضريبة
    },

  { id: 13, title: "Sydney Opera Trip", price: 550, quantity: 1, adults: 2, children: 0, persons: 2, date: "Jun 10 - Jun 18", services: ["pickup"], image: "/Images/Img Tours/photo13.jfif", location: "Sydney, Australia", tag: "Excellent",
     badge: "20% Save",
      rating: 4.8, reviews: 384, category: "city", duration: "8days", durationLabel: "8 Days 1 Nights Trip", GroupSize: 22, TourType: "City", Description: "Opera House & beaches.", language: "english", attractions: ["opera"], places: 7 , // 💰 Pricing

      StyleAddToCart: false,

    discount: 0.2, // 20%
    tax: 0.14,     // 14%
    subtotal: 900, // price * persons
    total: 876     // بعد الخصم + الضريبة
    },

  { id: 14, title: "Thailand Phuket Trip", price: 300, quantity: 1, adults: 2, children: 1, persons: 3, date: "Jul 20 - Jul 26", services: ["breakfast"], image: "/Images/Img Tours/photo14.jfif", location: "Phuket, Thailand", tag: "Excellent",
     badge: "12% Save", rating: 4.7, reviews: 384, category: "beach", duration: "6days", durationLabel: "6 Days 3 Nights Beach", GroupSize: 20, TourType: "Relax", Description: "Island beaches.", language: "english", attractions: ["island"], places: 6 , // 💰 Pricing

     StyleAddToCart: false,

    discount: 0.2, // 20%
    tax: 0.14,     // 14%
    subtotal: 900, // price * persons
    total: 876     // بعد الخصم + الضريبة
    },

  { id: 15, title: "Germany Berlin Tour", price: 280, quantity: 1, adults: 2, children: 0, persons: 2,date: "Aug 20 - Aug 24", services: ["guide"], image: "/Images/Img Tours/photo15.jfif", location: "Berlin, Germany", tag: "Excellent",
     badge: "8% Save", rating: 4.5, reviews: 384, category: "historical", duration: "4days", durationLabel: "4 Days 1 Nights Trip", GroupSize: 30, TourType: "History", Description: "WW2 sites.", language: "english", attractions: ["museum"], places: 6 , // 💰 Pricing

     StyleAddToCart: false,

    discount: 0.2, // 20%
    tax: 0.14,     // 14%
    subtotal: 900, // price * persons
    total: 876     // بعد الخصم + الضريبة
    },

  { id: 16, title: "Canada Nature Trip", price: 600, quantity: 1, adults: 2, children: 1, persons: 3, date: "Sep 17 - Sep 22", services: ["transport"], image: "/Images/Img Tours/photo16.jfif" ,  location: "Banff, Canada", tag: "Excellent",
     badge: "25% Save", rating: 4.9, reviews: 384, category: "nature", duration: "6days", durationLabel: "6 Days 2 Nights Nature", GroupSize: 18, TourType: "Nature", Description: "Lakes & mountains.", language: "english", attractions: ["mountain"], places: 8 , // 💰 Pricing

     StyleAddToCart: false,

    discount: 0.2, // 20%
    tax: 0.14,     // 14%
    subtotal: 900, // price * persons
    total: 876     // بعد الخصم + الضريبة
    },

  { id: 17, title: "Brazil Rio Carnival", price: 550, quantity: 1, adults: 2, children: 0, persons: 2, date: "Oct 15 - Oct 20", services: ["guide"], image: "/Images/Img Tours/photo17.jfif", location: "Rio, Brazil", tag: "Excellent",
     badge: "5% Save", rating: 4.8, reviews: 384, category: "festival", duration: "5days", durationLabel: "6 Days 2 Nights Event", GroupSize: 40, TourType: "Festival", Description: "Carnival vibes.", language: "english", attractions: ["festival"], places: 7 , // 💰 Pricing

     StyleAddToCart: false,

    discount: 0.2, // 20%
    tax: 0.14,     // 14%
    subtotal: 900, // price * persons
    total: 876     // بعد الخصم + الضريبة
    },

  { id: 18, title: "India Taj Mahal Tour", price: 200, quantity: 1, adults: 2, children: 1, persons: 3, date: "Nov 15 - Nov 13", services: ["guide"], image: "/Images/Img Tours/photo18.jfif", location: "Agra, India", tag: "Excellent",
     badge: "18% Save", rating: 4.7, reviews: 384, category: "historical", duration: "3days", durationLabel: "3 Days 2 Nights Short", GroupSize: 35, TourType: "History", Description: "Taj Mahal visit.", language: "english", attractions: ["taj mahal"], places: 5 , // 💰 Pricing

     StyleAddToCart: false,

    discount: 0.2, // 20%
    tax: 0.14,     // 14%
    subtotal: 900, // price * persons
    total: 876     // بعد الخصم + الضريبة
    },

  { id: 19, title: "Norway Northern Lights", price: 750, quantity: 1, adults: 2, children: 0, persons: 2, date: "Dec 15 - Dec 20", services: ["guide"], image: "/Images/Img Tours/photo19.jfif", location: "Tromso, Norway", tag: "Excellent",
     badge: "28% Save", rating: 5.0, reviews: 384, category: "nature", duration: "5days", durationLabel: "5 Days 2 Nights Special", GroupSize: 12, TourType: "Nature", Description: "Northern lights experience.", language: "english", attractions: ["aurora"], places: 4 , // 💰 Pricing

     StyleAddToCart: false,

    discount: 0.2, // 20%
    tax: 0.14,     // 14%
    subtotal: 900, // price * persons
    total: 876     // بعد الخصم + الضريبة
    },

    { id: 20, title: "Greece Santorini Sunset", price: 480, quantity: 1, adults: 2, children: 0, persons: 2, date: "May 15 - May 20", services: ["breakfast"], image: "/Images/Img Tours/photo20.jpg", location: "Santorini, Greece", tag: "Excellent",
     badge: "22% Save", rating: 4.9, reviews: 384, category: "romantic", duration: "5days", durationLabel: "5 Days 2 Nights Trip", GroupSize: 16, TourType: "Relax", Description: "Sunset & sea view.", language: "english", attractions: ["sunset"], places: 6 , // 💰 Pricing

     StyleAddToCart: false,

    discount: 0.2, // 20%
    tax: 0.14,     // 14%
    subtotal: 900, // price * persons
    total: 876     // بعد الخصم + الضريبة
    },

];