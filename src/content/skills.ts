import cookingImg from "@/assets/skill-cooking.jpg";
import guitarImg from "@/assets/skill-guitar.jpg";
import storytellingImg from "@/assets/skill-storytelling.jpg";

export type LessonStep =
  | { kind: "read"; title: string; body: string }
  | { kind: "watch"; title: string; youtubeId: string; body?: string }
  | { kind: "quiz"; question: string; options: string[]; answer: number; explain?: string }
  | { kind: "do"; title: string; body: string; promptForInput?: string };

export type Lesson = {
  id: string;
  title: string;
  emoji: string;
  minutes: number;
  steps: LessonStep[];
};

export type Skill = {
  id: string;
  name: string;
  tagline: string;
  emoji: string;
  color: "leaf" | "sun" | "sky" | "coral";
  image: string;
  description: string;
  lessons: Lesson[];
};

const cooking: Skill = {
  id: "cooking",
  name: "Cooking",
  tagline: "From boiling water to inventing your own snack",
  emoji: "🍳",
  color: "coral",
  image: cookingImg,
  description:
    "Learn the kitchen one tiny win at a time. Safety first, then real food you can actually eat.",
  lessons: [
    {
      id: "kitchen-safety",
      title: "Kitchen Safety 101",
      emoji: "🛡️",
      minutes: 20,
      steps: [
        {
          kind: "read",
          title: "The Three Golden Rules",
          body:
            "1) Always ask a grown-up before using the stove.\n2) Long hair tied back, sleeves rolled up.\n3) Sharp things (knives, peelers) live on a flat surface — never in your hand while walking.",
        },
        {
          kind: "read",
          title: "Knife Hand: The Claw",
          body:
            "Curl your fingers like a claw 🐾 so your knuckles guide the knife and your fingertips stay safe. Slow is smooth, smooth is fast.",
        },
        {
          kind: "watch",
          title: "How to hold a knife",
          youtubeId: "JMA2SqaDgG8",
          body: "Watch how a chef grips the handle — pinch the blade with thumb and finger.",
        },
        {
          kind: "quiz",
          question: "What's the safest way to walk around the kitchen with a knife?",
          options: ["Point it at the ceiling", "Hold it down by your side, blade back", "Wave it around", "Put it in your pocket"],
          answer: 1,
          explain: "Down by your side, blade pointing behind you. Tell anyone nearby: 'Knife!'",
        },
        {
          kind: "do",
          title: "Your first mission",
          body: "Find your kitchen's first-aid kit and your fire extinguisher. Point them out to a parent.",
          promptForInput: "Where are they in your house?",
        },
      ],
    },
    {
      id: "boil-water",
      title: "Boil Water Like a Pro",
      emoji: "💧",
      minutes: 25,
      steps: [
        { kind: "read", title: "Why this matters", body: "Boiled water is the start of tea, noodles, pasta, dal, eggs — basically everything." },
        { kind: "read", title: "Steps", body: "1) Fill a pot halfway.\n2) Put it on the stove (ask first!).\n3) Medium-high heat.\n4) Watch for bubbles racing to the top — that's a 'rolling boil'." },
        { kind: "quiz", question: "What is a rolling boil?", options: ["A few tiny bubbles", "Big bubbles rising fast and constantly", "Steam with no bubbles", "Water that's warm"], answer: 1 },
        { kind: "do", title: "Boil water and make a cup of tea", body: "With a grown-up, boil water and pour it over a tea bag. Wait 3 minutes. Add milk or honey if you like.", promptForInput: "How did it taste?" },
      ],
    },
    {
      id: "fried-egg",
      title: "The Perfect Fried Egg",
      emoji: "🍳",
      minutes: 30,
      steps: [
        { kind: "watch", title: "Watch the technique", youtubeId: "PUP7U5vTMM0" },
        { kind: "read", title: "The recipe", body: "1) Heat pan on medium.\n2) Add a small spoon of oil or butter.\n3) Crack egg on a FLAT surface, not the pan edge.\n4) Open shell into pan slowly.\n5) Cook 2-3 minutes. Salt + pepper. Done." },
        { kind: "quiz", question: "Why crack the egg on a flat surface?", options: ["It looks cooler", "It makes fewer shell shards", "Eggs prefer it", "It's faster"], answer: 1, explain: "A flat crack breaks the shell cleanly without pushing shards into the egg." },
        { kind: "do", title: "Cook one egg", body: "Make one fried egg. Eat it on toast. Take a photo if you want to remember it.", promptForInput: "How did your first egg turn out?" },
      ],
    },
    {
      id: "simple-dal",
      title: "Simple Dal",
      emoji: "🥣",
      minutes: 45,
      steps: [
        { kind: "read", title: "Ingredients", body: "• 1 cup yellow moong dal\n• 3 cups water\n• 1 tsp turmeric\n• 1 tsp salt\n• 1 small onion, chopped\n• 1 tsp cumin seeds\n• 2 tbsp oil or ghee" },
        { kind: "read", title: "Cook it", body: "1) Wash dal until water runs clear.\n2) Boil with water, turmeric and salt for ~20 min until soft.\n3) In a small pan, heat oil. Add cumin. When it pops, add onion. Fry till golden.\n4) Pour onion mix into dal. Stir. Done." },
        { kind: "quiz", question: "Why do we wash dal before cooking?", options: ["It's a tradition", "To remove dust and starch", "To make it bigger", "To cool it down"], answer: 1 },
        { kind: "do", title: "Cook dal for your family", body: "Make dal with rice or roti. Serve it. Watch faces.", promptForInput: "What did your family say?" },
      ],
    },
    {
      id: "one-pot-pasta",
      title: "One-Pot Pasta",
      emoji: "🍝",
      minutes: 30,
      steps: [
        { kind: "read", title: "Ingredients", body: "• 1 cup pasta\n• 2 cups water\n• 1 cup tomato sauce or 2 chopped tomatoes\n• Salt, pepper, oil\n• Cheese (optional)" },
        { kind: "read", title: "Steps", body: "Put everything in one pot. Bring to a boil. Reduce heat. Simmer 10-12 min, stirring often. Done when pasta is soft and sauce is thick." },
        { kind: "do", title: "Make dinner tonight", body: "Cook this for one meal. Set the table too — it's part of cooking.", promptForInput: "Snap a photo of your dish." },
      ],
    },
    {
      id: "invent-snack",
      title: "Invent Your Own Snack",
      emoji: "✨",
      minutes: 40,
      steps: [
        { kind: "read", title: "The rule", body: "Pick 1 base (bread, rice, fruit), 1 spread or sauce, and 1 topping. Combine. Name it after yourself." },
        { kind: "read", title: "Why this matters", body: "Recipes are training wheels. Inventing is real cooking. There's no wrong answer — only experiments." },
        { kind: "do", title: "Invent + name it", body: "Make your snack. Give it a name. Serve it to someone.", promptForInput: "What's it called?" },
      ],
    },
  ],
};

const guitar: Skill = {
  id: "guitar",
  name: "Guitar",
  tagline: "Two chords and you can play a real song",
  emoji: "🎸",
  color: "sun",
  image: guitarImg,
  description:
    "No theory dumps. Just enough to make sound, then a song you actually recognize.",
  lessons: [
    {
      id: "parts",
      title: "Meet the Guitar",
      emoji: "🎸",
      minutes: 15,
      steps: [
        { kind: "read", title: "The main parts", body: "• Headstock (top, with tuning pegs)\n• Neck (the long part)\n• Frets (the metal bars)\n• Body (the big curvy part)\n• Strings (6 of them — thickest = lowest sound)" },
        { kind: "quiz", question: "Which string is the lowest sound?", options: ["The thinnest", "The thickest", "The one in the middle", "They're all the same"], answer: 1 },
        { kind: "do", title: "Find each part on your guitar", body: "Touch the headstock, neck, fret, body and each string. Say its name out loud.", promptForInput: "Which part was hardest to remember?" },
      ],
    },
    {
      id: "tuning",
      title: "Tune Your Guitar",
      emoji: "🎚️",
      minutes: 20,
      steps: [
        { kind: "read", title: "EADGBE", body: "From thickest to thinnest: E - A - D - G - B - E. Memory trick: 'Every Apple Does Get Bigger Eventually.'" },
        { kind: "watch", title: "How to tune", youtubeId: "ZK6YkrYrnxk" },
        { kind: "do", title: "Tune using a free app", body: "Download GuitarTuna or any tuner app. Tune all 6 strings.", promptForInput: "Which string was the trickiest?" },
      ],
    },
    {
      id: "em-chord",
      title: "Your First Chord: Em",
      emoji: "👆",
      minutes: 25,
      steps: [
        { kind: "read", title: "Em (E minor)", body: "Two fingers. 2nd fret of the A string (5th string), 2nd fret of the D string (4th string). Strum all 6 strings. That's it." },
        { kind: "watch", title: "Watch Em up close", youtubeId: "v4yYzh7G7sw" },
        { kind: "quiz", question: "How many fingers does Em need?", options: ["1", "2", "3", "4"], answer: 1 },
        { kind: "do", title: "Play Em 20 times", body: "Strum, lift, place fingers again, strum. 20 reps. Your fingers will hurt — that's the calluses forming.", promptForInput: "How did your fingertips feel?" },
      ],
    },
    {
      id: "strum-pattern",
      title: "Your First Strum Pattern",
      emoji: "🪗",
      minutes: 20,
      steps: [
        { kind: "read", title: "Down-Down-Up-Up-Down", body: "Count out loud: 1 - 2 - and - and - 4. That's Down, Down, Up, Up, Down. Slowly!" },
        { kind: "do", title: "Strum Em with the pattern", body: "Play the Em chord using this strum pattern for 2 minutes straight.", promptForInput: "Did your rhythm stay steady?" },
      ],
    },
    {
      id: "two-chord-song",
      title: "Play a Real Song",
      emoji: "🎶",
      minutes: 30,
      steps: [
        { kind: "read", title: "Add Am (A minor)", body: "Am uses 3 fingers: 1st fret B string, 2nd fret D string, 2nd fret G string. Strum 5 strings (skip the thickest)." },
        { kind: "read", title: "The song", body: "Switch between Em and Am every 4 strums. That alone sounds like the start of 100 songs. Try humming 'Stand By Me' over it." },
        { kind: "do", title: "Play for 5 minutes straight", body: "Em → Am → Em → Am. Get the switch smooth.", promptForInput: "How smooth was the switch?" },
      ],
    },
    {
      id: "record",
      title: "Record Yourself",
      emoji: "🎤",
      minutes: 20,
      steps: [
        { kind: "read", title: "Why record?", body: "You hear yourself differently in a recording. It's the fastest way to improve — and proof of how far you've come." },
        { kind: "do", title: "Record 30 seconds", body: "Use any phone. Play Em → Am with the strum pattern. Listen back.", promptForInput: "What's one thing you'd do better next time?" },
      ],
    },
  ],
};

const storytelling: Skill = {
  id: "storytelling",
  name: "Storytelling",
  tagline: "Hold a room with just your voice",
  emoji: "📖",
  color: "sky",
  image: storytellingImg,
  description:
    "Stories are how humans share everything. Learn the bones — then make people lean in.",
  lessons: [
    {
      id: "what-is-a-story",
      title: "What Makes a Story",
      emoji: "✨",
      minutes: 15,
      steps: [
        { kind: "read", title: "Someone wants something", body: "A story is: a character WANTS something, faces a PROBLEM, and DOES something about it. That's it. The rest is decoration." },
        { kind: "quiz", question: "Which of these is the most important?", options: ["Beautiful words", "A character who wants something", "A magical setting", "A surprise ending"], answer: 1 },
        { kind: "do", title: "One-sentence story", body: "Write one sentence: 'A ___ wanted ___ but ___.'", promptForInput: "Share your sentence." },
      ],
    },
    {
      id: "character",
      title: "Build a Character",
      emoji: "🧑",
      minutes: 20,
      steps: [
        { kind: "read", title: "The 3-question rule", body: "1) What do they WANT?\n2) What are they AFRAID of?\n3) What's one weird detail nobody knows? That detail is gold." },
        { kind: "do", title: "Invent someone", body: "Answer the 3 questions for a new character. The weirder the detail, the better.", promptForInput: "What's their weird detail?" },
      ],
    },
    {
      id: "setting",
      title: "The World They Live In",
      emoji: "🏞️",
      minutes: 15,
      steps: [
        { kind: "read", title: "Setting = mood", body: "A rainy bus stop feels different from a sunny rooftop. Pick a place that MATCHES the feeling of your story." },
        { kind: "do", title: "Place your character", body: "Put your character in a place. Describe it in 3 sentences using SOUNDS and SMELLS — not just sights.", promptForInput: "Read your description out loud." },
      ],
    },
    {
      id: "three-act",
      title: "Beginning, Middle, End",
      emoji: "🎭",
      minutes: 25,
      steps: [
        { kind: "read", title: "The 3-act bone", body: "Act 1: We meet them and their problem.\nAct 2: They try → it gets WORSE.\nAct 3: They figure something out and we see them changed." },
        { kind: "quiz", question: "In Act 2, things should...", options: ["Get easier", "Stay the same", "Get worse", "End"], answer: 2, explain: "Worse = tension. Tension = we keep listening." },
      ],
    },
    {
      id: "write-100",
      title: "Write a 100-Word Story",
      emoji: "✍️",
      minutes: 30,
      steps: [
        { kind: "read", title: "Why 100 words?", body: "Short forces choices. No room for filler. Every word fights for its spot." },
        { kind: "do", title: "Write yours", body: "Use your character, setting, and the 3-act bones. Aim for 100 words (90-110 is fine).", promptForInput: "Paste your story." },
      ],
    },
    {
      id: "tell-aloud",
      title: "Tell It Out Loud",
      emoji: "🎙️",
      minutes: 20,
      steps: [
        { kind: "read", title: "The pause is your friend", body: "Slow down. Pause before the surprise. Look people in the eye. Your voice is the instrument." },
        { kind: "do", title: "Tell your story to a family member", body: "Don't read it — TELL it. Watch their face.", promptForInput: "What was their reaction?" },
      ],
    },
  ],
};

export const skills: Skill[] = [cooking, guitar, storytelling];

export const comingSoonSkills = [
  { name: "Writing", emoji: "✏️" },
  { name: "Video Making", emoji: "🎬" },
  { name: "Drawing", emoji: "🎨" },
  { name: "Chess", emoji: "♟️" },
  { name: "Public Speaking", emoji: "🎤" },
  { name: "Photography", emoji: "📷" },
];

export function getSkill(id: string): Skill | undefined {
  return skills.find((s) => s.id === id);
}

export function getLesson(skillId: string, lessonId: string) {
  const skill = getSkill(skillId);
  const lesson = skill?.lessons.find((l) => l.id === lessonId);
  if (!skill || !lesson) return null;
  const index = skill.lessons.findIndex((l) => l.id === lessonId);
  return { skill, lesson, index };
}
