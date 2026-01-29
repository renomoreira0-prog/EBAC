function calcularImc(){
    let valorPeso = Number(document.getElementById("peso").value)
    let valorAltura = Number(document.getElementById("altura").value)

    let valorImc = valorPeso / (valorAltura * valorAltura)
    if(valorImc<18.5){
        document.getElementById("classificação").textContent = "VOCÊ ESTÁ ABAIXO DO PESO"
    }
    
    if(valorImc>25){
        document.getElementById("classificação").textContent = "VOCÊ ESTÁ ACIMA DO PESO"
    }

    if(valorImc>=18.5 && valorImc<=24.9){
        document.getElementById("classificação").textContent = "VOCÊ ESTÁ COM O PESO IDEAL"
    }


    document.getElementById("resultado").textContent = "O seu IMC é: " + valorImc.toFixed(2)
}