/* =====================================================================
   CONTENT FILE — this is the only file you need to edit to update the site.
   See README.md for step-by-step instructions.
   ===================================================================== */

window.SITE = {
  name: "Jef Taylor",
  // The site's web address, used for search engines and link previews
  url: "https://onefjef.com",
  tagline: "Award-winning editor & storyteller helping creators, brands, and podcasts find their voice.",

  // Last link in the menu, goes to the Contact page (contact/index.html). Delete this line to remove it.
  contact: { label: "Contact", url: "contact/" },

  // Credits strip above the homepage videos. Separate items with · and delete this line to remove it.
  highlights: "2025 Webby · Sundance · The Lincoln Project · Pepsi · NYT · Vogue",

  // Footer links. Icons available: instagram, youtube, linkedin, email, imdb, vimeo, website, podcast, spotify
  social: [
    { icon: "instagram", label: "Instagram", url: "https://www.instagram.com/onefjef" },
    { icon: "youtube",   label: "YouTube",   url: "https://www.youtube.com/@onefjef" },
    { icon: "linkedin",  label: "LinkedIn",  url: "https://www.linkedin.com/in/onefjef/" },
    { icon: "email",     label: "Email",     url: "contact/" },
    { icon: "imdb",      label: "IMDb",      url: "https://www.imdb.com/name/nm2857724/" },
    { icon: "vimeo",     label: "Vimeo",     url: "https://vimeo.com/onefjef" },
    { icon: "podcast",   label: "Podcast",   url: "https://onefjefpod.com" },
    { icon: "spotify",   label: "Spotify",   url: "https://open.spotify.com/show/2kJRynBFcxJTOkOhAzzgZD" }
  ],

  /* ---------------------------------------------------------------
     SECTIONS — the menu and the grid on each page.
     - "projects" is a list of project ids (from PROJECTS below), in display order.
     - layout: "grid" (3 across) or "spotlight" (first one big, then 2 across).
     - intro: optional text above the grid (HTML allowed: <a href="...">, <i>, <b>).
     - The "home" section is the homepage and is not shown in the menu.
     --------------------------------------------------------------- */
  sections: [
    { id: "home", title: "Home", layout: "grid", projects: [
      "hollister-jean-lab", "drink-some-future", "regeneron",
      "36-hours-in-cartagena", "after-you-left", "tiktok-takeover",
      "fashions-night-out", "adults", "so-much-blood"
    ]},
    { id: "commercial", title: "Commercial", layout: "grid", projects: [
      "the-denim-edit", "ny-made-chloe-sevigny", "aire-serv",
      "drink-some-future", "36-hours-in-cartagena", "emma-chamberlain-jeans",
      "michael-aram-jewelry", "fashions-night-out", "jim-and-jeannie-gaffigan",
      "schnitzel-laffa", "cocktail-kingdom"
    ]},
    { id: "social-media", title: "Social Media", layout: "grid", projects: [
      "tiktok-takeover", "chicken-salad-5-ways", "dj-trump",
      "desantis-method", "wiffle-ball", "all-the-fits",
      "hollister-jean-lab", "last-year-in-the-gop", "regeneron",
      "rally-of-darkness", "giant-pancake", "carpe-now"
    ]},
    { id: "narrative", title: "Narrative", layout: "spotlight", projects: [
      "after-you-left", "adults", "suite",
      "i-heart-staten-island", "tainted-blood", "coverage"
    ]},
    { id: "experimental", title: "Experimental / Musical", layout: "spotlight", projects: [
      "snow-lapse", "nickcasey-all-that-you-are", "2011-in-order",
      "voices", "gnu-laceration", "narm", "silencio", "trump-remixed",
      "cape-hatteras", "radiohead-supercollider", "styrofoam-head-theatre",
      "the-improbable-world", "tilt-shift-time-lapse", "lost-found",
      "it-makes-you", "time-lapse-experiment", "channel-surfing", "the-skinny"
    ]},
    { id: "podcasting", title: "Podcasting", layout: "grid", projects: [
      "scott-galloway", "hitchhiking-across-the-usa", "make-them-riot",
      "this-is-it", "so-much-blood", "biking-alaska-to-patagonia"
    ]}
  ]
};

/* =====================================================================
   PROJECTS
   Each project:
     id:          short unique name, lowercase-with-dashes (used in SECTIONS above)
     title:       shown on the thumbnail
     client:      small line under the title (optional)
     description: shown under the video when it opens (optional)
     video:       a Vimeo or YouTube link — just paste the normal URL
     thumb:       image file in media/thumbs/ (16:9 looks best)
     preview:     OPTIONAL short silent looping .mp4 in media/previews/
                  (plays on the thumbnail instead of the still image)
   ===================================================================== */

window.PROJECTS = [
  // ---- Commercial / branded ----
  { id: "hollister-jean-lab", title: "Hollister Jean Lab", client: "Hollister",
    description: "The Hollister Jean Lab, featuring Charli & Dixie D'Amelio and Bill Nye",
    video: "https://vimeo.com/926672578",
    thumb: "hollister-jean-lab.jpg", preview: "hollister-jean-lab.mp4" },

  { id: "drink-some-future", title: "Drink Some Future", client: "Pepsi",
    description: "Pepsi – Drink Some Future",
    video: "https://vimeo.com/274006327/619123cc35",
    thumb: "drink-some-future.jpg", preview: "drink-some-future.mp4" },

  { id: "36-hours-in-cartagena", title: "36 Hours in Cartagena", client: "The New York Times",
    video: "https://vimeo.com/714117645",
    thumb: "36-hours-in-cartagena.jpg", preview: "36-hours-in-cartagena.mp4" },

  { id: "fashions-night-out", title: "Fashion's Night Out", client: "Vogue",
    video: "https://vimeo.com/926671105",
    thumb: "fashions-night-out.jpg" },

  { id: "the-denim-edit", title: "The Denim Edit", client: "Steve Madden",
    description: "The Denim Edit",
    video: "https://vimeo.com/1217719990",
    thumb: "the-denim-edit.jpg" },

  { id: "ny-made-chloe-sevigny", title: "NY Made – Chloë Sevigny", client: "New York Knicks",
    video: "https://vimeo.com/1136252375",
    thumb: "ny-made-chloe-sevigny.jpg" },

  { id: "aire-serv", title: "Aire Serv", client: "The Bindery",
    video: "https://vimeo.com/928859507",
    thumb: "aire-serv.jpg" },

  { id: "emma-chamberlain-jeans", title: "Emma Chamberlain x Jeans For The Collective Good", client: "Hollister",
    video: "https://vimeo.com/443870422/d02080ecaf",
    thumb: "emma-chamberlain-jeans.jpg" },

  { id: "michael-aram-jewelry", title: "Michael Aram Jewelry", client: "Mustache Agency",
    video: "https://vimeo.com/1134709370",
    thumb: "michael-aram-jewelry.jpg" },

  { id: "jim-and-jeannie-gaffigan", title: "Jim and Jeannie Gaffigan", client: "NBC",
    video: "https://vimeo.com/281319872/ca5c14ccb6",
    thumb: "jim-and-jeannie-gaffigan.jpg" },

  { id: "schnitzel-laffa", title: "Schnitzel Laffa Sandwich Recipe", client: "Tasted",
    video: "https://vimeo.com/928859364",
    thumb: "schnitzel-laffa.jpg" },

  { id: "cocktail-kingdom", title: "Cocktail Kingdom Ice Ball Maker", client: "Wired – Gadget Lab",
    video: "https://vimeo.com/928859351",
    thumb: "cocktail-kingdom.jpg" },

  // ---- Social media ----
  { id: "tiktok-takeover", title: "TikTok Takeover", client: "Hollister",
    description: "Hollister's 2019 Holiday TikTok Ad",
    video: "https://vimeo.com/443830666/2502e617a8",
    thumb: "tiktok-takeover.jpg", preview: "tiktok-takeover.mp4" },

  { id: "regeneron", title: "Regeneron", client: "The Lincoln Project",
    description: "An infomercial parody of Trump touting Regeneron after his recovery from Covid-19 in 2020.",
    video: "https://vimeo.com/926914204",
    thumb: "regeneron.jpg", preview: "regeneron.mp4" },

  { id: "chicken-salad-5-ways", title: "Chicken Salad 5 Ways", client: "The Food Network",
    video: "https://vimeo.com/190019111/e69b59bdc5",
    thumb: "chicken-salad-5-ways.jpg" },

  { id: "dj-trump", title: "DJ Trump", client: "The Lincoln Project",
    video: "https://vimeo.com/915613818",
    thumb: "dj-trump.jpg", preview: "dj-trump.mp4" },

  { id: "desantis-method", title: "The DeSantis Method", client: "The Lincoln Project",
    video: "https://vimeo.com/915614094",
    thumb: "desantis-method.jpg" },

  { id: "wiffle-ball", title: "Wiffle Ball: Meet the Family Behind America’s Childhood Game", client: "Mashable",
    video: "https://vimeo.com/1132821438",
    thumb: "wiffle-ball.jpg" },

  { id: "all-the-fits", title: "All the Fits That Fit Your Vibe", client: "Hollister",
    description: "Hollister Spring 2020 Jeans Campaign",
    video: "https://vimeo.com/927649413",
    thumb: "all-the-fits.jpg", preview: "all-the-fits.mp4" },

  { id: "last-year-in-the-gop", title: "Last Year in the Republican Party", client: "The Lincoln Project",
    video: "https://vimeo.com/1124048527",
    thumb: "last-year-in-the-gop.jpg" },

  { id: "rally-of-darkness", title: "Rally of Darkness", client: "The Lincoln Project",
    video: "https://vimeo.com/915613991",
    thumb: "rally-of-darkness.jpg" },

  { id: "giant-pancake", title: "Giant Pancake", client: "The Food Network",
    description: "The Food Network – Giant Pancake",
    video: "https://vimeo.com/190019463/e6e839cd75",
    thumb: "giant-pancake.jpg" },

  { id: "carpe-now", title: "Carpe Now", client: "Hollister",
    video: "https://vimeo.com/443870304/7086e9aabe",
    thumb: "carpe-now.jpg" },

  // ---- Narrative ----
  { id: "after-you-left", title: "After You Left",
    description: "After You Left - Official Selection, Sundance Film Festival 2011",
    video: "https://vimeo.com/54743834",
    thumb: "after-you-left.jpg" },

  { id: "adults", title: "ADULTS",
    description: "An original series about two forty year-old friends - Jeff and Garrett - struggling with adulthood from opposite sides of the fence.",
    video: "https://vimeo.com/218100547",
    thumb: "adults.jpg", preview: "adults.mp4" },

  { id: "suite", title: "SUITE",
    description: "An abstraction on romantic love.",
    video: "https://vimeo.com/4055326",
    thumb: "suite.jpg" },

  { id: "i-heart-staten-island", title: "I Heart Staten Island",
    video: "https://vimeo.com/53990239",
    thumb: "i-heart-staten-island.jpg" },

  { id: "tainted-blood", title: "Tainted Blood",
    description: "The Untold Story of the 1984 Olympic Blood Doping Scandal",
    video: "https://vimeo.com/263678960",
    thumb: "tainted-blood.jpg" },

  { id: "coverage", title: "COVERAGE",
    video: "https://vimeo.com/28698084",
    thumb: "coverage.jpg", preview: "coverage.mp4" },

  // ---- Experimental / Musical ----
  { id: "snow-lapse", title: "01.11.11 (snow-lapse)",
    video: "https://vimeo.com/37492399",
    thumb: "snow-lapse.jpg", preview: "snow-lapse.mp4" },

  { id: "nickcasey-all-that-you-are", title: "NICKCASEY – All That You Are",
    video: "https://vimeo.com/54734363",
    thumb: "nickcasey-all-that-you-are.jpg" },

  { id: "2011-in-order", title: "2011 (in order)",
    description: "Every one of the 4,454 photographs my camera took in 2011, in order.",
    video: "https://vimeo.com/36885056",
    thumb: "2011-in-order.jpg" },

  { id: "voices", title: "Voices",
    description: "A self-portrait told by others, using old super 8 footage shot by my father.",
    video: "https://vimeo.com/3050576",
    thumb: "voices.jpg" },

  { id: "gnu-laceration", title: "Gnu Laceration",
    description: "A strange experimental project I made with some friends years ago. I'm not sure what it means, or what we hoped it would mean, but I like it.",
    video: "https://vimeo.com/79175735",
    thumb: "gnu-laceration.jpg" },

  { id: "narm", title: "NARM",
    video: "https://vimeo.com/926906804",
    thumb: "narm.jpg", preview: "narm.mp4" },

  { id: "silencio", title: "Silencio",
    video: "https://vimeo.com/22503092",
    thumb: "silencio.jpg", preview: "silencio.mp4" },

  { id: "trump-remixed", title: "Trump, Remixed [\"Kim Jong Un\"]",
    video: "https://vimeo.com/285708382",
    thumb: "trump-remixed.jpg" },

  { id: "cape-hatteras", title: "August 26th, 2013 - Cape Hatteras, North Carolina",
    video: "https://vimeo.com/74026765",
    thumb: "cape-hatteras.jpg" },

  { id: "radiohead-supercollider", title: "Radiohead : Supercollider",
    description: "Created by synching and editing together multiple audience-captured videos of the concert that I found on the internet.",
    video: "https://vimeo.com/32432752",
    thumb: "radiohead-supercollider.jpg" },

  { id: "styrofoam-head-theatre", title: "Styrofoam Head Theatre",
    video: "https://vimeo.com/4682298",
    thumb: "styrofoam-head-theatre.jpg" },

  { id: "the-improbable-world", title: "The Improbable World",
    description: "I shot this on a Bolex, scratched and colored and dyed the film by hand, and edited it together on a Steenbeck.",
    video: "https://vimeo.com/11288125",
    thumb: "the-improbable-world.jpg" },

  { id: "tilt-shift-time-lapse", title: "Tilt Shift Time-Lapse",
    video: "https://vimeo.com/927649367",
    thumb: "tilt-shift-time-lapse.jpg", preview: "tilt-shift-time-lapse.mp4" },

  { id: "lost-found", title: "분실 - 발견하는 (Lost - Found)",
    video: "https://vimeo.com/4052305",
    thumb: "lost-found.jpg" },

  { id: "it-makes-you", title: "\"it makes you...\"",
    description: "Blowing up a watermelon with a quarter-stick of dynamite turned into one of my earliest editing experiments.",
    video: "https://vimeo.com/3051131",
    thumb: "it-makes-you.jpg" },

  { id: "time-lapse-experiment", title: "Time-Lapse Experiment",
    description: "A time-lapse experiment that I shot with a Canon 7D on my patio in Park Slope, Brooklyn.",
    video: "https://vimeo.com/15640792",
    thumb: "time-lapse-experiment.jpg" },

  { id: "channel-surfing", title: "Channel Surfing",
    description: "A montage of late night cable TV weirdness from 2002.",
    video: "https://vimeo.com/4504363",
    thumb: "channel-surfing.jpg" },

  { id: "the-skinny", title: "The Skinny",
    description: "An experimental found-footage documentary about body image I edited.",
    video: "https://vimeo.com/22147472",
    thumb: "the-skinny.jpg" },

  // ---- Podcasting ----
  { id: "scott-galloway", title: "Scott Galloway on The Podcast Presidency", client: "The Lincoln Project Podcast",
    video: "https://youtu.be/P-1t15GTBis",
    thumb: "scott-galloway.jpg" },

  { id: "hitchhiking-across-the-usa", title: "Hitchhiking Across the USA with Jonathan Wiest", client: "onefjef | Ep. 58",
    video: "https://www.youtube.com/watch?v=ozZLETh0JGg",
    thumb: "hitchhiking-across-the-usa.jpg" },

  { id: "make-them-riot", title: "“Make Them Riot” — The Damning New Details of Trump’s Attempt to Overturn the 2020 Election", client: "The Lincoln Project Podcast",
    video: "https://youtu.be/z9SuLnnfwXM",
    thumb: "make-them-riot.jpg" },

  { id: "this-is-it", title: "This Is It", client: "onefjef | Ep. 1",
    description: "A sample of things to come, an excuse to talk to people, and a place to put my detritus. Still figuring out the rest.",
    video: "https://youtu.be/lSoIRJ7QHZA",
    thumb: "this-is-it.jpg" },

  { id: "so-much-blood", title: "So Much Blood: Ryan Hamilton on Dealing with Doctors in Texas Post-Abortion Ban", client: "The Lincoln Project Podcast",
    video: "https://vimeo.com/1083925845",
    thumb: "so-much-blood.jpg" },

  { id: "biking-alaska-to-patagonia", title: "He's Biking from Alaska to Patagonia — Here’s Why He Left Everything Behind", client: "onefjef | Ep. 23",
    description: "I talk to Gary Clarke who is currently in Huaraz, Peru—cold mountains, thin air, and 7,500 kilometers left before he reaches Tierra del Fuego. We talk about bad Spanish classes, hot air balloons, oil rig sunrises, why most people don’t chase the life they want, and why the best way to see the world is on the seat of a bicycle.",
    video: "https://youtu.be/CjOq5CTmvuc",
    thumb: "biking-alaska-to-patagonia.jpg" }
];
