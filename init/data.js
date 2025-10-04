// const sampleListings = [
//   {
//     title: "The Louvre",
//     description: "World-renowned art museum featuring masterpieces such as the Mona Lisa and the Venus de Milo.",
//     image: ["https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"],
//     price: 17,
//     location: "Paris",
//     country: "France",
//     category: "Art Museums",
//     geometry: {
//       type: "Point",
//       coordinates: [2.3364, 48.8606]
//     },
//     opening: "09:00",
//     closing: "18:00"
//   },
//   {
//     title: "Smithsonian National Air and Space Museum",
//     description: "Home to the largest collection of historic aircraft and spacecraft in the world.",
//     image: ["https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=800&q=80"],
//     price: 0,
//     location: "Washington, D.C.",
//     country: "USA",
//     category: "Aviation & Aerospace Museums",
//     geometry: {
//       type: "Point",
//       coordinates: [-77.0199, 38.8882]
//     },
//     opening: "10:00",
//     closing: "17:30"
//   },
//   {
//     title: "British Museum",
//     description: "A museum dedicated to human history, art, and culture, with over eight million works.",
//     image: ["https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=800&q=80"],
//     price: 0,
//     location: "London",
//     country: "UK",
//     category: "History Museums",
//     geometry: {
//       type: "Point",
//       coordinates: [-0.1269, 51.5194]
//     },
//     opening: "10:00",
//     closing: "17:00"
//   },
//   {
//     title: "Deutsches Museum",
//     description: "The world's largest museum of science and technology.",
//     image: ["https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=800&q=80"],
//     price: 14,
//     location: "Munich",
//     country: "Germany",
//     category: "Science Museums",
//     geometry: {
//       type: "Point",
//       coordinates: [11.5843, 48.1303]
//     },
//     opening: "09:00",
//     closing: "17:00"
//   },
//   {
//     title: "The Metropolitan Museum of Art",
//     description: "One of the world's largest and finest art museums.",
//     image: ["https://images.unsplash.com/photo-1465101178521-c1a9136a3b43?auto=format&fit=crop&w=800&q=80"],
//     price: 25,
//     location: "New York",
//     country: "USA",
//     category: "Art Museums",
//     geometry: {
//       type: "Point",
//       coordinates: [-73.9632, 40.7794]
//     },
//     opening: "10:00",
//     closing: "17:00"
//   },
//   {
//     title: "Imperial War Museum",
//     description: "Museum covering conflicts involving Britain and the Commonwealth since World War I.",
//     image: ["https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=800&q=80"],
//     price: 0,
//     location: "London",
//     country: "UK",
//     category: "War & Military Museums",
//     geometry: {
//       type: "Point",
//       coordinates: [-0.1081, 51.4957]
//     },
//     opening: "10:00",
//     closing: "18:00"
//   },
//   {
//     title: "Fashion Museum",
//     description: "A museum showcasing a world-class collection of contemporary and historic dress.",
//     image: ["https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80"],
//     price: 12,
//     location: "Bath",
//     country: "UK",
//     category: "Fashion & Textile Museums",
//     geometry: {
//       type: "Point",
//       coordinates: [-2.3599, 51.3811]
//     },
//     opening: "10:30",
//     closing: "17:00"
//   },
//   {
//     title: "Tesla Science Center",
//     description: "Dedicated to the life and inventions of Nikola Tesla.",
//     image: ["https://images.unsplash.com/photo-1465101178521-c1a9136a3b43?auto=format&fit=crop&w=800&q=80"],
//     price: 10,
//     location: "Shoreham",
//     country: "USA",
//     category: "Technology & Innovation Museums",
//     geometry: {
//       type: "Point",
//       coordinates: [-72.9087, 40.9497]
//     },
//     opening: "09:00",
//     closing: "17:00"
//   },
//   {
//     title: "Anne Frank House",
//     description: "Biographical museum dedicated to Anne Frank, located in her wartime hiding place.",
//     image: ["https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"],
//     price: 14,
//     location: "Amsterdam",
//     country: "Netherlands",
//     category: "Biographical Museums",
//     geometry: {
//       type: "Point",
//       coordinates: [4.8839, 52.3752]
//     },
//     opening: "09:00",
//     closing: "19:00"
//   },
//   {
//     title: "National Museum of China",
//     description: "Showcasing Chinese history and art from ancient times to the modern era.",
//     image: ["https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=800&q=80"],
//     price: 0,
//     location: "Beijing",
//     country: "China",
//     category: "History Museums",
//     geometry: {
//       type: "Point",
//       coordinates: [116.4039, 39.9042]
//     },
//     opening: "09:00",
//     closing: "17:00"
//   },
//   {
//     title: "Smithsonian National Museum of Natural History",
//     description: "Explore the natural world through exhibits on animals, plants, fossils, and minerals.",
//     image: ["https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=800&q=80"],
//     price: 0,
//     location: "Washington, D.C.",
//     country: "USA",
//     category: "Science Museums",
//     geometry: {
//       type: "Point",
//       coordinates: [-77.0261, 38.8913]
//     },
//     opening: "10:00",
//     closing: "17:30"
//   },
//   {
//     title: "Musée de l’Armée",
//     description: "Military museum with extensive collections of weapons, armor, and military art.",
//     image: ["https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=800&q=80"],
//     price: 15,
//     location: "Paris",
//     country: "France",
//     category: "War & Military Museums",
//     geometry: {
//       type: "Point",
//       coordinates: [2.3126, 48.8566]
//     },
//     opening: "10:00",
//     closing: "18:00"
//   },
//   {
//     title: "Science Museum",
//     description: "Interactive exhibits exploring science, technology, and industry.",
//     image: ["https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=800&q=80"],
//     price: 0,
//     location: "London",
//     country: "UK",
//     category: "Science Museums",
//     geometry: {
//       type: "Point",
//       coordinates: [-0.1749, 51.4978]
//     },
//     opening: "10:00",
//     closing: "18:00"
//   },
//   {
//     title: "Fashion and Textile Museum",
//     description: "Dedicated to contemporary fashion, textiles, and jewelry.",
//     image: ["https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80"],
//     price: 9,
//     location: "London",
//     country: "UK",
//     category: "Fashion & Textile Museums",
//     geometry: {
//       type: "Point",
//       coordinates: [-0.0807, 51.5012]
//     },
//     opening: "11:00",
//     closing: "18:00"
//   },
//   {
//     title: "Canadian War Museum",
//     description: "Canada’s national museum of military history.",
//     image: ["https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=800&q=80"],
//     price: 17,
//     location: "Ottawa",
//     country: "Canada",
//     category: "War & Military Museums",
//     geometry: {
//       type: "Point",
//       coordinates: [-75.7167, 45.4171]
//     },
//     opening: "09:30",
//     closing: "17:00"
//   }
// ]
// module.exports = {data:sampleListings};


const sampleListings = [
  {
    title: "National Art Museum",
    description: "A prestigious museum housing a vast collection of classical and contemporary art.",
    image: {
      filename: ["artmuseum1"],
      url: ["https://plus.unsplash.com/premium_photo-1706548911887-791ddf52ac48?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bXVzZXVtJTIwaW1hZ2VzfGVufDB8fDB8fHww"] // National Gallery of Modern Art, New Delhi
    },
    price: 500,
    location: "New Delhi",
    country: "India",
    category: "Art Museums",
    geometry: {
      type: "Point",
      coordinates: [77.216721, 28.644800]
    },
    opening: "10:00",
    closing: "17:00"
  },
  {
    title: "Historical Archives Museum",
    description: "Explore ancient artifacts and documents tracing centuries of history.",
    image: {
      filename: ["historymuseum1"],
      url: ["https://images.unsplash.com/photo-1543200651-91fc6a469f99?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bXVzZXVtJTIwaW1hZ2VzfGVufDB8fDB8fHww"] // Capitoline Museums, Rome
    },
    price: 300,
    location: "Rome",
    country: "Italy",
    category: "History Museums",
    geometry: {
      type: "Point",
      coordinates: [12.496365, 41.902782]
    },
    opening: "09:00",
    closing: "18:00"
  },
  {
    title: "Science Discovery Center",
    description: "Interactive exhibits showcasing physics, biology, and earth sciences.",
    image: {
      filename: ["sciencemuseum1"],
      url: ["https://plus.unsplash.com/premium_photo-1706548911842-7162d4bd2c98?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bXVzZXVtJTIwaW1hZ2VzfGVufDB8fDB8fHww"] // Museum für Naturkunde, Berlin
    },
    price: 250,
    location: "Berlin",
    country: "Germany",
    category: "Science Museums",
    geometry: {
      type: "Point",
      coordinates: [13.4050, 52.5200]
    },
    opening: "09:30",
    closing: "17:30"
  },
  {
    title: "Innovation and Technology Hall",
    description: "Modern space dedicated to AI, robotics, and emerging tech.",
    image: {
      filename: ["techmuseum1"],
      url: ["https://images.unsplash.com/photo-1573621942226-d8399bf786ab?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG11c2V1bSUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D"] // Exploratorium, San Francisco
    },
    price: 400,
    location: "San Francisco",
    country: "United States",
    category: "Technology & Innovation Museums",
    geometry: {
      type: "Point",
      coordinates: [-122.4194, 37.7749]
    },
    opening: "10:00",
    closing: "18:00"
  },
  {
    title: "Mahatma Gandhi Museum",
    description: "Biographical museum dedicated to the life and legacy of Gandhi.",
    image: {
      filename: ["biomuseum1"],
      url: ["https://plus.unsplash.com/premium_photo-1706548911781-dd3ad17a8fa6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fG11c2V1bSUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D"] // Sabarmati Ashram, Ahmedabad
    },
    price: 100,
    location: "Ahmedabad",
    country: "India",
    category: "Biographical Museums",
    geometry: {
      type: "Point",
      coordinates: [72.5714, 23.0225]
    },
    opening: "08:30",
    closing: "16:30"
  },
  {
    title: "World War II Memorial Museum",
    description: "Memorial museum featuring artifacts and stories from WWII.",
    image: {
      filename: ["warmuseum1"],
      url: ["https://images.unsplash.com/photo-1616902153338-1bac43593fa2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fG11c2V1bSUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D"] // Imperial War Museum, London
    },
    price: 350,
    location: "London",
    country: "United Kingdom",
    category: "War & Military Museums",
    geometry: {
      type: "Point",
      coordinates: [-0.1276, 51.5072]
    },
    opening: "10:00",
    closing: "17:00"
  },
  {
    title: "Textile Heritage Museum",
    description: "A beautiful journey through global textile and fashion evolution.",
    image: {
      filename: ["textilemuseum1"],
      url: ["https://plus.unsplash.com/premium_photo-1705480894661-edf5297e9403?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fG11c2V1bSUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D"] // Musée des Arts Décoratifs, Paris
    },
    price: 280,
    location: "Paris",
    country: "France",
    category: "Fashion & Textile Museums",
    geometry: {
      type: "Point",
      coordinates: [2.3522, 48.8566]
    },
    opening: "09:00",
    closing: "18:00"
  },
  {
    title: "Flight Heritage Center",
    description: "Experience the history of aviation and space exploration.",
    image: {
      filename: ["aeromuseum1"],
      url: ["https://images.unsplash.com/photo-1718977623287-dd2578e5403e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fG11c2V1bSUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D"] // Museum of Flight, Seattle
    },
    price: 420,
    location: "Seattle",
    country: "United States",
    category: "Aviation & Aerospace Museums",
    geometry: {
      type: "Point",
      coordinates: [-122.3321, 47.6062]
    },
    opening: "09:00",
    closing: "17:00"
  },
  {
    title: "Contemporary Art Gallery",
    description: "Modern masterpieces and experimental installations.",
    image: {
      filename: ["artmuseum2"],
      url: ["https://images.unsplash.com/photo-1696200278228-a1aaceaa0a3b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fG11c2V1bSUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D"] // Mori Art Museum, Tokyo
    },
    price: 320,
    location: "Tokyo",
    country: "Japan",
    category: "Art Museums",
    geometry: {
      type: "Point",
      coordinates: [139.6917, 35.6895]
    },
    opening: "11:00",
    closing: "20:00"
  },
  {
    title: "Ancient Civilizations Museum",
    description: "Step into the past and witness treasures from ancient empires.",
    image: {
      filename: ["historymuseum2"],
      url: ["https://images.unsplash.com/photo-1619871473205-47e3829dd2d2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bXVzZXVtJTIwaW1hZ2VzfGVufDB8fDB8fHww"] // Egyptian Museum, Cairo
    },
    price: 275,
    location: "Cairo",
    country: "Egypt",
    category: "History Museums",
    geometry: {
      type: "Point",
      coordinates: [31.2357, 30.0444]
    },
    opening: "08:00",
    closing: "17:00"
  }
];

module.exports = { data: sampleListings };
