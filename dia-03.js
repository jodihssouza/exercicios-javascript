const metaDoDia = 500;
const pecasPorHora = 63;
let total = 0;

for (let hora = 1; hora <= 8; hora++) {
    total += pecasPorHora;
    console.log(`Hora ${hora}: ${total} peças acumuladas`);
}

console.log(`Fim do turno: ${total} peças (meta: ${metaDoDia})`);

let pecasFeitas = 387;
let horasExtras = 0;

while (pecasFeitas < metaDoDia) {
    pecasFeitas += pecasPorHora;
    horasExtras++;
}

console.log(`Meta batida em ${horasExtras} hora(s): ${pecasFeitas} peças`);

for (let numero = 1; numero <= 20; numero++) {
    if (numero %2 === 0) {
        console.log(numero);
    }
}


const combo = 63;
let caixa = 0;

for (let cliente = 1; cliente <= 5; cliente++) {
    caixa += combo;
}

console.log(`Faturamento do dia: R$ ${caixa}`);

let dinheiro = 0;
let semanas = 0;

while (dinheiro < 600) {
    dinheiro += 50;
    semanas++;
}

console.log(`Juntou R$${dinheiro} em ${semanas} semanas.`);

let totalDesafio = 0;
let jaAvisou = false;

for (let hora = 1; hora <= 8; hora++) {
    totalDesafio += 80;
    console.log(`Hora ${hora}: ${totalDesafio} peças`);

    if (totalDesafio > metaDoDia && jaAvisou === false) {
        console.log(`Meta batida na hora ${hora}`);
        jaAvisou = true;
    }
}