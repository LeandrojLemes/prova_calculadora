import { soma } from "./soma.js";

window.executarSoma = () => {
    const v1 = parseFloat(document.getElementById('v1').value);
    const v2 = parseFloat(document.getElementById('v2').value);

    const resultado = soma(v1, v2);

    document.getElementById('resultado').innerText = "Resultado: " + resultado;
};
