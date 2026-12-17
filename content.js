/* =====================================================================

   AST CARNIVAL WEBSITE: ALL THE WORDS LIVE IN THIS FILE
   This is the only file you need to edit.

   3 RULES
   1. Change only the words between the "quote marks".
   2. Keep every quote mark, comma and bracket where it is.
   3. Don't know something yet? Leave it empty, like this: ""
      The website then shows a "Coming soon" card by itself.

   If you need quote marks inside a sentence, use 'single' ones.
   After you save, wait 1 to 2 minutes, then refresh the website.

   ===================================================================== */

const CARNIVAL = {


  /* ===================================================================
     THE EVENT
     =================================================================== */
  event: {
    name: "AST Carnival",
    title: "The Golden Premiere",
    date: "Saturday, February 20, 2027",
    directedBy: "Student Government",
    school: "American School in Taichung",
    audience: "Grades 1–12 + teachers",

    // THE CREDIT: shown as "website by ..." at the bottom of every page.
    // To take it off, leave it empty: ""
    websiteBy: "Morris Shi",

    // THE COUNTDOWN (Taiwan time): "year-month-day hour:minute"
    // It counts to midnight for now. Once you know the opening time,
    // change 00:00. For a 10:30 a.m. opening: "2027-02-20 10:30"
    countdownTo: "2027-02-20 00:00",
    countdownLabel: "The premiere opens in",
    countdownOnTheDay: "It's premiere day!",
    countdownAfterwards: "That's a wrap. Thank you for coming!"
  },


  /* ===================================================================
     HOME PAGE (the sections under the big sign)
     =================================================================== */
  home: {
    spiritWeekText: "Dress up every day from Monday to Friday. The premiere follows on Saturday.",
    nextTitle: "Coming attractions",
    nextText: "The rest of the line-up. New details go up as soon as they're confirmed.",
    booths: "Meet the vendors.",
    raffle: "Prizes and how to enter.",
    speakers: "Who you'll hear from.",
    schedule: "What happens when.",
    info: "Venue, what to bring, rules."
  },


  /* ===================================================================
     INFO PAGE
     Write in "text", or make a list in "points", or use both.
     A list looks like this: points: ["Water bottle", "Sunscreen", "Cash"]
     =================================================================== */
  info: {
    title: "Info",
    intro: "Where to go, what to bring and the house rules.",
    cards: [
      { title: "Venue details", text: "", points: [] },
      { title: "What to bring", text: "", points: [] },
      { title: "Rules",         text: "", points: [] }
    ]
  },


  /* ===================================================================
     SPIRIT WEEK PAGE
     "date" is year-month-day. The website works out MON, TUE, WED...
     To change a photo, upload it to the "images" folder and type its name.
     =================================================================== */
  spiritWeek: {
    title: "Spirit Week",
    dates: "February 15–19, 2027",
    intro: "Five days, five dress-up themes, from Grade 1 to the staff room.",

    days: [
      {
        date: "2027-02-15",
        theme: "PINK DAY",
        color: "#FF6FA8",
        tagline: "Valentine's week. Love is in the air, and it's pink.",
        whatToWear: "Pink, red, hearts. Head to toe, or one statement piece. Full rom-com energy.",
        theVibe: "It's Valentine's week. Fill every hallway with pink and red, from Grade 1 to the staff room.",
        tagsTitle: "Movie inspo",
        tags: ["Barbie", "Legally Blonde", "Mean Girls"],
        photo: "images/pink-day.webp",
        photoDescription: "A hand holding pink cotton candy up to a pink sunset sky"
      },
      {
        date: "2027-02-16",
        theme: "RED CARPET DAY",
        color: "#E8403F",
        tagline: "Walk the red carpet like it's your premiere.",
        whatToWear: "Suits, dresses, blazers, shiny shoes, sunglasses. Dress like the star of the film.",
        theVibe: "Every hallway is the red carpet today. Walk in like the cameras are on you.",
        tagsTitle: "Movie inspo",
        tags: ["The Oscars", "La La Land", "The Greatest Showman"],
        photo: "images/red-carpet-day.webp",
        photoDescription: "Someone walking up a wide staircase covered in red carpet"
      },
      {
        date: "2027-02-17",
        theme: "INCOGNITO DAY",
        color: "#9B8CFF",
        tagline: "Undercover. Unrecognizable. Unbothered.",
        whatToWear: "Disguise yourself: sunglasses, hats, fake mustaches, trench coats. Faces stay visible in class.",
        theVibe: "Nobody should know it's you. The more creative the disguise, the better.",
        tagsTitle: "Movie inspo",
        tags: ["Mission: Impossible", "Spy Kids", "Men in Black"],
        photo: "images/incognito-day.webp",
        photoDescription: "A bedsheet ghost wearing a bowler hat and dark sunglasses"
      },
      {
        date: "2027-02-18",
        theme: "DOPPELGÄNGER DAY",
        color: "#3CC8E8",
        tagline: "Make everyone look twice.",
        whatToWear: "Dress up as your idol, hero or favorite celebrity: a movie star, a singer, an athlete, a superhero. The closer the copy, the better.",
        theVibe: "Become someone famous for a day. Walk, talk and pose exactly like them.",
        tagsTitle: "Who to copy",
        tags: ["Superheroes", "Pop Stars", "Movie Icons"],
        photo: "images/doppelganger-day.webp",
        photoDescription: "A performer in a bowler hat and painted mustache, dressed as a silent-film star"
      },
      {
        date: "2027-02-19",
        theme: "PJ DAY",
        color: "#F5B83D",
        tagline: "The final screening. Cozy mode on.",
        whatToWear: "Pajamas, onesies, slippers, fuzzy socks. Movie-marathon ready, school-appropriate.",
        theVibe: "The last show of the week. Come in like you just rolled out of a movie marathon.",
        tagsTitle: "Movie inspo",
        tags: ["Home Alone", "Toy Story", "Kung Fu Panda"],
        photo: "images/pj-day.webp",
        photoDescription: "A glass bowl of popcorn and two TV remotes on a sofa"
      }
    ]
  },


  /* ===================================================================
     SCHEDULE PAGE
     One line for each thing that happens on the day. A finished line:
     { time: "10:30", what: "Gates open", where: "Main field", details: "" },
     =================================================================== */
  schedule: {
    title: "Schedule",
    intro: "The running order for carnival day.",
    items: [
      { time: "", what: "", where: "", details: "" },
      { time: "", what: "", where: "", details: "" },
      { time: "", what: "", where: "", details: "" }
    ]
  },


  /* ===================================================================
     RAFFLE PAGE
     Prizes: one line each. A finished line:
     { prize: "Cinema gift card", details: "Two winners" },
     How to enter: one step per line. A finished line:
     "Buy a ticket from any StuGo member",
     =================================================================== */
  raffle: {
    title: "Raffle",
    intro: "Run by Student Government (StuGo).",
    prizes: [
      { prize: "", details: "" },
      { prize: "", details: "" },
      { prize: "", details: "" }
    ],
    howToEnter: [
      "",
      "",
      ""
    ]
  },


  /* ===================================================================
     BOOTHS PAGE

     TO ADD A BOOTH: fill in the first empty card below. For example:

      {
        name: "Reel Popcorn Co.",
        sells: "Popcorn",
        about: "Fresh caramel and cheese popcorn, popped while you wait.",
        photo: ""
      },

     Cards with an empty name stay "Coming soon".
     Need more cards? Copy one whole card, from { to }, and paste it below.
     "photo" is optional. Upload it to the "images" folder first, then
     type its name, like "images/popcorn.jpg"
     =================================================================== */
  booths: {
    title: "Booths",
    intro: "The vendors joining the carnival. New names go up as they're confirmed.",
    list: [
      {
        name: "",
        sells: "",
        about: "",
        photo: ""
      },
      {
        name: "",
        sells: "",
        about: "",
        photo: ""
      },
      {
        name: "",
        sells: "",
        about: "",
        photo: ""
      },
      {
        name: "",
        sells: "",
        about: "",
        photo: ""
      },
      {
        name: "",
        sells: "",
        about: "",
        photo: ""
      },
      {
        name: "",
        sells: "",
        about: "",
        photo: ""
      },
      {
        name: "",
        sells: "",
        about: "",
        photo: ""
      },
      {
        name: "",
        sells: "",
        about: "",
        photo: ""
      }
    ]
  },


  /* ===================================================================
     SPEAKERS PAGE
     Each speaker gets a star. Stars with an empty name stay "Coming soon".
     =================================================================== */
  speakers: {
    title: "Speakers",
    intro: "Every speaker gets a star. Names go up once they're confirmed.",
    list: [
      {
        name: "",
        role: "",
        about: ""
      },
      {
        name: "",
        role: "",
        about: ""
      },
      {
        name: "",
        role: "",
        about: ""
      }
    ]
  },


  /* ===================================================================
     CONTACTS PAGE
     =================================================================== */
  contacts: {
    title: "Questions? Contact us",
    intro: "Call, visit or message the school.",
    school: "American School in Taichung",
    address: "21-1, Chu Yuan Lane, Beitun, Taichung, 406051",
    tel: "04-2239-7532",
    fax: "04-2239-4956",
    officeHours: "7:30 a.m. to 4:00 p.m., Monday–Friday",
    website: "https://www.astaichung.com/",
    contactPage: "https://www.astaichung.com/contact",
    instagram: "https://www.instagram.com/astaichung",
    facebook: "https://www.facebook.com/ASTEagles1989",
    youtube: "https://www.youtube.com/@astlivestream9968/featured",

    // Student Government's own contact. Fill in any of these when you have them.
    // "instagram" is the full link, like "https://www.instagram.com/..."
    studentGovernment: {
      name: "",
      email: "",
      instagram: ""
    }
  },


  /* ===================================================================
     "COMING SOON" CARDS
     The words people see while something above is still empty.
     =================================================================== */
  comingSoon: {
    label: "Coming soon",
    info: "We'll post this here as soon as it's confirmed.",
    schedule: "The running order goes up here once it's final.",
    prizes: "Prizes will be announced here.",
    howToEnter: "Entry details will be announced here.",
    studentGovernment: "Until then, the school office can help."
  }

};
