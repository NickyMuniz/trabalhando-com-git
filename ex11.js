const readline = require("readline-sync")
 let TamanhoArquivo = 20
 let NumeroBaixado = readline.questionFloat("Quantos GB ja foram baixados?")
 let diferenca = NumeroBaixado / TamanhoArquivo * 100

 console.log("------ Resulado ------")
 console.log(`Foi baixado ${diferenca}% do arquivo`)