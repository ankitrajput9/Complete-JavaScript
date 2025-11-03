let quote = document.querySelector(".quotes");
let author = document.querySelector("#author");
const btn = document.querySelector("button");
let quotes = [
  {
    content: "The best way to get started is to quit talking and begin doing.",
    author: "Walt Disney",
  },
  {
    content: "Don’t let yesterday take up too much of today.",
    author: "Will Rogers",
  },
  {
    content: "It’s not whether you get knocked down, it’s whether you get up.",
    author: "Vince Lombardi",
  },
  {
    content:
      "If you are working on something exciting, it will keep you motivated.",
    author: "Steve Jobs",
  },
  {
    content: "Success is not in what you have, but who you are.",
    author: "Bo Bennett",
  },
  {
    content:
      "Failure will never overtake me if my determination to succeed is strong enough.",
    author: "Og Mandino",
  },
  {
    content:
      "The harder you work for something, the greater you’ll feel when you achieve it.",
    author: "Anonymous",
  },
  { content: "Dream bigger. Do bigger.", author: "Anonymous" },
  {
    content: "Don’t watch the clock; do what it does. Keep going.",
    author: "Sam Levenson",
  },
  {
    content: "Great things never come from comfort zones.",
    author: "Anonymous",
  },
  {
    content: "Push yourself, because no one else is going to do it for you.",
    author: "Anonymous",
  },
  {
    content: "Success doesn’t just find you. You have to go out and get it.",
    author: "Anonymous",
  },
  {
    content: "The key to success is to focus on goals, not obstacles.",
    author: "Anonymous",
  },
  {
    content: "Believe you can and you’re halfway there.",
    author: "Theodore Roosevelt",
  },
  {
    content: "The secret of getting ahead is getting started.",
    author: "Mark Twain",
  },
  {
    content: "Don’t stop when you’re tired. Stop when you’re done.",
    author: "Marilyn Monroe",
  },
  {
    content: "Wake up with determination. Go to bed with satisfaction.",
    author: "George Lorimer",
  },
  { content: "Little things make big days.", author: "Isabel Marant" },
  {
    content: "It’s going to be hard, but hard does not mean impossible.",
    author: "Art Briles",
  },
  {
    content: "Don’t wait for opportunity. Create it.",
    author: "George Bernard Shaw",
  },
  { content: "Sometimes later becomes never. Do it now.", author: "Anonymous" },
  {
    content:
      "Success is what happens after you have survived all your mistakes.",
    author: "Ankit Rajput",
  },
  {
    content: "Don’t be afraid to give up the good to go for the great.",
    author: "John D. Rockefeller",
  },
  {
    content: "Discipline is the bridge between goals and accomplishment.",
    author: "Jim Rohn",
  },
  {
    content: "Hard work beats talent when talent doesn’t work hard.",
    author: "Tim Notke",
  },
  {
    content:
      "Good things come to people who wait, but better things come to those who go out and get them.",
    author: "Anonymous",
  },
  {
    content: "Don’t limit your challenges. Challenge your limits.",
    author: "Jerry Dunn",
  },
  {
    content: "The future depends on what you do today.",
    author: "Mahatma Gandhi",
  },
  {
    content: "Start where you are. Use what you have. Do what you can.",
    author: "Arthur Ashe",
  },
  {
    content: "Doubt kills more dreams than failure ever will.",
    author: "Suzy Kassem",
  },
  {
    content: "Act as if what you do makes a difference. It does.",
    author: "William James",
  },
  {
    content:
      "Keep your face always toward the sunshine—and shadows will fall behind you.",
    author: "Walt Whitman",
  },
  {
    content: "Opportunities don't happen. You create them.",
    author: "Chris Grosser",
  },
  {
    content: "Don’t wish it were easier. Wish you were better.",
    author: "Jim Rohn",
  },
  {
    content: "Hustle in silence and let your success make the noise.",
    author: "Frank Ocean",
  },
  {
    content:
      "The man who has confidence in himself gains the confidence of others.",
    author: "Hasidic Proverb",
  },
  {
    content:
      "The only limit to our realization of tomorrow is our doubts of today.",
    author: "Franklin D. Roosevelt",
  },
  {
    content: "Everything you’ve ever wanted is on the other side of fear.",
    author: "George Addair",
  },
  {
    content: "The way to get started is to quit talking and begin doing.",
    author: "Walt Disney",
  },
  {
    content:
      "Don’t let the fear of losing be greater than the excitement of winning.",
    author: "Robert Kiyosaki",
  },
  {
    content:
      "Success is not final; failure is not fatal: It is the courage to continue that counts.",
    author: "Winston Churchill",
  },
  {
    content: "Work hard in silence, let your success be your noise.",
    author: "Frank Ocean",
  },
  {
    content: "The expert in anything was once a beginner.",
    author: "Helen Hayes",
  },
  {
    content: "Don’t be pushed by your problems. Be led by your dreams.",
    author: "Ralph Waldo Emerson",
  },
  {
    content: "A goal without a plan is just a wish.",
    author: "Antoine de Saint-Exupéry",
  },
  { content: "Don’t stop until you’re proud.", author: "Anonymous" },
  {
    content: "You don’t find the willpower, you create it.",
    author: "Anonymous",
  },
  { content: "Stay humble. Work hard. Be kind.", author: "Anonymous" },
  { content: "Every day is a second chance.", author: "Anonymous" },
  {
    content: "Consistency is what transforms average into excellence.",
    author: "Anonymous",
  },
];

async function getQuote() {
  try {
    quote.innerHTML = "Loading quote....";
    author.innerHTML = "";
    // // ⚠️ Randomly generate an error

    // let randomError = Math.random() < 0.3; // 30% chance of failure
    // if (randomError) {
    //   throw new Error("⚠️ API Failed to fetch quote! Network error...");
    // }
    let ran = Math.floor(Math.random() * quotes.length);
    let data = quotes[ran];
    quote.innerHTML = `${data.content}`;
    author.innerHTML = `-${data.author}`;
  } catch (error) {
    quote.innerHTML = "faild to load quote 😑";
    author.innerHTML = " ";
    console.log(error);
  }
}
btn.addEventListener("click", getQuote);
