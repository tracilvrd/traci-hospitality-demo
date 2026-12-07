/* HOTEL PERSONALISATION
   Edit this file to create a client-specific demonstration.
   Keep all values illustrative until the hotel verifies its own details.
*/
window.HOTEL_CONFIG = {
  hotel: {
    name: "Empire Hotel & Suites",
    shortName: "Empire",
    monogram: "E",
    tagline: "An Imperial Hospitality Experience",
    description: "Welcome to Empire Hotel & Suites — a distinctive world of considered luxury, attentive service and memorable stays.",
    heroTitle: "Enter a<br>world apart.",
    heroEyebrow: "A stay shaped by distinction",
    primaryAction: "Discover the Empire ↗",
    secondaryAction: "Explore your stay",
    operationsLabel: "Empire operations · Concept preview",
    ecosystemCaption: "THE EMPIRE EXPERIENCE",
    supportHeading: "Every detail, considered.",
    supportCopy: "From the first welcome to the final farewell, discover a connected hospitality experience shaped around the guest.",
    lobbyLabel: "The Grand Lobby",
    exploreLabel: "The Estate",
    roomsLabel: "Suites & Rooms",
    operationsShortLabel: "EMPIRE OPERATIONS · DEMO"
  },

  brand: {
    colors: {
      forest: "#21150F",
      deep: "#100D0B",
      green: "#A94F24",
      sage: "#C8793D",
      ivory: "#F4EEE5",
      paper: "#E8DCCB",
      gold: "#D6B36A",
      ink: "#211812",
      muted: "#9A8B7C"
    },
    fonts: {
      serif: "'Playfair Display', Georgia, serif",
      sans: "'DM Sans', Arial, sans-serif"
    },
    images: {
      /* Replace with Empire-approved photography before a client presentation. */
      hero: "",
      guest: ""
    }
  },

  guestExperience: {
    label: "Empire Guest",
    descriptor: "Your imperial concierge",
    greeting: "Welcome to the Empire",
    welcomeMessage: "Your imperial stay, brought together in one place. Explore your experience, discover services and connect with your host. This is a sample guest view; no personal details are collected or stored.",
    heading: "Your Empire.<br>Your experience.",
    sectionIntro: "Meet Empire Guest — a digital companion designed to bring the guest journey together before, during and after a stay. Every request below is a local simulation and is not sent to hotel staff.",
    panelEyebrow: "Your private guest space",
    persona: {
      name: "Emperor Nero",
      title: "Your Imperial Host",
      monogram: "EN",
      avatar: ""
    },
    services: [
      { type: "housekeeping", name: "Imperial housekeeping", description: "Arrange room care and fresh amenities" },
      { type: "dining", name: "In-suite dining", description: "Explore dining and room service" },
      { type: "reception", name: "Guest relations", description: "Request assistance from the front desk" },
      { type: "concierge", name: "The city guide", description: "Discover experiences beyond the hotel" }
    ]
  },

  operations: {
    labels: {
      overview: "Empire at a glance",
      rooms: "Rooms & suite readiness",
      housekeeping: "Housekeeping & service",
      arrivals: "Guest arrivals & departures",
      maintenance: "Property maintenance"
    },
    rooms: [
      {id:"204",type:"Imperial Deluxe Room",status:"Ready",note:"Inspected and prepared for an upcoming arrival."},
      {id:"208",type:"Executive Room",status:"Cleaning",note:"Departure clean underway. Fresh amenities requested."},
      {id:"312",type:"Royal Suite",status:"Ready",note:"Turn-down completed. Suite is ready."},
      {id:"315",type:"Imperial Deluxe Room",status:"Inspection",note:"Final room check is waiting to be completed."},
      {id:"401",type:"Executive Room",status:"Occupied",note:"In-house guest. Scheduled service is tomorrow."},
      {id:"502",type:"Royal Suite",status:"Maintenance",note:"Sample maintenance hold: bedside reading light."}
    ],
    tasks: [
      {id:"task-208",room:"208",title:"Executive room departure clean",team:"Empire housekeeping · Sample team",status:"In progress",time:"Started 10 minutes ago"},
      {id:"task-315",room:"315",title:"Final room inspection",team:"Empire housekeeping · Sample team",status:"Pending",time:"Arrival expected this afternoon"},
      {id:"task-204",room:"204",title:"Prepare imperial welcome amenities",team:"Empire guest services · Sample team",status:"Pending",time:"Before next arrival"},
      {id:"task-312",room:"312",title:"Refresh suite amenities",team:"Empire housekeeping · Sample request",status:"Done",time:"Completed 9:24 AM"}
    ]
  }
};

// Empire Hotel demonstration spaces. Replace illustrative photography with approved property images.


// Default illustrative property content. Replace these arrays for each client.
window.HOTEL_CONFIG.spaces = [
    {name:'The Grand Lobby',kind:'The imperial welcome',desc:'A commanding arrival experience with considered finishes, attentive reception and room to pause.',images:['photo-1566073771259-6a8506099945','photo-1600210492486-724fe5c67fb0','photo-1600607687939-ce8a6c25118c','photo-1600566753086-00f18fb6b3ea','photo-1600607687920-4e2a09cf159d'],views:['Grand arrival','Reception','The lounge','Material details','Looking back']},
    {name:'The Royal Suites',kind:'A private world',desc:'Generous suite concepts designed around privacy, comfort and an elevated sense of occasion.',images:['photo-1611892440504-42a792e24d32','photo-1616486338812-3dadae4b4ace','photo-1618221195710-dd6b41faaea6','photo-1617104678098-de229db51175','photo-1600607687644-c7171b42498f'],views:['Suite entrance','Sleeping chamber','Private lounge','Bath & details','Looking back']},
    {name:'The Imperial Lounge',kind:'Gather in good company',desc:'An elegant setting for conversation, private meetings and unhurried moments.',images:['photo-1600607687939-ce8a6c25118c','photo-1600566753190-17f0baa2a6c3','photo-1600210492486-724fe5c67fb0','photo-1600607687920-4e2a09cf159d','photo-1600566753086-00f18fb6b3ea'],views:['Lounge entrance','Conversation salon','Quiet corner','Reading space','Looking across']},
    {name:'The Pool & Terrace',kind:'A moment above the ordinary',desc:'A considered retreat for relaxation, refreshment and time away from the pace of the day.',images:['photo-1576013551627-0cc20b96c2a7','photo-1572331165267-854da2b10ccc','photo-1575429198097-0414ec08e8cd','photo-1571902943202-507ec2618e8f','photo-1576013551627-0cc20b96c2a7'],views:['Terrace approach','Water edge','Lounge chairs','Pool details','Looking back']},
    {name:'The Fitness Club',kind:'Strength & restoration',desc:'A welcoming space for movement, training and personal wellbeing.',images:['photo-1534438327276-14e5300c3a48','photo-1517836357463-d25dfeac3438','photo-1571019613454-1cb2f99b2d8b','photo-1581009146145-b5ef050c2e1e','photo-1534258936925-c58bed479fcb'],views:['Club entrance','Training floor','Movement space','Equipment details','Looking back']},
    {name:'The Imperial Table',kind:'An occasion at every table',desc:'A dining concept built around generous hospitality, thoughtful service and memorable meals.',images:['photo-1414235077428-338989a2e8c0','photo-1517248135467-4c7edcad34c4','photo-1555396273-367ea4eb4db5','photo-1559339352-11d035aa65de','photo-1517248135467-4c7edcad34c4'],views:['Dining room','The table','Restaurant detail','The bar','Looking back']}
   ];
window.HOTEL_CONFIG.rooms = [
    {name:'Imperial Deluxe Room',tag:'A refined private retreat',desc:'An elegant room concept with considered details, generous comfort and a calm atmosphere.',features:['King bed','Premium bathroom','Dedicated work area'],images:['photo-1611892440504-42a792e24d32','photo-1616486338812-3dadae4b4ace','photo-1618221195710-dd6b41faaea6','photo-1617104678098-de229db51175','photo-1600607687644-c7171b42498f'],views:['Room entrance','Sleeping area','Window side','Bath & details','Looking back']},
    {name:'Executive Room',tag:'Space to work and unwind',desc:'A more expansive room concept balancing productivity, privacy and relaxation.',features:['King bed','Work lounge','Premium amenities'],images:['photo-1600607687939-ce8a6c25118c','photo-1600566753086-00f18fb6b3ea','photo-1600607687920-4e2a09cf159d','photo-1600566753190-17f0baa2a6c3','photo-1600210492486-724fe5c67fb0'],views:['Room entrance','Lounge area','Work & rest','Bath & details','Looking back']},
    {name:'Royal Suite',tag:'The Empire at its most intimate',desc:'A signature suite concept with room to entertain, retreat and make the stay your own.',features:['Separate living room','Private dining','Luxury bathroom'],images:['photo-1600210492486-724fe5c67fb0','photo-1600607687939-ce8a6c25118c','photo-1600607687644-c7171b42498f','photo-1616486338812-3dadae4b4ace','photo-1600566753086-00f18fb6b3ea'],views:['Suite arrival','Living room','Private retreat','Suite details','Looking back']}
   ];
