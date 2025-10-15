//document.writeln(document.URL)
//document.writeln(document.charset)

//seleção por nome do elemento

/*let paragrafo1 = document.getElementsByTagName('p')[0];
document.writeln("Conteúdo do primeiro parágrafo: " + paragrafo1.innerHTML);
paragrafo1.style.color = "red";
paragrafo1.style.fontFamily = "Arial";
let body = document.body;
body.style.background = "yellow";*/


// seleção por ID
/*let divisao = document.getElementById('divisao');
// fundo verde, alterar o texto
divisao.style.background = "green"
divisao.innerHTML = "Eu quero muito aprender"*/


//seleção por selector
/*let divisao1 = document.querySelector('div#divisao');
divisao1.style.background = "blue"*/

//let divisao0 = document.querySelector('div.divisao0')
//divisao0.style.background = "red"


let vel  = 50.5

console.log(`Velocidade actual: ${vel}KM/H`);
if(vel > 60){
    console.log("Você passou do limiote de velocidade!!")
}



let pais = "Angolac";

console.log("Vivendo em angola");
if(pais == "Angola"){
    console.log("Você é angolano!")
}else{
    console.log("Você é estrangeiro!")
}


let date = new Date();

let hour = date.getHours();
console.log(`São ${hour} horas`);
if(hour < 12) {
    console.log("Bom dia");
}else if(hour < 18){
    console.log("Boa tarde");
}else {
    console.log("Boa noite");
}