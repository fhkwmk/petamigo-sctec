document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. VALIDAÇÃO AVANÇADA DO FORMULÁRIO DE CONTATO
    // ==========================================
    const form = document.getElementById('pet-contact-form');
    const successAlert = document.getElementById('success-alert');

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Impede o envio padrão para validação customizada
        
        let isFormValid = true;

        // Campos para validar
        const nome = document.getElementById('nome');
        const email = document.getElementById('email');
        const mensagem = document.getElementById('mensagem');

        // Validar Nome
        if (nome.value.trim() === '') {
            showError('nome');
            isFormValid = false;
        } else {
            clearError('nome');
        }

        // Validar E-mail com expressão regular coerente
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value.trim())) {
            showError('email');
            isFormValid = false;
        } else {
            clearError('email');
        }

        // Validar Mensagem
        if (mensagem.value.trim() === '') {
            showError('mensagem');
            isFormValid = false;
        } else {
            clearError('mensagem');
        }

        // Se tudo for válido, exibe o sucesso e limpa o formulário
        if (isFormValid) {
            successAlert.style.display = 'block';
            form.reset();
            
            // Oculta o alerta de sucesso após 5 segundos
            setTimeout(() => {
                successAlert.style.display = 'none';
            }, 500);
        }
    });

    function showError(fieldId) {
        const field = document.getElementById(fieldId);
        field.parentElement.classList.add('invalid');
        document.getElementById(`error-${fieldId}`).style.display = 'block';
    }

    function clearError(fieldId) {
        const field = document.getElementById(fieldId);
        field.parentElement.classList.remove('invalid');
        document.getElementById(`error-${fieldId}`).style.display = 'none';
    }

    // Limpar erros em tempo real enquanto o usuário digita
    ['nome', 'email', 'mensagem'].forEach(id => {
        document.getElementById(id).addEventListener('input', () => {
            if (document.getElementById(id).value.trim() !== '') {
                clearError(id);
            }
        });
    });


    // ==========================================
    // 2. INTERATIVIDADE E EASTER EGG (Confetes no Logo)
    //    Mantendo a assinatura técnica lúdica do Fabiano
    // ==========================================
    const logoPet = document.getElementById('logo-pet');

    logoPet.addEventListener('click', () => {
        // Paleta divertida do Pet Shop
        const cores = ['#02c39a', '#00a896', '#ffb703', '#e63946', '#ffffff'];
        for (let i = 0; i < 50; i++) {
            criarConfete(cores);
        }
    });

    function criarConfete(cores) {
        const confete = document.createElement('div');
        confete.style.position = 'fixed';
        confete.style.zIndex = '9999';
        confete.style.width = Math.random() * 12 + 6 + 'px';
        confete.style.height = confete.style.width;
        confete.style.backgroundColor = cores[Math.floor(Math.random() * cores.length)];
        confete.style.left = Math.random() * 100 + 'vw';
        confete.style.top = '-10px';
        confete.style.borderRadius = Math.random() > 0.5 ? '50%' : '20%'; // Círculos e quadradinhos
        document.body.appendChild(confete);

        const animacao = confete.animate([
            { transform: 'translateY(0) rotate(0)', opacity: 1 },
            { transform: `translateY(100vh) rotate(${Math.random() * 720}deg)`, opacity: 0 }
        ], { duration: 2500, easing: 'ease-out' });

        animacao.onfinish = () => confete.remove();
    }
});
