function question(id, categoryId, categoryName, difficulty, prompt, correctAnswer, wrongAnswers, explanation) {
  return {
    id,
    categoryId,
    categoryName,
    difficulty,
    question: prompt,
    correctAnswer,
    options: [correctAnswer, ...wrongAnswers],
    explanation,
  };
}

export const fallbackQuestions = [
  question('gen-01', 9, 'General Knowledge', 'easy', 'Which is the largest ocean on Earth?', 'The Pacific Ocean', ['The Atlantic Ocean', 'The Indian Ocean', 'The Arctic Ocean'], 'The Pacific Ocean covers more area than any other ocean.'),
  question('gen-02', 9, 'General Knowledge', 'easy', 'How many sides does a hexagon have?', 'Six', ['Five', 'Seven', 'Eight'], 'A hexagon is a six-sided polygon.'),
  question('gen-03', 9, 'General Knowledge', 'easy', 'What is the capital city of Japan?', 'Tokyo', ['Kyoto', 'Osaka', 'Sapporo'], 'Tokyo is Japan’s capital and largest metropolitan area.'),
  question('gen-04', 9, 'General Knowledge', 'medium', 'Which language has the most native speakers worldwide?', 'Mandarin Chinese', ['English', 'Spanish', 'Hindi'], 'Mandarin Chinese has more native speakers than any other language.'),
  question('gen-05', 9, 'General Knowledge', 'medium', 'What is the chemical symbol for gold?', 'Au', ['Ag', 'Gd', 'Go'], 'Au comes from the Latin word aurum.'),
  question('gen-06', 9, 'General Knowledge', 'medium', 'Which instrument measures atmospheric pressure?', 'A barometer', ['A hygrometer', 'An anemometer', 'A seismograph'], 'A barometer measures atmospheric pressure.'),
  question('gen-07', 9, 'General Knowledge', 'hard', 'Which mathematician is associated with the incompleteness theorems?', 'Kurt Gödel', ['Alan Turing', 'David Hilbert', 'Bertrand Russell'], 'Kurt Gödel published his incompleteness theorems in 1931.'),
  question('gen-08', 9, 'General Knowledge', 'hard', 'What is the SI unit of luminous intensity?', 'Candela', ['Lumen', 'Lux', 'Watt'], 'The candela is the SI base unit of luminous intensity.'),
  question('gen-09', 9, 'General Knowledge', 'hard', 'Which strait separates Asia and North America?', 'The Bering Strait', ['The Strait of Malacca', 'The Bosporus', 'The Strait of Gibraltar'], 'The Bering Strait lies between Alaska and Russia.'),
  question('gen-10', 9, 'General Knowledge', 'medium', 'In which country did the Olympic Games originate?', 'Greece', ['Italy', 'Egypt', 'Turkey'], 'The ancient Olympic Games began in Olympia, Greece.'),

  question('sci-01', 17, 'Science & Nature', 'easy', 'Which planet is known as the Red Planet?', 'Mars', ['Venus', 'Jupiter', 'Mercury'], 'Iron oxide on its surface gives Mars its red appearance.'),
  question('sci-02', 17, 'Science & Nature', 'easy', 'What gas do plants absorb during photosynthesis?', 'Carbon dioxide', ['Oxygen', 'Nitrogen', 'Hydrogen'], 'Plants use carbon dioxide, water, and light to make sugars.'),
  question('sci-03', 17, 'Science & Nature', 'easy', 'What is the center of an atom called?', 'The nucleus', ['The electron cloud', 'The isotope', 'The ion'], 'Protons and neutrons make up the atom’s nucleus.'),
  question('sci-04', 17, 'Science & Nature', 'medium', 'What is the most abundant gas in Earth’s atmosphere?', 'Nitrogen', ['Oxygen', 'Argon', 'Carbon dioxide'], 'Nitrogen makes up roughly 78% of Earth’s atmosphere.'),
  question('sci-05', 17, 'Science & Nature', 'medium', 'Which cell structure produces most of a cell’s energy?', 'The mitochondrion', ['The ribosome', 'The Golgi apparatus', 'The nucleus'], 'Mitochondria convert energy from nutrients into ATP.'),
  question('sci-06', 17, 'Science & Nature', 'medium', 'What is the name for an animal that eats both plants and animals?', 'An omnivore', ['A herbivore', 'A carnivore', 'A detritivore'], 'Omnivores eat a combination of plant and animal matter.'),
  question('sci-07', 17, 'Science & Nature', 'hard', 'Which particles carry the strong force between quarks?', 'Gluons', ['Photons', 'Bosons', 'Neutrinos'], 'Gluons mediate the strong interaction that binds quarks.'),
  question('sci-08', 17, 'Science & Nature', 'hard', 'Which scale is commonly used to rate mineral hardness?', 'The Mohs scale', ['The Richter scale', 'The Beaufort scale', 'The Kelvin scale'], 'The Mohs scale ranks minerals from talc to diamond.'),
  question('sci-09', 17, 'Science & Nature', 'hard', 'What is the approximate speed of light in a vacuum?', '300,000 kilometres per second', ['30,000 kilometres per second', '3 million kilometres per second', '150,000 kilometres per second'], 'Light travels at approximately 299,792 kilometres per second in a vacuum.'),
  question('sci-10', 17, 'Science & Nature', 'medium', 'Which blood type is known as the universal red-cell donor?', 'O negative', ['AB positive', 'A positive', 'B negative'], 'O-negative red cells lack A, B, and Rh antigens.'),

  question('tech-01', 18, 'Computers', 'easy', 'What does CPU stand for?', 'Central Processing Unit', ['Computer Personal Unit', 'Core Program Utility', 'Central Peripheral Utility'], 'The CPU executes instructions and coordinates a computer’s operations.'),
  question('tech-02', 18, 'Computers', 'easy', 'Which of these is a programming language?', 'JavaScript', ['HTTP', 'JPEG', 'Wi-Fi'], 'JavaScript is a programming language used on the web and elsewhere.'),
  question('tech-03', 18, 'Computers', 'easy', 'What does “www” commonly stand for in a web address?', 'World Wide Web', ['Web World Window', 'Wide Web Wire', 'World Web Workshop'], 'WWW is the familiar abbreviation for the World Wide Web.'),
  question('tech-04', 18, 'Computers', 'medium', 'What does HTML primarily describe?', 'The structure of web content', ['A database query language', 'A network encryption standard', 'A type of computer memory'], 'HTML marks up the structure and meaning of web documents.'),
  question('tech-05', 18, 'Computers', 'medium', 'Which data structure follows last-in, first-out order?', 'A stack', ['A queue', 'A tree', 'A graph'], 'A stack removes the most recently added item first.'),
  question('tech-06', 18, 'Computers', 'medium', 'What is the binary representation of decimal 5?', '101', ['100', '110', '111'], '101 in binary equals four plus one.'),
  question('tech-07', 18, 'Computers', 'hard', 'Which protocol is used to securely transfer web pages?', 'HTTPS', ['FTP', 'SMTP', 'Telnet'], 'HTTPS encrypts HTTP communication using TLS.'),
  question('tech-08', 18, 'Computers', 'hard', 'What is the average time complexity of a hash-table lookup?', 'O(1)', ['O(n)', 'O(log n)', 'O(n log n)'], 'Hash tables provide constant-time average lookup, though worst cases can be slower.'),
  question('tech-09', 18, 'Computers', 'hard', 'In SQL, which clause filters grouped aggregate results?', 'HAVING', ['WHERE', 'ORDER BY', 'VALUES'], 'HAVING filters groups after aggregation.'),
  question('tech-10', 18, 'Computers', 'medium', 'What is the main purpose of a Git commit?', 'To record a snapshot of tracked changes', ['To compile source code', 'To install a package', 'To encrypt a folder'], 'A commit records a project snapshot in version history.'),
];

function shuffle(values) {
  const shuffled = [...values];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }
  return shuffled;
}

export function getFallbackQuestions(categoryId, difficulty) {
  const categoryQuestions = fallbackQuestions.filter((item) => item.categoryId === Number(categoryId));
  const difficultyQuestions = difficulty === 'any'
    ? categoryQuestions
    : categoryQuestions.filter((item) => item.difficulty === difficulty);
  const usedAllDifficulties = difficultyQuestions.length < 10;
  const available = usedAllDifficulties ? categoryQuestions : difficultyQuestions;

  return {
    questions: shuffle(available).slice(0, 10),
    usedAllDifficulties,
  };
}