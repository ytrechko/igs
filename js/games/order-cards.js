/* =============================================
   Order Cards Game
   Used for: Maxim Game2 (order events)
   ============================================= */
const OrderCardsGame = (() => {
    /**
     * @param {Object} config
     * @param {string} config.title
     * @param {string[]} config.correctOrder - Cards in correct order
     * @param {string[]} config.shuffledCards - Cards to display (will be shuffled)
     * @param {Function} config.onComplete
     */
    function start(config) {
        const container = document.getElementById('game-container');
        container.innerHTML = '';
        container.classList.remove('hidden');

        // Backdrop
        const backdrop = document.createElement('div');
        backdrop.style.cssText = 'position:absolute;inset:0;background:rgba(42,41,34,0.7);';
        container.appendChild(backdrop);

        // Wrapper
        const wrapper = document.createElement('div');
        wrapper.style.cssText = 'position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;width:100%;height:100%;padding:16px;overflow-y:auto;';
        container.appendChild(wrapper);

        // Title
        if (config.title) {
            const title = document.createElement('h3');
            title.textContent = config.title;
            title.style.cssText = 'color:var(--color-beige);font-size:1.15rem;margin-bottom:12px;text-align:center;';
            wrapper.appendChild(title);
        }

        const gameArea = document.createElement('div');
        gameArea.style.cssText = 'display:flex;gap:24px;align-items:flex-start;width:90%;max-width:900px;justify-content:center;';
        wrapper.appendChild(gameArea);

        // Slots column
        const slotsCol = document.createElement('div');
        slotsCol.className = 'order-game-container';
        gameArea.appendChild(slotsCol);

        const correctOrder = config.correctOrder;
        let placedCount = 0;

        correctOrder.forEach((_, idx) => {
            const slot = document.createElement('div');
            slot.className = 'order-slot';

            const num = document.createElement('span');
            num.className = 'order-number';
            num.textContent = (idx + 1) + '.';
            slot.appendChild(num);

            const dropZone = document.createElement('div');
            dropZone.className = 'order-drop-zone';
            dropZone.dataset.index = idx;
            slot.appendChild(dropZone);

            dropZone.addEventListener('dragover', e => {
                e.preventDefault();
                if (!dropZone.classList.contains('filled')) {
                    dropZone.classList.add('drag-over');
                }
            });

            dropZone.addEventListener('dragleave', () => {
                dropZone.classList.remove('drag-over');
            });

            dropZone.addEventListener('drop', e => {
                e.preventDefault();
                dropZone.classList.remove('drag-over');
                if (dropZone.classList.contains('filled')) return;

                const cardText = e.dataTransfer.getData('text/plain');
                if (cardText === correctOrder[idx]) {
                    // Correct placement
                    dropZone.classList.add('filled');
                    dropZone.textContent = cardText;
                    dropZone.style.color = 'var(--color-black)';
                    dropZone.style.fontWeight = '500';
                    dropZone.style.padding = '10px 14px';

                    // Remove from source
                    const sourceCard = cardsSource.querySelector(`[data-text="${CSS.escape(cardText)}"]`);
                    if (sourceCard) sourceCard.remove();

                    flashBorder('green');
                    placedCount++;
                    if (placedCount === correctOrder.length) {
                        setTimeout(() => {
                            container.classList.add('hidden');
                            container.innerHTML = '';
                            if (config.onComplete) config.onComplete();
                        }, 800);
                    }
                } else {
                    flashBorder('red');
                }
            });

            slotsCol.appendChild(slot);
        });

        // Source cards
        const cardsSource = document.createElement('div');
        cardsSource.className = 'order-cards-source';
        cardsSource.style.cssText = 'flex-direction:column;min-width:220px;max-height:80vh;overflow-y:auto;';
        gameArea.appendChild(cardsSource);

        const cards = [...config.shuffledCards];
        shuffleArray(cards);

        cards.forEach(text => {
            const card = document.createElement('div');
            card.className = 'order-card';
            card.textContent = text;
            card.draggable = true;
            card.dataset.text = text;

            card.addEventListener('dragstart', e => {
                e.dataTransfer.setData('text/plain', text);
                card.style.opacity = '0.5';
            });
            card.addEventListener('dragend', () => {
                card.style.opacity = '1';
            });

            cardsSource.appendChild(card);
        });
    }

    return { start };
})();
