let prompt = require('prompt-sync')();

console.log("\n--------- Seja bem-vindo à {NAJUDOG'S} 🌭 ---------\n")

console.log("\n--------- 💲 CADASTRO DE PREÇO 💲 ---------\n")

let pao = parseFloat(prompt("Digite o preço do pão: R$"));
let salsicha = parseFloat(prompt("Digite o preço da salsicha: R$"));
let pureDeBatata = parseFloat(prompt("Digite o preço do purê de batata: R$"));
let queijo = parseFloat(prompt("Digite o preço do queijo: R$"));
let bacon = parseFloat(prompt("Digite o preço do bacon: R$"));
console.log("");

let porcentagem_lucro = parseFloat(prompt("▶ Digite a porcentagem de lucro desejada: "));
let porcentagem_visual = porcentagem_lucro;
porcentagem_lucro = porcentagem_lucro / 100

let precoFinalPao = pao + (pao * porcentagem_lucro);
let precoFinalSalsicha = salsicha + (salsicha * porcentagem_lucro);
let precoFinalPureDeBatata = pureDeBatata + (pureDeBatata * porcentagem_lucro);
let precoFinalQueijo = queijo + (queijo * porcentagem_lucro);
let precoFinalBacon = bacon + (bacon * porcentagem_lucro);

console.log("\n--------- PREÇO FINAL COM LUCRO DE " + porcentagem_visual + "% ----------");
console.log("Preço final do pão: R$" + precoFinalPao.toFixed(2));
console.log("Preço final da salsicha: R$" + precoFinalSalsicha.toFixed(2));
console.log("Preço final do purê de batata: R$" + precoFinalPureDeBatata.toFixed(2));
console.log("Preço final do queijo: R$" + precoFinalQueijo.toFixed(2));
console.log("Preço final do bacon: R$" + precoFinalBacon.toFixed(2));

console.log("\n------------------------------------------------------------")

console.log("\n--------- 🛒 OPÇÕES DE CACHORRO-QUENTE 🛒 ---------\n")

console.log("1. CACHORRO-QUENTE COM PURÊ ")
console.log("   * Ingredientes:")
console.log("-> Pão")
console.log("-> 1 purê de batata")
console.log("-> 1 bacon")
console.log("-> 1 salsicha")

let preco_custo1 = pao + pureDeBatata + bacon + salsicha;
console.log(" \n* Preço de custo: R$" + preco_custo1.toFixed(2));

let preco_venda1 = preco_custo1 + (preco_custo1 * porcentagem_lucro);
console.log("   * Preço de venda: R$" + preco_venda1.toFixed(2));


console.log("\n\n\n2. CACHORRO-QUENTE CREMOSO ")
console.log("   * Ingredientes:")
console.log("-> Pão")
console.log("-> 2 salsichas")
console.log("-> 1 queijo")

let preco_custo2 = pao + (salsicha * 2) + queijo;
console.log(" \n* Preço de custo: R$" + preco_custo2.toFixed(2));

let preco_venda2 = preco_custo2 + (preco_custo2 * porcentagem_lucro);
console.log("   * Preço de venda: R$" + preco_venda2.toFixed(2));


console.log("\n\n\n3. CACHORRO-QUENTE ESPECIAL ")
console.log("   * Ingredientes:")
console.log("-> Pão")
console.log("-> 1 salsicha")
console.log("-> 1 purê de batata")
console.log("-> 1 queijo")
console.log("-> 1 bacon")

let preco_custo3 = pao + salsicha + pureDeBatata + queijo + bacon;
console.log(" \n* Preço de custo: R$" + preco_custo3.toFixed(2));

let preco_venda3 = preco_custo3 + (preco_custo3 * porcentagem_lucro);
console.log("   * Preço de venda: R$" + preco_venda3.toFixed(2));

console.log("\n------------------------------------------------------------\n")

console.log("--------- COMBO ---------\n")

console.log(" * 1 Cachorro-quente com purê")
console.log(" * 1 Cachorro-quente cremoso")
console.log(" * 1 Cachorro-quente especial")

let preco_custo_combo = preco_custo1 + preco_custo2 + preco_custo3;
console.log(" \n* Preço de custo do combo: R$" + preco_custo_combo.toFixed(2));

let preco_venda_combo = preco_custo_combo + (preco_custo_combo * porcentagem_lucro);
console.log("   * Preço de venda do combo: R$" + preco_venda_combo.toFixed(2));

console.log("\n------------------------------------------------------------\n")

console.log("▶ A porcentagem de lucro desejada foi de " + porcentagem_visual + "%.\n")