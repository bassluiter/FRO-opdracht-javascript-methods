/* Opdracht 0: voorbeeld */
// Maak een nieuw date-object aan voor dit huidige moment en log dit in de terminal
// ---- Verwachte uitkomst: 2021-04-06T14:54:34.062Z (afhankelijk van het moment)

const currentDate = new Date();
console.log(currentDate);


/* Opdracht 1 */
// 1a. Maak een nieuw date-object aan voor dit huidige moment en log het aantal uren in de terminal
// 1b. Log daarna het aantal minuten in de terminal
// ---- Verwachte uitkomsten:
// Uren: 16 (als er een vier in de klok zit op het moment van aanroepen)
// Minuten: 36 (als het 16:36 is op het moment van aanroepen)

const currentYear = new Date().getFullYear();
const currentMonth = new Date().getMonth() + 1;
const currentDay = new Date().getDate();

const currentHour = new Date().getHours();
console.log(`Uren: ${currentHour}`);

const currentMinutes = new Date().getMinutes();
console.log(`Minuten: ${currentMinutes}`)

const currentSeconds = new Date().getSeconds();

const nederlandseTijd = new Date().toLocaleString('nl-NL', {
    dateStyle: 'full',
    timeStyle: 'medium'
});
console.log(`Het is nu ${nederlandseTijd}`)
// console.log(`het is ${currentDay}-${currentMonth}-${currentYear} en de tijd is ${currentHour}:${currentMinutes}:${currentSeconds}.`)

/* Opdracht 2 */
// Format het date-object dat je bij de vorige vraag hebt gemaakt naar een leesbare datum
// ---- Verwachte uitkomst: Tue Apr 06 2021 (afhankelijk van het moment)

const date = new Date();
const shortDateFormat = date.toDateString();

console.log(shortDateFormat);

const longOptions = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
};

const dutchDate = date.toLocaleDateString('nl-NL', longOptions);
console.log(dutchDate);

const shortOptions = {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
};

const dutchShortDate = date.toLocaleDateString('nl-NL', shortOptions);
console.log(dutchShortDate);

const myBirthDay = new Date(1993, 11, 4).toLocaleDateString('nl-NL', longOptions);
console.log(myBirthDay);
