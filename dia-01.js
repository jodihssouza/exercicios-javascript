console.log("Semana 2 começou!");

const nome = "Jodih";
let pecasLavadasHoje = 0;
const metaDoDia = 500;

pecasLavadasHoje += 120;
pecasLavadasHoje += 180;

const metaBatida = pecasLavadasHoje >= metaDoDia;

console.log(nome, typeof nome);
console.log(pecasLavadasHoje, typeof pecasLavadasHoje);
console.log(metaBatida, typeof metaBatida);
console.log(`Produção: ${pecasLavadasHoje} de ${metaDoDia} peças`);

const barbearia = "Navalha & Estilo";
const corte = 40;
const barba = 30;
const combo = (corte + barba) * 0.9;
console.log(`Total do combo: R$ ${combo}`);

const pagou = 100;
const preco = 60;
const troco = (pagou - preco);
console.log(`Troco: R$ ${troco}`);

const pecas = 480;
const tempo = 8;
const pecasPorHora = pecas / tempo;
console.log(`Peças Lavadas por hora: ${pecasPorHora}`);

const meta = 500;
const feitas = 387;
const faltam = (meta - feitas);
const porcentagem = (feitas / meta * 100);
console.log(`Faltam: ${faltam} (${porcentagem}% da meta)`);

const numero = 387;
const ehPar = numero % 2 === 0;
console.log(`${numero} é par? ${ehPar}`);