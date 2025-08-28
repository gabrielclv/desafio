console.log("Bem Vindo a Lanchonete!")

let readline = require('readline-sync')

let nome = readline.question("Digite o seu nome: \n")

let cardapio = ["Hambúrguer - 15 reais", "sorvete - 20 reais", "nuggets - 20 reais", "polvo - 30 reais"]
console.log(`Olá ${nome} aqui está o nosso cardapio! \n ${cardapio}`)

let pedido = readline.question(`${nome} qual o seu pedido? `)


switch(pedido){
    case "Hambúrguer":
        console.log(`${nome} Será 15 reais`);
        break;
    case "sorvete":
        console.log(`${nome} Será 20 reais`);
        break;
    case "nuggets":
        console.log(`${nome} Será 20 reais`);
        break;
    case "polvo":
        console.log(`${nome} Será 30 reais`);
        break;
    default:
        console.log(`${nome}, Desculpe tente de novo`);    
}

