/* =============================================
   Select Cards Game
   Used for: Ilya Game1, Dasha Game2
   ============================================= */
const SelectCardsGame = (() => {
    /**
     * @param {Object} config
     * @param {string} config.title - Game title
     * @param {string[]} config.correct - Correct items
     * @param {string[]} config.incorrect - Incorrect items
     * @param {Function} config.onComplete - Called when all correct items are selected
     */
    function start(config) {
        const container = document.getElementById('game-container');
        container.innerHTML = '';
        container.classList.remove('hidden');

        // Backdrop
        const backdrop = document.createElement('div');
        backdrop.style.cssText = 'position:absolute;inset:0;background:rgba(42,41,34,0.6);';
        container.appendChild(backdrop);

        // Wrapper
        const wrapper = document.createElement('div');
        wrapper.style.cssText = 'position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;width:100%;max-height:100vh;padding:20px;';
        container.appendChild(wrapper);

        // Title
        if (config.title) {
            const title = document.createElement('h3');
            title.textContent = config.title;
            title.style.cssText = 'color:var(--color-beige);font-size:1.2rem;margin-bottom:16px;text-align:center;';
            wrapper.appendChild(title);
        }

        const grid = document.createElement('div');
        grid.className = 'select-cards-grid';
        wrapper.appendChild(grid);

        const allItems = [...config.correct, ...config.incorrect];
        shuffleArray(allItems);

        let correctCount = 0;
        const totalCorrect = config.correct.length;

        allItems.forEach(item => {
            const card = document.createElement('div');
            card.className = 'select-card';
            card.textContent = item;
            card.addEventListener('click', () => {
                if (card.classList.contains('correct') || card.classList.contains('incorrect')) return;
                if (config.correct.includes(item)) {
                    card.classList.add('correct');
                    correctCount++;
                    flashBorder('green');
                    if (correctCount === totalCorrect) {
                        setTimeout(() => {
                            container.classList.add('hidden');
                            container.innerHTML = '';
                            if (config.onComplete) config.onComplete();
                        }, 600);
                    }
                } else {
                    card.classList.add('incorrect');
                    flashBorder('red');
                }
            });
            grid.appendChild(card);
        });
    }

    return { start };
})();
