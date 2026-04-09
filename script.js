let nome = "";
let preco = 0;
let quantidade = 0;
let pagamento = "";
let total = 0;

let areaParcelas = document.getElementById("areaParcelas");

function mudarPagamento(tipo) {
    if (tipo === "credito") {
        areaParcelas.innerHTML = `
            <label>Parcelas:</label>
            <select id="parcelas">
                ${gerarParcelas()}
            </select>
        `;
    } else {
        areaParcelas.innerHTML = "";
    }
}

function gerarParcelas() {
    let opcoes = "";
    for (let i = 1; i <= 12; i++) {
        opcoes += `<option value="${i}">${i}x</option>`;
    }
    return opcoes;
}

function adicionar() {
    let produtoSelecionado = document.querySelector('input[name="produto"]:checked');
    quantidade = parseInt(document.getElementById("quantidade").value);
    pagamento = document.getElementById("pagamento").value;

    if (!produtoSelecionado || !quantidade || pagamento === "") {
        alert("Preencha todos os campos!");
        return;
    }

    let produto = produtoSelecionado.value;

    switch (produto) {
        case "steel":
            preco = 50;
            nome = "Steel Ball";
            break;

        case "esqueiro":
            preco = 80;
            nome = "Esqueiro do Polpo";
            break;

        case "mascara":
            preco = 100;
            nome = "Máscara Vampírica";
            break;

        case "flecha":
            preco = 120;
            nome = "Flecha Misteriosa";
            break;

        case "requiem":
            preco = 150;
            nome = "Flecha Misteriosa Requiem";
            break;
    }

    total = preco * quantidade;

    if (pagamento == "0.1") {
        total = total - (total * 0.1);
    }

    document.getElementById("lista").innerHTML = `Pedido feito com sucesso!`;
    document.getElementById("total").innerHTML = "";
}

function finalizar() {
    let infoPagamento = pagamento;

    if (pagamento === "credito") {
        let parcelas = document.getElementById("parcelas");

        if (parcelas) {
            let qtd = parcelas.value;
            let valorParcela = total / qtd;

            infoPagamento = `Crédito - ${qtd}x de R$ ${valorParcela.toFixed(2)}`;
        }
    } else if (pagamento === "debito") {
        infoPagamento = "Débito à vista";
    } else if (pagamento == "0.1") {
        infoPagamento = "Pix (10% desconto)";
    }

    document.getElementById("lista").innerHTML =
        `<strong>Itens:</strong><br>
         Nome: ${nome}<br>
         Preço: R$ ${preco}<br>
         Quantidade: ${quantidade}<br>
         Forma de Pagamento: ${infoPagamento}`;

    document.getElementById("total").innerHTML =
        `<strong>Preço Final:</strong> R$ ${total.toFixed(2)}`;
}