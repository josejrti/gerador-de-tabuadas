const elementInputNumber = document.getElementById("number");
const elementInputInicio = document.getElementById("inicio");
const elementInputFinal = document.getElementById("final");
const elementInputAdicao = document.getElementById("adicao");
const elementInputSubtracao = document.getElementById("subtracao");
const elementInputMultiplicacao = document.getElementById("multiplicacao");
const elementInputDivisao = document.getElementById("divisao");
const elementButton = document.getElementById("btn-gerar");
const elementResult = document.getElementById("result");

const gerarTabuada = () => {
    const numero = Number(elementInputNumber.value);
    const inicio = Number(elementInputInicio.value);
    const final = Number(elementInputFinal.value);
    elementResult.innerHTML = "";

    if (elementInputNumber.value === "" || elementInputInicio.value === "" || elementInputFinal.value === ""){
        elementResult.innerHTML = "<p>Informe o número da tabuada, o inicio e o final.</p>"
        return;
    }

    if (elementInputAdicao.checked === false && elementInputSubtracao.checked === false &&
        elementInputMultiplicacao.checked === false && elementInputDivisao.checked === false)
        {
            elementResult.innerHTML = "<p>Informe ao menos uma operação.</p>";
            return;
    }

    let cont = inicio;
    if (elementInputAdicao.checked === true) {
        elementResult.innerHTML += `<p>Tabuada de Adição do número ${numero} - de ${inicio} até ${final}.</p>`;
        while (cont <= final) {
            const resultado = numero + cont;
            const tabuada = `<p>${numero} + ${cont} = ${resultado}</p>`;
            elementResult.innerHTML += `${tabuada}`;
            cont++
        }
        cont = inicio;
    }
    if (elementInputSubtracao.checked === true) {
        elementResult.innerHTML += `<p>Tabuada de Subtração do número ${numero} - de ${inicio} até ${final}.</p>`;
        while (cont <= final) {
            const resultado = cont - numero;
            const tabuada = `<p>${cont} - ${numero} = ${resultado}</p>`;
            elementResult.innerHTML += `${tabuada}`;
            cont++
        }
        cont = inicio;
    }
    if (elementInputMultiplicacao.checked === true) {
        elementResult.innerHTML += `<p>Tabuada de Multiplicação do número ${numero} - de ${inicio} até ${final}.</p>`;
        while (cont <= final) {
            const resultado = numero * cont;
            const tabuada = `<p>${numero} x ${cont} = ${resultado}</p>`;
            elementResult.innerHTML += `${tabuada}`;
            cont++
        }
        cont = inicio;
    }
    if (elementInputDivisao.checked === true) {
        if (numero === 0) {
            elementResult.innerHTML += `<p>A tabuada de divisão não pode ser gerada, pois não existe tabuada de divisão por zero. Tente outro número.</p>`;
            return;
        } else {
            elementResult.innerHTML += `<p>Tabuada de Divisão do número ${numero} - de ${inicio} até ${final}.</p>`;
            while (cont <= final) {
                const resultado = cont / numero;
                const tabuada = `<p>${cont} / ${numero} = ${resultado}</p>`;
                elementResult.innerHTML += `${tabuada}`;
                cont++
            }
            cont = inicio;
        }
    }
};

elementButton.addEventListener("click", gerarTabuada);