// Manipulador de envio de formulário

function animateCounter(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        
        // Atualiza o elemento com o valor atual
        element.textContent = value.toLocaleString('pt-BR');
        
        if (progress < 1) {
            window.requestAnimationFrame(step);
        } else {
            // Garante que termine com o valor exato
            element.textContent = end.toLocaleString('pt-BR');
        }
    };
    window.requestAnimationFrame(step);
}

// Adicione também uma função para inicializar os contadores quando necessário
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        animateCounter(counter, 0, target, 2000);
    });
}

// Para usar os contadores, você pode chamar initCounters() quando a página carregar
// ou quando os elementos estiverem visíveis
document.addEventListener('DOMContentLoaded', function() {
   
    
    // Inicializar contadores se existirem na página
    if (document.querySelectorAll('.counter').length > 0) {
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.getAttribute('data-target'));
                    animateCounter(counter, 0, target, 2000);
                    observer.unobserve(counter);
                }
            });
        }, { threshold: 0.5 });
        
        document.querySelectorAll('.counter').forEach(counter => {
            observer.observe(counter);
        });
    }
});