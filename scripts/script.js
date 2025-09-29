// Il nostro primo file JS
let dog;
// ATTENZIONE nel nome delle variabili non è consentito iniziare con un numero o simboli
// ATTENZIONE nel nome delle variabili non è consentito usare spazi o trattini
// ATTENZIONE nel nome delle variabili non è consentito usare parole riservate (es. let, const, if, else, function, return, ecc...)
let stefanoIsATeacher;
// queste due variabili hanno al momento un contenuto nomn definito, valore di undefined
dog = "Pluto"; //questo è un valore stringa
let numberOfireworks;
numberOfFireworks = "fuochi di artificio";
console.log("VALORE DI DOG", dog);
console.log("QUANTO VALE numberOfFireworks inizialmente", numberOfireworks); // il valore è undefined
numberOfFireworks = 1000;
console.log("QUANTO VALE numberOfFireworks dopo", numberOfFireworks); // il valore è 1000
console.log("Ciao a tutti");

numberOfFireworks = 56;
numberOfFireworks = 99;
//è anche possibile creare una variabile e assegnarle un valore nello stesso momento
let teacher = "Stefano"; // la variabile teacher nasce con un valore di 'Stefano'
teacher = "Giovanni";
// QUALI TIPO DI DATI ESISTONO IN JS?
// 1. STRINGHE (testo) - si racchiudono tra virgolette singole o doppie
// 2. NUMERI (interi o decimali) - si scrivono senza virgolette
// 3. BOOLEANI (true o false) - si scrivono senza virgolette
// 4. NULL (assenza di valore) - si scrive senza virgolette
// 5. UNDEFINED (variabile non definita) - si scrive senza virgolette
let haiLaPtente = false;
let myFavoriteNumber = 7;
myFavoriteNumber = 3.14;
// questa variabile è nata inizialmente per ospitare un tipo di dato numerico
// buona prassi sarebbe assegnarle solo e sempre valori numerici
console.log("VALORE DI myFavoriteNumber", myFavoriteNumber);

let preferedColor;
preferedColor = "red";
// operatori matematici
let n1 = 8;
let n2 = 3 + 2;
let s1 = n1 + n2;
console.log("valore di s1", s1);
let n3 = 12.5;
let n4 = 4.6;
let s2 = n3 - n4;
console.log("valore di s2", s2);
//operatore modulo
let n5 = 20 % 6; // il risultato è il resto della divisione
console.log("esempio modulo", n5);

// concatenazione di stringhe
let stringa1 = "Ciao ";
let stringa2 = "a tutti";
let res1 = stringa1 + stringa2;
console.log("RES1", res1);

//OPERATORI DI COMPARAZIONE
//operatore < > <= >= ! === !==
let log1 = 7 < 8; // true
let log2 = 7 > 8; // false
let log3 = 14 === 14; // true
let log4 = 16 !== 23; // true
let log5 = 14 === "14"; // false
let bossFinale1 = "14" + "16"; // '1416', non 30!!!
let bossFinale2 = 14 + "16"; // '1416'
console.log(14 === 7 + 7);
// dichiarazioni di variabili
const webAddress = "www.epicode.com";
// le variabili definite con LET permettono la loro ri-assegnazion ad un nuovo va,ore
// le variabili con CONST non lo permettono! (costanti)

//OPERATORI LOGIGI (AND, OR)
let result1 = 7 < 8; // true
let result2 = 16 !== 23; // true

let vadoAlMare;
//vado al mare solamente se fa bel tempo ed ho finito i compiti
let belTempo = true;
let finitoICompiti = true;
vadoAlMare = belTempo && finitoICompiti;

//SPECCHIETTO AND &&
// true && true = true
// false && true = false
// true && false = false
// false && false = false

let finalResult = 14 <= 13 && 12 > 5; // FALSE
let finalResult2 = 12 >= 6 && 3 === 3; // TRUE

//OR ||
// L'OR comanda quelle situazioni in cui su diverse condizioni mi basta che UNA sia TRUE
let vadoABallare;
let macchinaDellaMamma = false;
let etjenMiPassaAPrendere = true;

vadoABallare = macchinaDellaMamma || etjenMiPassaAPrendere;
