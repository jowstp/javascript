// 1. Concatene duas strings de texto.
let string1 = "Olá, "
let string2 = "mundo"
let somaTudo = string1 + string2

console.log(somaTudo)
// 2. Mostre o comprimento de uma string de texto.
console.log(somaTudo.length)
// 3. Mostre o primeiro e o último caractere de uma string.
console.log(somaTudo[0], somaTudo[somaTudo.length - 1])
// 4. Converta uma string para letras maiúsculas e minúsculas.
let texts = `~~~~~~~~~~~~~~
${somaTudo.toUpperCase()}
${somaTudo.toLowerCase()}`
// 5. Crie uma string de texto em várias linhas.
console.log(texts)
// 6. Interpole o valor de uma variável em uma string.
let nome = "Alice"
console.log(`oi, como voce esta, ${nome}?`)
// 7. Substitua todos os espaços em branco de uma string por hífens.
let frase = "oi, como voce esta, " + nome
console.log(frase.replaceAll(" ", "-"))
// 8. Verifique se uma string contém uma palavra específica.
console.log(frase.includes("voce"))
// 9. Verifique se duas strings são iguais.
let primeiro = "banana"
let segundo = "banana"
console.log(primeiro === segundo)
// 10. Verifique se duas strings possuem o mesmo comprimento.
let primeiro1 = "banana"
let segundo2 = "laranja"
console.log(primeiro1.length === segundo2.length)