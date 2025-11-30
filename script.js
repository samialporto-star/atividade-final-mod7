// Classe Parquimetro (POO)
class Parquimetro {
    constructor(valor) {
        this.valor = valor;
    }

    calcular() {
        if (this.valor < 1) {
            return {
                mensagem: "Valor insuficiente. O mínimo é R$ 1,00.",
                troco: 0
            };
        }

        let tempo = 0;
        let preco = 0;

        // Tabela correta conforme sua especificação:
        // R$ 1,00 → 30 min
        // R$ 1,75 → 60 min
        // R$ 3,00 → 120 min (máximo)

        if (this.valor >= 3.00) {
            tempo = 120;
            preco = 3.00;
        } else if (this.valor >= 1.75) {
            tempo = 60;
            preco = 1.75;
        } else if (this.valor >= 1.00) {
            tempo = 30;
            preco = 1.00;
        }

        const troco = (this.valor - preco).toFixed(2);

        return {
            mensagem: `Tempo adquirido: ${tempo} minutos.`,
            troco: troco > 0 ? troco : 0
        };
    }
}

// Integração com HTML
document.getElementById("btnCalcular").addEventListener("click", () => {
    const valor = parseFloat(document.getElementById("valor").value);

    if (isNaN(valor)) {
        document.getElementById("resultado").textContent = "Digite um valor válido.";
        document.getElementById("troco").textContent = "";
        return;
    }

    const parquimetro = new Parquimetro(valor);
    const resultado = parquimetro.calcular();

    document.getElementById("resultado").textContent = resultado.mensagem;

    if (resultado.troco > 0) {
        document.getElementById("troco").textContent = "Troco: R$ " + resultado.troco;
    } else {
        document.getElementById("troco").textContent = "";
    }
});