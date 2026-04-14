const readline = require("readline-sync")
console.log("----- Perguntas -----")
let NomeFuncionario = readline.question("Informe o seu nome: ")
let Cargo = readline.question("Informe o seu cargo: ")
let Salario = readline.questionFloat("Informe o seu salario base: ")
let Resultado = readline.questionFloat("Informe o seu resultado alcançado: ")

console.log("------ Resultado------")
console.log(`Nome do Funcionário: ${NomeFuncionario}`)
console.log(`Cargo: ${Cargo}`)
console.log(`Salário: ${Salario}`)
console.log(`Resultado Alcançado: ${Resultado}`)

let Meta = 10000
let Porcentagem = (Resultado / Meta) * 100
let Valor = Meta - Resultado

//           Calculo de porcentagem

    if (Porcentagem < 70) {
console.log(`Poxa! Voce não atingiu a meta.`)
console.log(` Sua Classificação é: insuficiente. Faltou apenas ${Porcentagem}% ou R$${Valor} `)
    }

    else if (Porcentagem >= 70 && Porcentagem <= 99) {
        console.log("Você foi bem! Sua Classificação é: Satisfatoria.")
            console.log(`Faltou apenas ${Porcentagem}% ou R$${Valor} para melhorar sua classificação.`)
    }
    else {
        console.log("Voce atingiu a meta. Sua Classificação é: Excelente ")
    }
//               Calculo de Bonus
    if (Porcentagem < 70) {
        console.log("Infelizmente você não recebe bônus. ")
    }

    else if (Porcentagem >= 70 && Porcentagem <= 99) {
        console.log("Parabéns! Você ganhou um bônus de 5%.")
    }

    else {
        console.log("Parabéns! Você ganhou um bônus de 10%.")
    }
