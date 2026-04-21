// ─────────────────────────────────────────────────────────────
// TriviAuto data layer
// ─────────────────────────────────────────────────────────────

const CATEGORIES = [
  { id: 'general',  name: 'General Knowledge', short: 'General',  hue: 168, glyph: 'globe',      tag: 'The Classics' },
  { id: 'music',    name: 'Music',             short: 'Music',    hue: 200, glyph: 'music',      tag: 'Turn it up' },
  { id: 'movies',   name: 'Movies',            short: 'Movies',   hue: 222, glyph: 'clapper',    tag: 'Silver screen' },
  { id: 'sports',   name: 'Sports',            short: 'Sports',   hue: 40,  glyph: 'whistle',    tag: 'Game time' },
  { id: 'pop',      name: 'Pop Culture',       short: 'Pop',      hue: 320, glyph: 'sparkle',    tag: "What's trending" },
  { id: 'weird',    name: 'Weird Facts',       short: 'Weird',    hue: 280, glyph: 'flask',      tag: 'Bet you didn\'t know' },
];

const QUESTIONS = [
  // General Knowledge
  { id: 'g1', category: 'general', q: 'What is the capital of France?', choices: ['Paris', 'Rome', 'Berlin', 'Madrid'], answer: 0 },
  { id: 'g2', category: 'general', q: 'Which planet is known as the Red Planet?', choices: ['Venus', 'Mars', 'Jupiter', 'Saturn'], answer: 1 },
  { id: 'g3', category: 'general', q: 'How many continents are there on Earth?', choices: ['5', '6', '7', '8'], answer: 2 },
  { id: 'g4', category: 'general', q: 'What is the largest ocean on Earth?', choices: ['Atlantic', 'Indian', 'Arctic', 'Pacific'], answer: 3 },

  // Music
  { id: 'm1', category: 'music', q: "Which band released 'Bohemian Rhapsody'?", choices: ['The Beatles', 'Queen', 'Led Zeppelin', 'Pink Floyd'], answer: 1 },
  { id: 'm2', category: 'music', q: 'How many strings does a standard guitar have?', choices: ['4', '5', '6', '7'], answer: 2 },
  { id: 'm3', category: 'music', q: "Who is known as the 'King of Pop'?", choices: ['Elvis Presley', 'Prince', 'Michael Jackson', 'David Bowie'], answer: 2 },
  { id: 'm4', category: 'music', q: "Which instrument has 88 keys?", choices: ['Harp', 'Piano', 'Organ', 'Accordion'], answer: 1 },

  // Movies
  { id: 'mv1', category: 'movies', q: "Who directed the movie 'Jaws'?", choices: ['George Lucas', 'Steven Spielberg', 'Martin Scorsese', 'Francis Ford Coppola'], answer: 1 },
  { id: 'mv2', category: 'movies', q: "In which year was the first Toy Story released?", choices: ['1993', '1995', '1997', '1999'], answer: 1 },
  { id: 'mv3', category: 'movies', q: "Which movie features a character named 'Forrest Gump'?", choices: ['Cast Away', 'Big', 'Forrest Gump', 'The Green Mile'], answer: 2 },
  { id: 'mv4', category: 'movies', q: "What is the highest-grossing film director of all time?", choices: ['James Cameron', 'Christopher Nolan', 'Peter Jackson', 'Ridley Scott'], answer: 0 },

  // Sports
  { id: 's1', category: 'sports', q: 'How many players are on a basketball team on the court at one time?', choices: ['4', '5', '6', '7'], answer: 1 },
  { id: 's2', category: 'sports', q: 'How often are the Summer Olympics held?', choices: ['Every 2 years', 'Every 3 years', 'Every 4 years', 'Every 5 years'], answer: 2 },
  { id: 's3', category: 'sports', q: 'In which sport is a "birdie" a good thing?', choices: ['Tennis', 'Golf', 'Bowling', 'Cricket'], answer: 1 },
  { id: 's4', category: 'sports', q: 'How long is a standard marathon (in miles, rounded)?', choices: ['20', '24', '26', '30'], answer: 2 },

  // Pop Culture
  { id: 'p1', category: 'pop', q: 'What social media platform is known for 280-character posts?', choices: ['Facebook', 'Instagram', 'Twitter', 'TikTok'], answer: 2 },
  { id: 'p2', category: 'pop', q: "Which streaming show features the town of Hawkins and the Upside Down?", choices: ['The Witcher', 'Stranger Things', 'Wednesday', 'Ozark'], answer: 1 },
  { id: 'p3', category: 'pop', q: "What company's mascot is a bitten apple?", choices: ['Samsung', 'Microsoft', 'Apple', 'Google'], answer: 2 },

  // Weird Facts
  { id: 'w1', category: 'weird', q: "What animal can't stick out its tongue?", choices: ['Elephant', 'Crocodile', 'Giraffe', 'Hippo'], answer: 1 },
  { id: 'w2', category: 'weird', q: 'What is the only fruit with seeds on the outside?', choices: ['Kiwi', 'Strawberry', 'Raspberry', 'Pomegranate'], answer: 1 },
];

// Fake leaderboard data — mix of scores so the user can slot in credibly.
const LEADERBOARD = [
  { id: 'u_01', name: 'PitCrewPete',    score: 9840, streak: 12 },
  { id: 'u_02', name: 'HighwayHazel',   score: 9510, streak: 7 },
  { id: 'u_03', name: 'Turbo_Tina',     score: 9120, streak: 9 },
  { id: 'u_04', name: 'DieselDan',      score: 8870, streak: 4 },
  { id: 'u_05', name: 'MerrittMiles',   score: 8540, streak: 6 },
  { id: 'u_06', name: 'RouteSixtySam',  score: 8210, streak: 3 },
  { id: 'u_07', name: 'CruiseControl',  score: 7995, streak: 5 },
  { id: 'u_08', name: 'OctaneOlivia',   score: 7700, streak: 8 },
  { id: 'u_09', name: 'RedlightRae',    score: 7420, streak: 2 },
  { id: 'u_10', name: 'VanLifeVince',   score: 7180, streak: 4 },
  { id: 'u_11', name: 'MeridianMo',     score: 6950, streak: 3 },
  { id: 'u_12', name: 'BackroadBea',    score: 6720, streak: 1 },
  { id: 'u_13', name: 'CommuterKai',    score: 6510, streak: 2 },
  { id: 'u_14', name: 'SignalStella',   score: 6290, streak: 5 },
  { id: 'u_15', name: 'TollboothTobe',  score: 6040, streak: 3 },
  { id: 'me',   name: 'You (Avery)',    score: 5880, streak: 4, me: true },
  { id: 'u_17', name: 'GarageGus',      score: 5610, streak: 2 },
  { id: 'u_18', name: 'HighBeamHarper', score: 5390, streak: 1 },
  { id: 'u_19', name: 'MerlotMel',      score: 5120, streak: 3 },
  { id: 'u_20', name: 'RustbucketRui',  score: 4870, streak: 2 },
  { id: 'u_21', name: 'ChromeClara',    score: 4610, streak: 1 },
  { id: 'u_22', name: 'FreewayFinn',    score: 4420, streak: 4 },
  { id: 'u_23', name: 'ShotgunSydney',  score: 4180, streak: 1 },
  { id: 'u_24', name: 'HighwayHop',     score: 3970, streak: 2 },
  { id: 'u_25', name: 'ExitRampEli',    score: 3740, streak: 1 },
];

Object.assign(window, { CATEGORIES, QUESTIONS, LEADERBOARD });
