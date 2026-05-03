function celebrar() {
    const btn = document.getElementById('btn-concluir');
    
    // Altera o texto do botão
    btn.innerText = "🚀 PRONTO PARA O LANÇAMENTO!";
    btn.style.backgroundColor = "#22c55e"; // Muda para verde
    
    // Feedback simples no console ou alerta
    alert("Parabéns! Seu foguete está pronto. Certifique-se de que todas as conexões de cola de cano estejam secas antes de colocar pressão.");
    
    console.log("Sistema de lançamento inicializado...");
}