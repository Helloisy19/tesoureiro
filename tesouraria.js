async function carregarDados() {
    try {
        const respostaEntradas = await fetch('https://tesoureiroback-1.onrender.com/tesouraria/entradas');
        if(!respostaEntradas.ok){
            throw new Error('Erro ao carregar entradas');
        }
        const entradas = await respostaEntradas.json();
        const TotalEntradas = entradas.reduce((total,entrada) => {return total + Number(entrada.valor || 0)}, 0);

        const respostaDespesas = await fetch('https://tesoureiroback-1.onrender.com/tesouraria/despesas');
        const despesas = await respostaDespesas.json();
        const TotalDespesas = despesas.reduce((total, despesa) => {return total + Number(despesa.valor || 0)}, 0);

        const respostaSaldo = await fetch('https://tesoureiroback-1.onrender.com/tesouraria/saldo');
        const saldo = Number(await respostaSaldo.json());

        const moeda = (valor) => { return valor.toLocaleString('pt-BR',{ style:'currency', currency:'BRL' }) };
        document.getElementById("tE").textContent = moeda(TotalEntradas);
        document.getElementById("tD").textContent = moeda(TotalDespesas);
        document.getElementById("sA").textContent = moeda(saldo);
    } catch (error) {
        console.error('Erro ao carregar dados financeiros:', error);
    }
}
document.addEventListener('DOMContentLoaded', () => {
    carregarDados();

    const entrada = document.querySelector(".entrada");
    if (entrada) {
        entrada.addEventListener("click", function() {
            window.location.href = "https://helloisy19.github.io/entradas/";
        });
    }

    const despesa = document.querySelector(".despesa");
    if (despesa) {
        despesa.addEventListener("click", function() {
            window.location.href = "https://helloisy19.github.io/despesas/";
        });
    }
});

