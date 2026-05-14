document.addEventListener('DOMContentLoaded', () => {
    const botaoRedirecionar = document.getElementById('btnSaibaMais');

    botaoRedirecionar.addEventListener('click', () => {
        // Link direto para a página do Programa da Maturidade na FMP
        const url = "https://fmpsc.edu.br/maturidade/";
        
        // Abre em uma nova aba
        window.open(url, '_blank');
    });
});