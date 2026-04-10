document.addEventListener('DOMContentLoaded', () => {
    
    // --- Lógica do Elenco (Filtros) ---
    const filterButtons = document.querySelectorAll('.filter');
    const playerCards = document.querySelectorAll('.player-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            // Show/Hide cards
            playerCards.forEach(card => {
                if (filterValue === 'todos' || card.getAttribute('data-position') === filterValue) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // --- Lógica das Tabs (Jogos) ---
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
        });
    });

    // --- Lógica Tickets ---
    const tickets = document.querySelectorAll('.ticket-card');
    tickets.forEach(ticket => {
        ticket.addEventListener('click', () => {
            tickets.forEach(t => t.classList.remove('active'));
            ticket.classList.add('active');
        });
    });

    // --- Formulário (Prevenção de Recarregamento) ---
    const form = document.querySelector('form');
    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Mensagem enviada com sucesso! Forza Inter!');
            form.reset();
        });
    }
});