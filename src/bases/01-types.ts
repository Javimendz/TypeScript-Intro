
export const name = 'javier';
export const edad = '10000'
 let  isValid = false;

export const templateString = `
multilinea
puedo tener
" dboles comillas
' simples
inyectar valores ${name}
expresiones ${1 + 1}
numeros: ${edad}
booleanos ${isValid}

`

console.log(templateString);
