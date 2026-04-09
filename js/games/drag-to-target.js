/* =============================================
   Drag to Target Game
   Used for: Maxim Game1 (backpack), Ilya Game2 (boxes)
   ============================================= */
const DragToTargetGame = (() => {
    /**
     * Maxim Backpack Game — drag image items to the red bag (left side).
     * Items placed on the carpet on the right side, scattered.
     */
    function startBackpack(config) {
        const container = document.getElementById('game-container');
        container.innerHTML = '';
        container.classList.remove('hidden');

        const layout = document.createElement('div');
        layout.className = 'drag-game-layout';
        container.appendChild(layout);

        // Background
        if (config.backgroundImg) {
            const bg = document.createElement('img');
            bg.src = config.backgroundImg;
            bg.style.cssText = 'position:absolute;width:100%;height:100%;object-fit:contain;z-index:0;';
            layout.appendChild(bg);
        }

        // Drop target — the red bag area (LEFT side of the image)
        const target = document.createElement('div');
        target.className = 'drag-target';
        target.style.cssText = 'left:5%;top:25%;width:22%;height:55%;border:3px dashed rgba(238,217,196,0.5);border-radius:16px;';
        layout.appendChild(target);

        // Target label
        const label = document.createElement('div');
        label.textContent = '🎒 Сюда!';
        label.style.cssText = 'position:absolute;bottom:10px;left:50%;transform:translateX(-50%);color:var(--color-beige);font-size:1.1rem;font-weight:600;text-shadow:0 1px 4px rgba(0,0,0,0.5);';
        target.appendChild(label);

        // Items area (RIGHT side — on the carpet, scattered)
        const itemsArea = document.createElement('div');
        itemsArea.className = 'drag-items-area';
        itemsArea.style.cssText = 'right:5%;top:20%;width:45%;height:65%;position:absolute;display:flex;flex-wrap:wrap;gap:16px;padding:16px;z-index:5;justify-content:center;align-content:center;';
        layout.appendChild(itemsArea);

        const allItems = [...config.correctItems.map(i => ({ ...i, isCorrect: true })),
        ...config.incorrectItems.map(i => ({ ...i, isCorrect: false }))];
        shuffleArray(allItems);

        let correctPlaced = 0;
        const totalCorrect = config.correctItems.length;

        allItems.forEach(item => {
            const el = document.createElement('div');
            el.className = 'drag-item';
            el.draggable = true;
            // Slight random rotation for scattered look
            const rotation = (Math.random() - 0.5) * 16;
            el.style.transform = `rotate(${rotation}deg)`;
            const img = document.createElement('img');
            img.src = item.img;
            img.alt = item.name;
            el.appendChild(img);

            el.addEventListener('dragstart', e => {
                e.dataTransfer.setData('text/plain', JSON.stringify(item));
                el.style.opacity = '0.5';
            });
            el.addEventListener('dragend', () => {
                el.style.opacity = '1';
            });

            itemsArea.appendChild(el);
        });

        target.addEventListener('dragover', e => {
            e.preventDefault();
            target.style.borderColor = 'var(--color-beige)';
            target.style.background = 'rgba(238,217,196,0.15)';
        });

        target.addEventListener('dragleave', () => {
            target.style.borderColor = 'rgba(238,217,196,0.5)';
            target.style.background = 'transparent';
        });

        target.addEventListener('drop', e => {
            e.preventDefault();
            target.style.borderColor = 'rgba(238,217,196,0.5)';
            target.style.background = 'transparent';

            const data = JSON.parse(e.dataTransfer.getData('text/plain'));
            const draggedEl = [...itemsArea.querySelectorAll('.drag-item')].find(el => {
                return el.querySelector('img').alt === data.name;
            });

            if (data.isCorrect) {
                flashBorder('green');
                if (draggedEl) {
                    draggedEl.style.opacity = '0';
                    draggedEl.style.pointerEvents = 'none';
                    setTimeout(() => draggedEl.remove(), 300);
                }
                correctPlaced++;
                if (correctPlaced === totalCorrect) {
                    setTimeout(() => {
                        container.classList.add('hidden');
                        container.innerHTML = '';
                        if (config.onComplete) config.onComplete();
                    }, 600);
                }
            } else {
                flashBorder('red');
                if (draggedEl) {
                    draggedEl.style.opacity = '1';
                }
            }
        });
    }

    /**
     * Ilya Box Game — drag cards to two boxes.
     * Fixed: uses data-index instead of data-item to avoid CSS.escape issues.
     * Boxes have labels on them.
     */
    function startBoxes(config) {
        const container = document.getElementById('game-container');
        container.innerHTML = '';
        container.classList.remove('hidden');

        // Backdrop
        const backdrop = document.createElement('div');
        backdrop.style.cssText = 'position:absolute;inset:0;background:rgba(42,41,34,0.7);';
        container.appendChild(backdrop);

        const layout = document.createElement('div');
        layout.className = 'box-game-layout';
        layout.style.position = 'relative';
        layout.style.zIndex = '1';
        container.appendChild(layout);

        // Title
        if (config.title) {
            const title = document.createElement('h3');
            title.textContent = config.title;
            title.style.cssText = 'color:var(--color-beige);font-size:1.15rem;text-align:center;position:absolute;top:1%;width:100%;z-index:6;';
            layout.appendChild(title);
        }

        // Cards area
        const cardsArea = document.createElement('div');
        cardsArea.className = 'box-game-cards';
        layout.appendChild(cardsArea);

        const allItems = [...config.leftBox.items, ...config.rightBox.items];
        shuffleArray(allItems);
        let remaining = allItems.length;

        // Use index-based identification to avoid CSS.escape issues
        const cardElements = [];
        allItems.forEach((item, idx) => {
            const card = document.createElement('div');
            card.className = 'box-card';
            card.textContent = item;
            card.draggable = true;
            card.dataset.idx = idx;
            card._itemText = item;

            card.addEventListener('dragstart', e => {
                e.dataTransfer.setData('text/plain', String(idx));
                card.style.opacity = '0.5';
            });
            card.addEventListener('dragend', () => {
                if (!card.classList.contains('removed')) card.style.opacity = '1';
            });
            cardsArea.appendChild(card);
            cardElements.push(card);
        });

        // Boxes
        const boxesRow = document.createElement('div');
        boxesRow.className = 'drop-boxes';
        layout.appendChild(boxesRow);

        [config.leftBox, config.rightBox].forEach(boxConfig => {
            const box = document.createElement('div');
            box.className = 'drop-box';

            // Label ON TOP of the box
            const lbl = document.createElement('div');
            lbl.className = 'box-label';
            lbl.textContent = boxConfig.label;
            box.appendChild(lbl);

            const img = document.createElement('img');
            img.src = config.boxImage;
            img.className = 'box-image';
            box.appendChild(img);

            const zone = document.createElement('div');
            zone.className = 'box-drop-zone';
            box.appendChild(zone);

            // Make the entire box area (image + zone + label) a drop target
            const dropHandler = e => {
                e.preventDefault();
                zone.classList.remove('drag-over');
                const cardIdx = parseInt(e.dataTransfer.getData('text/plain'));
                const draggedCard = cardElements[cardIdx];
                if (!draggedCard) return;
                const itemText = draggedCard._itemText;

                if (boxConfig.items.includes(itemText)) {
                    flashBorder('green');
                    draggedCard.classList.add('removed');
                    remaining--;
                    if (remaining === 0) {
                        setTimeout(() => {
                            container.classList.add('hidden');
                            container.innerHTML = '';
                            if (config.onComplete) config.onComplete();
                        }, 600);
                    }
                } else {
                    flashBorder('red');
                    draggedCard.style.opacity = '1';
                }
            };

            const dragOverHandler = e => {
                e.preventDefault();
                zone.classList.add('drag-over');
            };

            const dragLeaveHandler = () => zone.classList.remove('drag-over');

            // Attach handlers to the entire box, not just the zone
            box.addEventListener('dragover', dragOverHandler);
            box.addEventListener('dragleave', dragLeaveHandler);
            box.addEventListener('drop', dropHandler);

            boxesRow.appendChild(box);
        });
    }

    return { startBackpack, startBoxes };
})();
