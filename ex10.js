const readline = require("readline-sync")

console.log("------ Biblioteca ------")
let PaginasTotal = 300
let PaginasLidas = readline.questionFloat("Quantas páginas você leu?")
let diferenca = PaginasLidas / PaginasTotal * 100

console.log("------ Resulado ------")
console.log(`Você leu ${diferenca}% do livro.`)