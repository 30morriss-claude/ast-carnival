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
    // It counts to the moment the doors open, 10:00 a.m.
    // If the doors open at another time, change 10:00 here.
    countdownTo: "2027-02-20 10:00",
    countdownLabel: "The premiere opens in",
    countdownOnTheDay: "It's premiere day!",
    countdownAfterwards: "That's a wrap. Thank you for coming!"
  },


  /* ===================================================================
     EVENT DETAILS
     Shown on the Home page and at the top of the Info page.
     "note" is the small red label. Once everything is final,
     leave it empty to take it off: note: ""
     =================================================================== */
  details: {
    title: "Event details",
    note: "Details may change",
    list: [
      { label: "When",  text: "Saturday, February 20, 2027, 10:00 a.m. – 1:00 p.m." },
      { label: "Where", text: "AST campus, the gym and the parent pick-up parking lot" },
      { label: "What",  text: "Movie-themed booths from every grade, games, food trucks and the Golden Ticket Awards raffle" },
      { label: "Who",   text: "Grades 1–12, teachers and AST families" }
    ]
  },


  /* ===================================================================
     HOME PAGE (the sections under the big sign)
     =================================================================== */
  home: {
    spiritWeekText: "Dress up every day from Monday to Friday. The premiere follows on Saturday.",
    nextTitle: "Coming attractions",
    nextText: "The rest of the line-up. New details go up as soon as they're confirmed.",

    // The line of text under each poster
    booths: "Movie themes from every grade, plus clubs.",
    raffle: "The Golden Ticket Awards. NT$100 per ticket.",
    food: "The Studio Commissary. Food trucks and drinks.",
    schedule: "What happens when.",
    help: "Ways for families to join the crew.",
    info: "What to bring and the house rules."
  },


  /* ===================================================================
     INFO PAGE
     The event details come first (see EVENT DETAILS above), then these cards.
     Write in "text", or make a list in "points", or use both.
     A list looks like this: points: ["Water bottle", "Sunscreen", "Cash"]
     =================================================================== */
  info: {
    title: "Info",
    intro: "When and where to go, what to bring and the house rules.",
    cards: [
      { title: "What to bring", text: "", points: [] },
      { title: "Rules",         text: "", points: [] }
    ]
  },


  /* ===================================================================
     SPIRIT WEEK PAGE
     "date" is year-month-day. The website works out MON, TUE, WED...
     To change a photo, upload it to the "images" folder and type its name.
     "photoCredit" names the photographer at the bottom of the page. Only
     some photos need one: take it out, or change it, along with the photo.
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
        photoDescription: "Taylor Swift singing on stage in a long blue dress",
        photoCredit: {
          text: "Taylor Swift photo: Paolo Villanueva",
          link: "https://commons.wikimedia.org/wiki/File:Taylor_Swift_The_Eras_Tour_The_Folklore_Set_Era_(53109497801).jpg",
          license: "CC BY 2.0",
          licenseLink: "https://creativecommons.org/licenses/by/2.0/",
          changes: "cropped"
        }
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
     { time: "10:00", what: "Doors open", where: "Main gate", details: "" },
     "label" is the word on the sign. Once the schedule is final,
     leave it empty to take it off: label: ""
     =================================================================== */
  schedule: {
    title: "Schedule",
    label: "Draft",
    intro: "The running order for carnival day. Times may still change.",
    items: [
      { time: "9:00",  what: "Setup",                    where: "", details: "Students and staff" },
      { time: "9:30",  what: "Open House",               where: "", details: "For prospective families, until 10:30" },
      { time: "10:00", what: "Doors open",               where: "", details: "" },
      { time: "12:15", what: "Booths close",             where: "", details: "" },
      { time: "12:30", what: "The Golden Ticket Awards", where: "", details: "Raffle drawing" },
      { time: "1:00",  what: "That's a wrap",            where: "", details: "" }
    ]
  },


  /* ===================================================================
     RAFFLE PAGE
     =================================================================== */
  raffle: {
    title: "The Golden Ticket Awards",
    label: "The carnival raffle",
    intro: "Run by Student Government (StuGo).",

    // The big numbers on the golden ticket
    numbers: [
      { number: "NT$100",    label: "per ticket" },
      { number: "600",       label: "tickets" },
      { number: "NT$60,000", label: "goal" }
    ],

    moneyTitle: "Where the money goes",
    money: [
      { when: "Past",    name: "Prom",             who: "High school",         amount: "NT$20,000", picture: "disco" },
      { when: "Present", name: "Ice Cream Social", who: "Whole school",        amount: "NT$20,000", picture: "icecream" },
      { when: "Future",  name: "Eagle Mascot",     who: "Whole AST community", amount: "NT$20,000", picture: "eagle" }
    ],

    timelineTitle: "Timeline",
    timeline: [
      { dates: "Dec 14 – Jan 18", what: "Donations",            details: "" },
      { dates: "Jan 19 – Feb 20", what: "Ticket sales",         details: "Or until sold out" },
      { dates: "Feb 1",           what: "Pre-raffle drawing",   details: "" },
      { dates: "Feb 20, 12:30",   what: "Golden Ticket Awards", details: "" }
    ],

    boxesTitle: "Two prize boxes",
    boxes: [
      { name: "Classic",  who: "Middle and high school only" },
      { name: "Everyone", who: "Grades 1–12" }
    ],

    // Prizes: one line each. A finished line:
    // { prize: "Cinema gift card", details: "Two winners" },
    prizesTitle: "Prize list",
    prizesNote: "Every prize is donated.",
    prizes: [
      { prize: "", details: "" },
      { prize: "", details: "" },
      { prize: "", details: "" }
    ],

    // How to enter: one step per line. A finished line:
    // "Buy a ticket from any StuGo member",
    howToEnterTitle: "How to enter",
    howToEnter: [
      "",
      "",
      ""
    ]
  },


  /* ===================================================================
     BOOTHS PAGE

     Every booth is one movie ticket, with these lines:
       ticket   the number or letter on the stub
       by       who runs it (only for clubs)
       name     the name of the booth. Empty means "Coming soon"
       movie    the movie behind it. Leave it empty when the booth
                already has the name of its movie
       about    what people can do there
       picture  the little drawing. Pick one of these words:
                fossil, fish, hoop, lantern, cocoa, letter, film, potion,
                rings, mahjong, door, ticket, mirror, soda, plant, gift,
                props, icecream, disco, eagle, truck, tent, star
                or use your own photo, like "images/popcorn.jpg"

     TO FILL IN A BOOTH: find its ticket and type between the quotes.
     For example, Grade 3 could become:

          {
            ticket: "Grade 3",
            name: "The Popcorn Stand",
            movie: "The Greatest Showman",
            about: "Caramel and cheese popcorn, popped while you wait",
            picture: "tent"
          },

     TO ADD A BOOTH: copy one whole ticket, from { to }, and paste it below.
     =================================================================== */
  booths: {
    title: "Booths",
    intro: "Every grade runs a movie-themed booth. StuGo, the PTA and school clubs join in too.",

    // The words on the buttons and tickets
    showAll: "All",
    movieLabel: "Inspired by",

    groups: [
      {
        name: "Grades",
        booths: [
          {
            ticket: "Grade 1",
            name: "The Land Before Time",
            movie: "",
            about: "Fossil hunting",
            picture: "fossil"
          },
          {
            ticket: "Grade 2",
            name: "Finding Nemo",
            movie: "",
            about: "Fishing games",
            picture: "fish"
          },
          {
            ticket: "Grade 3",
            name: "",
            movie: "",
            about: "",
            picture: ""
          },
          {
            ticket: "Grade 4",
            name: "GOAT",
            movie: "",
            about: "Shoot hoops with animal paws or pin the tail on the goat; winners get prizes",
            picture: "hoop"
          },
          {
            ticket: "Grade 5",
            name: "",
            movie: "",
            about: "",
            picture: ""
          },
          {
            ticket: "Grade 6",
            name: "Minions",
            movie: "",
            about: "Night-market games with a Minion twist",
            picture: "lantern"
          },
          {
            ticket: "Grade 7",
            name: "The Chocolate Factory",
            movie: "Charlie and the Chocolate Factory",
            about: "Hot chocolate, a chocolate “fact”ory scavenger hunt and a raffle",
            picture: "cocoa"
          },
          {
            ticket: "Grade 8",
            name: "Eagle Grams",
            movie: "La La Land / rom-coms",
            about: "Send a message, chocolates or flowers to someone",
            picture: "letter"
          },
          {
            ticket: "Grade 9",
            name: "Guess the Movie",
            movie: "popular films",
            about: "Guess the film from a single frame",
            picture: "film"
          },
          {
            ticket: "Grade 10",
            name: "The Potion Shop",
            movie: "Harry Potter",
            about: "Mix your own drinks",
            picture: "potion"
          },
          {
            ticket: "Grade 11",
            name: "Lord of the Ring Toss",
            movie: "The Lord of the Rings",
            about: "Ring toss",
            picture: "rings"
          },
          {
            ticket: "Grade 12",
            name: "Three Dragons",
            movie: "Crazy Rich Asians",
            about: "Mahjong",
            picture: "mahjong"
          }
        ]
      },
      {
        name: "Clubs & more",
        booths: [
          {
            ticket: "A",
            by: "",
            name: "Open House",
            movie: "",
            about: "Prospective families meet AST, 9:30–10:30",
            picture: "door"
          },
          {
            ticket: "B",
            by: "StuGo",
            name: "The Golden Ticket Awards",
            movie: "the Oscars",
            about: "Raffle tickets and the big drawing",
            picture: "ticket"
          },
          {
            ticket: "C",
            by: "StuGo",
            name: "The Makeup Room",
            movie: "",
            about: "Face painting",
            picture: "mirror"
          },
          {
            ticket: "D",
            by: "PTA",
            name: "Drinks Station",
            movie: "",
            about: "",
            picture: "soda"
          },
          {
            ticket: "E",
            by: "Eco Club",
            name: "Truffala Tree Co.",
            movie: "The Lorax",
            about: "Plant and merch sale, plus an outdoor movie",
            picture: "plant"
          },
          {
            ticket: "F",
            by: "Handmade for Help",
            name: "",
            movie: "",
            about: "",
            picture: ""
          }
        ]
      }
    ]
  },


  /* ===================================================================
     FOOD PAGE
     One line per food truck. A finished line:
     { name: "Taco Truck", sells: "Tacos and nachos" },
     =================================================================== */
  food: {
    title: "The Studio Commissary",
    intro: "Four food trucks (same as last year) plus a PTA drinks station.",
    trucksTitle: "Truck lineup",
    trucks: [
      { name: "", sells: "" },
      { name: "", sells: "" },
      { name: "", sells: "" },
      { name: "", sells: "" }
    ],
    text: "Guests buy food from the trucks. Families can sponsor a truck so its food is free, or donate another food vendor."
  },


  /* ===================================================================
     HELP PAGE
     "form" is the gold button at the top. "label" is the words on it and
     "link" is where it goes. To take the button off, leave the link empty.
     Then one pass for each way to help. "picture" uses the same words as
     the booths. The contact at the bottom comes from CONTACTS PAGE below.
     =================================================================== */
  help: {
    title: "How families can help",
    intro: "Every premiere needs a crew. Here's how to join ours.",
    form: {
      label: "Parent help form",
      link: "https://docs.google.com/forms/d/e/1FAIpQLScxvH1hZga4iZ-g6XT_fpbDv15n-98IZwH0QDY49jmnWEHBOg/viewform"
    },
    pass: "Crew",
    ways: [
      { title: "Donate raffle prizes or money", details: "By Jan 18",                                     picture: "gift" },
      { title: "Sponsor a food truck",          details: "",                                              picture: "truck" },
      { title: "Help a grade's booth",          details: "Contact the homeroom or advisory teacher",      picture: "tent" },
      { title: "Help stock the drinks booth",   details: "",                                              picture: "soda" },
      { title: "Build decorations and props",   details: "",                                              picture: "props" },
      { title: "Greet prospective families",    details: "At the Open House",                             picture: "door" }
    ]
  },


  /* ===================================================================
     CONTACTS PAGE
     =================================================================== */
  contacts: {
    title: "Questions? Contact us",
    intro: "For carnival questions, write to Mr. Cravak. For anything else, call, visit or message the school.",

    // First on this page, and at the bottom of the Help page
    carnival: {
      title: "Carnival questions",
      name: "Mr. Cravak",
      role: "Student Government Advisor",
      email: "scravak@ast.tc.edu.tw"
    },

    school: "American School in Taichung",
    address: "21-1, Chu Yuan Lane, Beitun, Taichung, 406051",
    tel: "04-2239-7532",
    fax: "04-2239-4956",
    officeHours: "7:30 a.m. to 4:00 p.m., Monday–Friday",
    website: "https://www.astaichung.com/",
    contactPage: "https://www.astaichung.com/contact",
    instagram: "https://www.instagram.com/astaichung",
    facebook: "https://www.facebook.com/ASTEagles1989",
    youtube: "https://www.youtube.com/@astlivestream9968/featured"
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
    howToEnter: "Entry details will be announced here."
  }

};
