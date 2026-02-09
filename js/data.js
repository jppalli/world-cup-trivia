// ============ WORLD CUP TRIVIA DATA ============

const RARITY = {
    COMMON: { name: 'Common', color: 0x888888, chance: 0.50, glow: 0x666666 },
    RARE: { name: 'Rare', color: 0x3498db, chance: 0.30, glow: 0x2980b9 },
    EPIC: { name: 'Epic', color: 0x9b59b6, chance: 0.15, glow: 0x8e44ad },
    LEGENDARY: { name: 'Legendary', color: 0xf1c40f, chance: 0.05, glow: 0xf39c12 }
};

const QUESTIONS = [
    { q: "Which country won the first FIFA World Cup in 1930?", options: ["Brazil", "Uruguay", "Argentina", "Italy"], answer: 1 },
    { q: "Who scored the 'Hand of God' goal in 1986?", options: ["Pele", "Maradona", "Zidane", "Beckham"], answer: 1 },
    { q: "Which country has won the most World Cups?", options: ["Germany", "Italy", "Argentina", "Brazil"], answer: 3 },
    { q: "In which year did France first win the World Cup?", options: ["1994", "1998", "2002", "2006"], answer: 1 },
    { q: "Who scored the fastest World Cup hat-trick?", options: ["Haaland", "Batistuta", "Hakan Sukur", "Laszlo Kiss"], answer: 3 },
    { q: "Which player has scored the most World Cup goals ever?", options: ["Ronaldo", "Miroslav Klose", "Pele", "Gerd Muller"], answer: 1 },
    { q: "Where was the 2014 World Cup held?", options: ["South Africa", "Russia", "Brazil", "Germany"], answer: 2 },
    { q: "Who won the Golden Ball at the 2022 World Cup?", options: ["Mbappe", "Messi", "Modric", "Griezmann"], answer: 1 },
    { q: "Which team did Spain beat in the 2010 World Cup final?", options: ["Germany", "Brazil", "Netherlands", "Italy"], answer: 2 },
    { q: "How many players are on a World Cup team's squad (2022)?", options: ["23", "25", "26", "30"], answer: 2 },
    { q: "Which country hosted the 2018 World Cup?", options: ["Qatar", "Brazil", "Russia", "South Africa"], answer: 2 },
    { q: "Who won the 2006 World Cup?", options: ["France", "Italy", "Germany", "Brazil"], answer: 1 },
    { q: "Which player was sent off in the 2006 World Cup final?", options: ["Materazzi", "Zidane", "Henry", "Buffon"], answer: 1 },
    { q: "What is the World Cup trophy called?", options: ["Golden Globe", "FIFA Cup", "Jules Rimet", "FIFA World Cup Trophy"], answer: 3 },
    { q: "Which African nation reached the 2010 WC semi-finals?", options: ["Nigeria", "Ghana", "Cameroon", "Senegal"], answer: 1 },
    { q: "Who scored in every round of the 2002 World Cup for Brazil?", options: ["Rivaldo", "Ronaldinho", "Ronaldo", "Roberto Carlos"], answer: 2 },
    { q: "Which country won the 2022 FIFA World Cup?", options: ["France", "Croatia", "Brazil", "Argentina"], answer: 3 },
    { q: "How many World Cups has Germany won?", options: ["3", "4", "5", "2"], answer: 1 },
    { q: "Who is the youngest player to score in a World Cup final?", options: ["Messi", "Pele", "Mbappe", "Owen"], answer: 1 },
    { q: "Which was the first Asian country to reach a WC semi-final?", options: ["Japan", "South Korea", "Iran", "Saudi Arabia"], answer: 1 },
    { q: "In which World Cup did VAR debut?", options: ["2014", "2018", "2022", "2010"], answer: 1 },
    { q: "Who captained Brazil to win the 1994 World Cup?", options: ["Romario", "Dunga", "Bebeto", "Cafu"], answer: 1 },
    { q: "Which country has appeared in the most WC finals without winning?", options: ["Netherlands", "Hungary", "Czech Republic", "Sweden"], answer: 0 },
    { q: "What was the score in the 2022 World Cup final (90 min)?", options: ["2-2", "3-3", "2-1", "3-2"], answer: 1 },
    { q: "Who won the Golden Boot at the 2022 World Cup?", options: ["Messi", "Mbappe", "Giroud", "Alvarez"], answer: 1 },
    { q: "Which goalkeeper saved penalties in the 2022 WC final?", options: ["Lloris", "E. Martinez", "Bounou", "Livakovic"], answer: 1 },
    { q: "How many times has Italy won the World Cup?", options: ["3", "4", "2", "5"], answer: 1 },
    { q: "Which country won the 1966 World Cup?", options: ["Brazil", "West Germany", "England", "Argentina"], answer: 2 },
    { q: "Who is the all-time top scorer for Argentina?", options: ["Maradona", "Batistuta", "Messi", "Aguero"], answer: 2 },
    { q: "Which World Cup had the 'Jabulani' ball?", options: ["2006", "2010", "2014", "2018"], answer: 1 },
    { q: "What was the mascot of the 2014 World Cup?", options: ["Zakumi", "Fuleco", "Zabivaka", "La'eeb"], answer: 1 },
    { q: "Which player has the most World Cup appearances?", options: ["Lothar Matthaus", "Cafu", "Paolo Maldini", "Cristiano Ronaldo"], answer: 0 },
    { q: "In which year was the first World Cup held in Asia?", options: ["1998", "2002", "2006", "2010"], answer: 1 },
    { q: "Who coached Spain to their 2010 World Cup victory?", options: ["Del Bosque", "Guardiola", "Enrique", "Aragones"], answer: 0 },
    { q: "Which team knocked out Brazil in the 2014 WC semi-final?", options: ["Argentina", "Netherlands", "Germany", "France"], answer: 2 },
    { q: "What was the famous scoreline of that 2014 semi-final?", options: ["5-0", "6-1", "7-1", "4-0"], answer: 2 },
    { q: "Who scored the winning goal in the 2010 WC final?", options: ["Xavi", "Villa", "Iniesta", "Puyol"], answer: 2 },
    { q: "Which country hosted the first World Cup in the Middle East?", options: ["UAE", "Saudi Arabia", "Qatar", "Bahrain"], answer: 2 },
    { q: "How many teams competed in the 2022 World Cup?", options: ["24", "32", "48", "16"], answer: 1 },
    { q: "Who is known as 'O Fenomeno'?", options: ["Ronaldinho", "Pele", "Ronaldo Nazario", "Neymar"], answer: 2 },
    { q: "Which country won back-to-back World Cups in 1958 and 1962?", options: ["Italy", "Brazil", "Germany", "Argentina"], answer: 1 },
    { q: "Who scored the 'Goal of the Century' in 1986?", options: ["Pele", "Maradona", "Zico", "Platini"], answer: 1 },
    { q: "Which team won the 1954 World Cup in the 'Miracle of Bern'?", options: ["Hungary", "Brazil", "West Germany", "Uruguay"], answer: 2 },
    { q: "What color are Brazil's home jerseys?", options: ["Green", "Yellow", "Blue", "White"], answer: 1 },
    { q: "Who was the top scorer at the 1998 World Cup?", options: ["Ronaldo", "Davor Suker", "Zidane", "Batistuta"], answer: 1 },
    { q: "Which country's team is known as 'Die Mannschaft'?", options: ["Austria", "Netherlands", "Germany", "Switzerland"], answer: 2 },
    { q: "How many goals did Just Fontaine score in the 1958 WC?", options: ["10", "11", "13", "15"], answer: 2 },
    { q: "Which team did Cameroon beat in the 1990 WC opener?", options: ["Brazil", "Argentina", "Italy", "England"], answer: 1 },
    { q: "Who is the oldest player to score in a World Cup?", options: ["Drogba", "Roger Milla", "Klose", "Ronaldo"], answer: 1 },
    { q: "Which World Cup introduced the group stage format?", options: ["1950", "1954", "1958", "1962"], answer: 1 },
];

// Shuffle helper
function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}
