let currentPkmList = [];
let listStart = 0;
let detailIndex = 0;
const PKM_PER_PAGE = 20;
let cachedPkm = {};
const PKM_API = "https://pokeapi.co/api/v2/pokemon/";
let popularNames = [
    "pikachu", "charizard", "bulbasaur", "squirtle", "mewtwo",
    "mew", "eevee", "gengar", "snorlax", "lucario",
    "greninja", "garchomp", "dragonite", "rayquaza", "gyarados",
    "arcanine", "gardevoir", "jigglypuff", "psyduck", "magikarp",
    "ditto", "lapras", "alakazam", "machamp", "tyranitar",
    "sceptile", "blaziken", "swampert", "infernape", "empoleon",
    "togepi", "meowth", "onix", "scyther", "umbreon",
    "absol", "suicune", "groudon", "dialga", "palkia"
];

