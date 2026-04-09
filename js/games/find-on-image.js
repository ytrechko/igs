/* =============================================
   Find on Image Game
   Used for: Dasha Game1 (find dangerous items)
   ============================================= */
const FindOnImageGame = (() => {
    /**
     * @param {Object} config
     * @param {Array} config.targets - [{slideIndex, zone: {x, y, w, h}, label}]
     *   zone coords are in percentages of the image
     * @param {Function} config.onFound - Called with (targetIndex) after each find
     * @param {Function} config.onComplete - Called when all targets found
     */
    function start(config) {
        // This game works differently — it adds clickable zones on top of the current slide
        // The story engine will call addZone() for the current slide
        let foundCount = 0;
        const totalTargets = config.targets.length;

        return {
            /**
             * Add clickable zone for a specific target
             * @param {number} targetIndex
             */
            addZone(targetIndex) {
                const target = config.targets[targetIndex];
                if (!target) return;

                const slideContainer = document.getElementById('slide-container');
                const zone = document.createElement('div');
                zone.className = 'clickable-zone';
                zone.style.left = target.zone.x + '%';
                zone.style.top = target.zone.y + '%';
                zone.style.width = target.zone.w + '%';
                zone.style.height = target.zone.h + '%';
                zone.id = 'clickable-zone-' + targetIndex;

                zone.addEventListener('click', () => {
                    foundCount++;
                    zone.remove();
                    flashBorder('green');
                    if (config.onFound) config.onFound(targetIndex);
                    if (foundCount === totalTargets && config.onComplete) {
                        config.onComplete();
                    }
                });

                slideContainer.appendChild(zone);
            },

            removeAllZones() {
                document.querySelectorAll('.clickable-zone').forEach(z => z.remove());
            }
        };
    }

    return { start };
})();
