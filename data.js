// =====================================================================
// data.js
// Transparent datasets for all 8 chapters of "How Does AI Learn?"
// Every displayed percentage and vote is computed directly from these
// arrays in script.js — nothing is hardcoded as fake UI text.
// =====================================================================

// CHAPTER 01: How Do Humans Learn?
const CH1_ANIMALS = [
  { id: 'a1', name: 'Milo',    species: 'Dog',    isDog: true,  traits: 'Floppy ears, rounded snout, dark nose' },
  { id: 'a2', name: 'Clover',  species: 'Cat',    isDog: false, traits: 'Pointy triangular ears, whiskers, flat face' },
  { id: 'a3', name: 'Rusty',   species: 'Fox',    isDog: false, traits: 'Sharp ears, narrow pointed snout' },
  { id: 'a4', name: 'Biscuit', species: 'Dog',    isDog: true,  traits: 'Soft droopy ears, wide friendly snout, dark nose' },
  { id: 'a5', name: 'Pip',     species: 'Rabbit', isDog: false, traits: 'Long upright ears, small round nose' }
];

// CHAPTER 02: Teaching a Machine (Sorting tray)
const CH2_TRAINING_ITEMS = [
  { id: 'f1', name: 'Red Apple',       type: 'apple',  color: '#E85D4A', desc: 'Round, smooth, stem on top' },
  { id: 'f2', name: 'Yellow Banana',   type: 'banana', color: '#F0C746', desc: 'Long, curved, soft yellow peel' },
  { id: 'f3', name: 'Bright Orange',   type: 'orange', color: '#F07846', desc: 'Round, dimpled bright orange peel' },
  { id: 'f4', name: 'Green Apple',     type: 'apple',  color: '#6FA35D', desc: 'Round, crisp, stem on top' },
  { id: 'f5', name: 'Spotted Banana',  type: 'banana', color: '#D9AE3A', desc: 'Long, curved, speckled peel' },
  { id: 'f6', name: 'Small Tangerine', type: 'orange', color: '#EB6A38', desc: 'Small round citrus, dimpled peel' }
];

const CH2_UNFAMILIAR = {
  name: 'Curved Green Plantain',
  type: 'banana',
  color: '#A5B84B',
  desc: 'Long, curved shape with a firm peel',
  expected: 'banana'
};

// CHAPTER 03 & 04: Email Spam Detector (0–6 feature scale)
//   links   -> number of suspicious links
//   urgency -> number of suspicious urgency-related words
const EMAIL_SMALL_DATA = [
  { id: 'e1', subject: 'Your school timetable has been updated.',          label: 'normal', links: 0.4, urgency: 0.5 },
  { id: 'e2', subject: 'Your electricity bill is ready.',                 label: 'normal', links: 1.0, urgency: 1.0 },
  { id: 'e3', subject: "Congratulations! You've won a free iPhone!",      label: 'spam',   links: 4.2, urgency: 4.0 },
  { id: 'e4', subject: 'URGENT! Click this link to claim your prize!',    label: 'spam',   links: 5.2, urgency: 5.0 }
];

const EMAIL_FULL_DATA = [
  ...EMAIL_SMALL_DATA,
  { id: 'e5',  subject: 'Your meeting starts at 10 AM.',                  label: 'normal', links: 0.5, urgency: 1.2 },
  { id: 'e6',  subject: 'Library reminder: return books by Friday.',      label: 'normal', links: 1.2, urgency: 1.8 },
  { id: 'e7',  subject: 'Project slides shared by your teammate.',        label: 'normal', links: 1.8, urgency: 0.8 },
  { id: 'e8',  subject: 'Claim your ₹50,000 reward immediately!',         label: 'spam',   links: 4.8, urgency: 5.4 },
  { id: 'e9',  subject: 'ACT NOW! Verify your account or lose access!',   label: 'spam',   links: 3.6, urgency: 4.8 },
  { id: 'e10', subject: 'Limited-time offer! Win cash today!',            label: 'spam',   links: 3.2, urgency: 3.6 }
];

// Mystery emails for Chapter 04 (demonstrating 3-0 and 2-1 votes, plus k=3 vs k=5)
const EMAIL_MYSTERY_PRESETS = [
  { name: 'Prize email (3–0)',    subject: 'CONGRATULATIONS! Claim your exclusive reward now!', links: 4.6, urgency: 4.4 },
  { name: 'Borderline (2–1)',     subject: 'Final reminder: check your account bonus link.',    links: 2.8, urgency: 2.8 },
  { name: 'Work invite (0–3)',    subject: 'Team standup notes and calendar invite.',           links: 0.8, urgency: 0.8 }
];

// CHAPTER 05: Mislabelled Email Experiment
// Before fixing bank statement (spam): 2 Spam vs 1 Normal => Spam 67%, Normal 33%
// After fixing bank statement (normal): 1 Spam vs 2 Normal => Normal 67%, Spam 33%
const CH5_EMAIL_DATA = [
  { id: 'm1', subject: 'Your bank statement is ready. View your monthly account summary.', label: 'spam',   links: 2.0, urgency: 1.5, wrong: true },
  { id: 'm2', subject: 'URGENT: Reset your password now via this link!',                   label: 'spam',   links: 2.8, urgency: 2.3, wrong: false },
  { id: 'm3', subject: 'Your electricity bill is ready.',                                  label: 'normal', links: 1.2, urgency: 1.0, wrong: false },
  { id: 'm4', subject: 'Project slides shared by your teammate.',                          label: 'normal', links: 0.6, urgency: 0.6, wrong: false },
  { id: 'm5', subject: 'Claim your ₹50,000 reward immediately!',                           label: 'spam',   links: 4.8, urgency: 5.2, wrong: false }
];

const CH5_TEST_EMAIL = {
  subject: 'Monthly savings account summary is now available.',
  actual: 'normal',
  links: 2.1,
  urgency: 1.6
};

// CHAPTER 07: Next-Token Prediction Corpus (21 sentences)
// "in the" occurs 5 times: east (2), bright (1), green (1), tall (1)
// => east 40%, bright 20%, green 20%, tall 20%
const CH7_CORPUS = [
  'the sun rises in the east',
  'the sun rises in the bright sky',
  'the sun rises in the east every morning',
  'the cat sat on the warm mat',
  'the cat sat near the warm sun',
  'the cat chased the quick mouse',
  'the cat slept on the soft rug',
  'the dog ran to the green park',
  'the dog ran after the red ball',
  'the dog sat on the cold floor',
  'the dog chased the red ball',
  'the bird sang in the tall tree',
  'the bird flew over the blue lake',
  'the rain fell on the quiet roof',
  'the sun rose over the blue lake',
  'i love to read a good book',
  'i love to read a new idea',
  'i love to drink a warm cup of tea',
  'i love to walk in the green park',
  'i want to build a small robot',
  'a small robot can learn from examples'
];

const CH7_STARTERS = [
  'the sun rises in the',
  'the cat',
  'the dog',
  'i love to',
  'on the'
];

// CHAPTER 08: Unbalanced vs. Balanced Fruit Sorter
// Inverse-distance weighted k=5 on (colorScore, shapeScore):
//   Stage 1 (Unbalanced):           Pear  · 62% (Wrong)
//   Stage 2 (+1 Green Apple):       Apple · 67% (Correct)
//   Stage 3 (Balanced additions):   Apple · 77% (Correct)
const CH8_UNBALANCED_DATA = [
  { id: 'u1', label: 'apple', color: 'red',   colorScore: 0.92, shapeScore: 0.85, desc: 'Red Apple' },
  { id: 'u2', label: 'apple', color: 'red',   colorScore: 0.88, shapeScore: 0.90, desc: 'Red Apple' },
  { id: 'u3', label: 'apple', color: 'red',   colorScore: 0.95, shapeScore: 0.82, desc: 'Red Apple' },
  { id: 'u4', label: 'apple', color: 'red',   colorScore: 0.84, shapeScore: 0.78, desc: 'Red Apple' },
  { id: 'u5', label: 'apple', color: 'red',   colorScore: 0.90, shapeScore: 0.88, desc: 'Red Apple' },
  { id: 'u6', label: 'apple', color: 'red',   colorScore: 0.86, shapeScore: 0.80, desc: 'Red Apple' },
  { id: 'u7', label: 'pear',  color: 'green', colorScore: 0.14, shapeScore: 0.22, desc: 'Green Pear' },
  { id: 'u8', label: 'pear',  color: 'green', colorScore: 0.18, shapeScore: 0.16, desc: 'Green Pear' },
  { id: 'u9', label: 'pear',  color: 'green', colorScore: 0.10, shapeScore: 0.25, desc: 'Green Pear' }
];

const CH8_BALANCED_ADDITIONS = [
  { id: 'b1', label: 'apple', color: 'green', colorScore: 0.15, shapeScore: 0.86, desc: 'Green Apple' },
  { id: 'b2', label: 'apple', color: 'green', colorScore: 0.20, shapeScore: 0.82, desc: 'Green Apple' },
  { id: 'b3', label: 'pear',  color: 'red',   colorScore: 0.85, shapeScore: 0.20, desc: 'Red Pear' },
  { id: 'b4', label: 'pear',  color: 'red',   colorScore: 0.82, shapeScore: 0.24, desc: 'Red Pear' },
  { id: 'b5', label: 'pear',  color: 'green', colorScore: 0.12, shapeScore: 0.18, desc: 'Green Pear' },
  { id: 'b6', label: 'pear',  color: 'green', colorScore: 0.16, shapeScore: 0.22, desc: 'Green Pear' }
];

const CH8_TEST_ITEM = { desc: 'Green Apple', actual: 'apple', color: 'green', colorScore: 0.16, shapeScore: 0.85 };

const CH8_COUNTEREXAMPLE = { label: 'apple', color: 'green', colorScore: 0.14, shapeScore: 0.87, desc: 'Green Apple' };

// Shared chapter metadata for the homepage roadmap & navigation
const CHAPTER_META = [
  { id: 'ch1', num: '01', file: 'chapter-01.html', short: 'Humans',   title: 'How Do Humans Learn?',                       desc: 'Spot shared patterns across five animals before meeting any AI terms.' },
  { id: 'ch2', num: '02', file: 'chapter-02.html', short: 'Teaching', title: 'Teaching a Machine',                         desc: 'Sort six fruits into memory buckets and discover examples, labels, and training.' },
  { id: 'ch3', num: '03', file: 'chapter-03.html', short: 'Patterns', title: 'How Does It Find Patterns?',                 desc: 'Plot real emails by suspicious links and urgency words to reveal clusters.' },
  { id: 'ch4', num: '04', file: 'chapter-04.html', short: 'Predict',  title: 'How Does AI Make Predictions?',              desc: 'Classify a mystery email with real 3-nearest-neighbours voting and k=5 checks.' },
  { id: 'ch5', num: '05', file: 'chapter-05.html', short: 'Mistakes', title: 'How Does AI Learn From Mistakes?',           desc: 'Fix a mislabelled bank statement email and watch the vote flip live.' },
  { id: 'ch6', num: '06', file: 'chapter-06.html', short: 'Networks', title: 'Inside an Artificial Neural Network',        desc: 'Explore a live 2 → 3 → 1 network with weights, sigmoid math, and signal pulses.' },
  { id: 'ch7', num: '07', file: 'chapter-07.html', short: 'LLMs',     title: 'How Does ChatGPT Learn to Generate Text?',   desc: 'Tokenise text, predict next tokens, generate sentences, and learn transformers.' },
  { id: 'ch8', num: '08', file: 'chapter-08.html', short: 'Limits',   title: 'When and Why Does AI Get Things Wrong?',     desc: 'Test unbalanced datasets, counterexamples, bias, and AI hallucinations.' }
];

// Short learning checkpoints for each chapter
const CHAPTER_QUIZZES = {
  ch1: {
    question: 'Why could you tell Milo and Biscuit were dogs even without meeting them before?',
    options: [
      { text: 'You memorized every dog on Earth beforehand.', ok: false, feedback: 'Nobody can memorize every dog—there are millions!' },
      { text: 'You noticed shared patterns (ears, snout, nose) from past examples.', ok: true, feedback: 'Exactly. Experience helps humans generalize from examples.' }
    ]
  },
  ch2: {
    question: 'Which of these is "training data"?',
    options: [
      { text: 'Fruit examples paired with their correct labels.', ok: true, feedback: 'Correct! Training data pairs examples with answers to learn from.' },
      { text: 'A blank folder with no examples at all.', ok: false, feedback: 'Without examples, there is nothing to learn patterns from.' }
    ]
  },
  ch3: {
    question: 'On the email map, what does it mean when two dots sit close together?',
    options: [
      { text: 'The emails share similar link and urgency counts.', ok: true, feedback: 'Right! Closer distance means higher similarity in those measured features.' },
      { text: 'One of the emails was sent twice by mistake.', ok: false, feedback: 'Closeness represents similarity, not duplicate sending.' }
    ]
  },
  ch4: {
    question: 'When a 3-nearest-neighbours model reports a 67% vote share for Spam, what does that mean?',
    options: [
      { text: '2 out of the 3 nearest known emails were labelled Spam.', ok: true, feedback: 'Spot on! Vote share is not a calibrated probability—it simply counts neighbour votes.' },
      { text: 'The computer is mathematically certain 67% of words are spam.', ok: false, feedback: 'No—67% here is strictly 2 votes divided by 3 neighbours.' }
    ]
  },
  ch5: {
    question: 'Why did correcting the bank statement email flip the prediction from Spam to Normal?',
    options: [
      { text: 'It changed the label of the nearest stored example used for voting.', ok: true, feedback: 'Correct! Nearest neighbours compares against stored examples, not neural-network weights.' },
      { text: 'It automatically retrained a billion-parameter neural network.', ok: false, feedback: 'This demo uses nearest neighbours, which simply updates its stored examples.' }
    ]
  },
  ch6: {
    question: 'What is an artificial neuron really doing?',
    options: [
      { text: 'Running a simple weighted-sum math formula.', ok: true, feedback: 'Right! It is math inspired by connections, not a living brain cell.' },
      { text: 'Thinking with real human feelings inside the computer.', ok: false, feedback: 'Computers do not contain biological brain cells or feelings.' }
    ]
  },
  ch7: {
    question: 'How does a language model produce a brand-new sentence?',
    options: [
      { text: 'By predicting one likely next token at a time using probabilities.', ok: true, feedback: 'Correct! Each chosen token updates the context for the next step.' },
      { text: 'By copying a saved sentence from a secret database.', ok: false, feedback: 'Modern LLMs generate text token by token rather than looking up stored replies.' }
    ]
  },
  ch8: {
    question: 'Why can an AI sound confident while stating something false?',
    options: [
      { text: 'Because predicting a likely word is not the same as checking a fact.', ok: true, feedback: 'Nailed it! Plausible language does not guarantee factual accuracy.' },
      { text: 'Because it chooses to lie on purpose.', ok: false, feedback: 'AI has no human intent—errors come from data limits and probability guessing.' }
    ]
  }
};
