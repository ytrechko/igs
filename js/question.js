/* =============================================
   Question Component
   ============================================= */
const Question = (() => {
    /**
     * Show a question overlay.
     * @param {Object} config
     * @param {string} config.question - Question text
     * @param {string[]} config.answers - Array of answer strings
     * @param {string} config.correct - The correct answer string
     * @param {Function} config.onComplete - Callback when user answers correctly
     * @param {boolean} [config.center=false] - Show in center vs with backdrop
     */
    function show(config) {
        const overlay = document.getElementById('question-overlay');
        const qText = document.getElementById('question-text');
        const answersContainer = document.getElementById('question-answers');

        qText.textContent = config.question;
        answersContainer.innerHTML = '';

        config.answers.forEach(ans => {
            const card = document.createElement('div');
            card.className = 'answer-card';
            card.textContent = ans;
            card.addEventListener('click', () => {
                if (card.classList.contains('correct') || card.classList.contains('incorrect')) return;
                if (ans === config.correct) {
                    card.classList.add('correct');
                    // Allow moving forward after a short delay
                    setTimeout(() => {
                        overlay.classList.add('hidden');
                        if (config.onComplete) config.onComplete();
                    }, 800);
                } else {
                    card.classList.add('incorrect');
                }
            });
            answersContainer.appendChild(card);
        });

        overlay.classList.remove('hidden');
    }

    function hide() {
        document.getElementById('question-overlay').classList.add('hidden');
    }

    return { show, hide };
})();
