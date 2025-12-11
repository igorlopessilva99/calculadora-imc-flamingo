const inputPeso = document.querySelector("#peso")
const inputAltura = document.querySelector("#altura")
const btnCalcular = document.querySelector("#btn-calcular")
const divResultado = document.querySelector("#resultado")
const textoIMC = document.querySelector("#valor-imc")
const textoClassificacao = document.querySelector("#classificacao")

const calcularImc = () => {
    const peso = parseFloat(inputPeso.value.replace(',', '.'))
    const altura = parseFloat(inputAltura.value.replace(',', '.'))

    if (!peso || !altura) {
        alert("Por favor, preencha peso e altura corretamente")
        return
    }

    const imc = peso / (altura * altura)

    mostrarResultado(imc)
}

const mostrarResultado = (imc) => {
    const imcFormatado = imc.toFixed(2)
    let classificacao = ''
    let classeCor = ''

    if (imc < 18.5) {
        classificacao = 'Abaixo do peso'
        classeCor = 'status-abaixo'
    } else if (imc < 24.9) {
        classificacao = 'Peso ideal'
        classeCor = 'status-normal'
    } else if (imc < 29.9) {
        classificacao = 'Sobrepeso'
        classeCor = 'status-sobrepeso'
    } else if (imc < 39.9) {
        classificacao = 'Obesidade'
        classeCor = 'status-obesidade'
    } else {
        classificacao = 'Obesidade Grave'
        classeCor = 'status-obesidade'
    }

    textoIMC.innerText = imcFormatado
    textoClassificacao.innerText = classificacao

    textoClassificacao.className = 'badge'
    textoClassificacao.classList.add(classeCor)

    divResultado.classList.add('visible')
}

btnCalcular.addEventListener("click", calcularImc)