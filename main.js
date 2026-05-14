const peso = document.getElementById('peso')
const altura = document.getElementById('altura')
const botao = document.getElementById('btn-calcular')
const feedback = document.getElementById('resultado')
const tabela = document.getElementById('tabela')

botao.addEventListener('click', function(event){
    const valorPeso = Number(peso.value)
    const valorAltura = Number(altura.value)

    if(!valorPeso || !valorAltura) {
        feedback.textContent = 'Insira um valor'
        return
    }
    
    if (valorPeso <= 0 || valorAltura <= 0) {
        feedback.textContent = 'valor incorreto'
        return
    }

    const resultadoFinal = valorPeso / (valorAltura * valorAltura)

    
    if (resultadoFinal < 18.5) {
        tabela.textContent = 'magreza'
    }

    else if (resultadoFinal >= 18.5 && resultadoFinal < 25) {
        tabela.textContent = 'normal'
    }

    else if (resultadoFinal >= 25 && resultadoFinal < 30) {
        tabela.textContent = 'sobrepeso'
    }

    else if (resultadoFinal >= 30 && resultadoFinal < 40) {
        tabela.textContent = 'obesidade'
    }

    else {
        tabela.textContent = 'obesidade grave'
    }

    feedback.textContent = resultadoFinal.toFixed(2)
})