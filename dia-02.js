const metaDoDia = 500;
const pecasFeitas = 387;

if (pecasFeitas >= metaDoDia) {
    console.log("Meta batida!");
} else {
    console.log(`Faltam ${metaDoDia - pecasFeitas} peças para a meta`);
}

const percentual = pecasFeitas / metaDoDia * 100;

if (percentual >= 100) {
    console.log("Meta batida");
} else if (percentual >= 80) {
    console.log(`Quase lá: ${percentual.toFixed(1)}% da meta`);
} else {
    console.log(`Ritmo abaixo: ${percentual.toFixed(1)}% da meta`);
}

const numero = 388;

if (numero % 2 === 0) {
    console.log(`${numero} É par`);
} else {
    console.log(`${numero} É impar`);
}

const precoCorte = 40;
const precoBarba = 30;
const fezCorte = true;
const fezBarba = true;
const combo = (precoCorte + precoBarba) * 0.9;

if (fezCorte && fezBarba) {
    console.log(`R$ ${combo}`);
} else {
    console.log(`R$ ${precoCorte + precoBarba}`);
}

const servico = 60;
const pagou = 100;

if (pagou >= servico) {
    console.log(`Troco de R$${pagou - servico}`);
} else {
    console.log(`Falta R$${servico - pagou}`);
}

const meta = (500 / 8);
const ritmo = (387 / 6);

if (ritmo >= meta) {
    console.log("Está na média!");
} else {
    console.log("Produção Abaixo da média!!!");
}