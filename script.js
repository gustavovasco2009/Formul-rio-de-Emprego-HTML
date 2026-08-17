
/* let idade = 69;

if(idade <=11){
    console.log("Criança")
} else if (idade >=12 && idade <17) {
    console.log("Adolescente")
} else if (idade >=18 && idade <67){
    console.log("Adulto")
} else{
    console.log("Idoso")
}
*/
let logado = true;
let administrador = true;

if(logado){
    console.log("Usuário logado!!!")

    if(administrador){
        console.log("Acesso ao painel de ADMIN");
    }
    else {
        console.log("Acesso ao painel comum!!!");
    }
} else {
    console.log("Usuário deslogado.");
}
