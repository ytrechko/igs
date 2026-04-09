/* =============================================
   Story Engine — v2
   Fixed: no flash on slide change, auto-advance
   after games/questions, back covers everything
   ============================================= */
const StoryEngine = (() => {
    let steps = [];
    let stepIndex = 0;
    let textIndex = 0;
    let waitingForInput = false;
    let blocked = false;
    let onStoryEnd = null;

    /* ---- PUBLIC ---- */

    function start(config) {
        steps = config.steps;
        stepIndex = 0;
        textIndex = 0;
        waitingForInput = false;
        blocked = false;
        onStoryEnd = config.onEnd || null;

        document.getElementById('menu-screen').classList.remove('active');
        document.getElementById('story-screen').classList.add('active');
        hideAll();

        // Reset slide images
        const current = document.getElementById('slide-current');
        const next = document.getElementById('slide-next');
        current.src = '';
        current.classList.remove('slide-hidden');
        next.src = '';
        next.classList.add('slide-hidden');

        exec();
    }

    function exitToMenu() {
        // Force stop everything
        blocked = false;
        waitingForInput = false;
        end();
    }

    /** Advance (left-click / Space / → / D) */
    function advance() {
        if (blocked) return;
        if (!waitingForInput) return;

        const step = steps[stepIndex];
        if (!step) { end(); return; }

        // If there are more texts to show in this step
        if (step.texts && textIndex < step.texts.length - 1) {
            textIndex++;
            showText(step.texts[textIndex], step.positions ? step.positions[textIndex] : (step.position || 'bottom'));
            return;
        }

        // Done with this step — go next
        hideAll();
        stepIndex++;
        textIndex = 0;
        exec();
    }

    /** Go back (right-click / ← / A) — now covers everything including games */
    function goBack() {
        if (blocked) return;

        const step = steps[stepIndex];

        // Go back within current step's texts
        if (step && step.texts && textIndex > 0) {
            textIndex--;
            if (step.slide !== undefined) {
                setSlide(step.storyPath + step.slide + '.webp');
            }
            showText(step.texts[textIndex], step.positions ? step.positions[textIndex] : (step.position || 'bottom'));
            return;
        }

        // Go to previous step (no longer skips games/questions)
        if (stepIndex <= 0) return;

        hideAll();
        stepIndex--;

        // Set textIndex to last text of previous step so we re-enter at the end
        const prevStep = steps[stepIndex];
        textIndex = 0;
        exec();
    }

    /* ---- STEP EXECUTION ---- */

    function exec() {
        if (stepIndex >= steps.length) { end(); return; }

        const step = steps[stepIndex];

        switch (step.type) {
            case 'slide': execSlide(step); break;
            case 'findSlide': execFindSlide(step); break;
            case 'game': execGame(step); break;
            case 'question': execQuestion(step); break;
            default: stepIndex++; exec();
        }
    }

    /* -- Slide -- */
    function execSlide(step) {
        blocked = false;
        textIndex = 0;

        if (step.slide !== undefined) {
            setSlide(step.storyPath + step.slide + '.webp');
        }

        if (step.texts && step.texts.length > 0) {
            showText(step.texts[0], step.positions ? step.positions[0] : (step.position || 'bottom'));
            waitingForInput = true;
        } else {
            waitingForInput = true;
        }
    }

    /* -- Find Slide (Dasha game 1) -- */
    function execFindSlide(step) {
        blocked = true;
        waitingForInput = false;
        textIndex = 0;

        if (step.slide !== undefined) {
            setSlide(step.storyPath + step.slide + '.webp');
        }

        if (step.hintText) {
            showText(step.hintText, 'bottom');
        }

        setTimeout(() => {
            placeClickableZone(step);
        }, 300);
    }

    function placeClickableZone(step) {
        const container = document.getElementById('slide-container');
        const img = document.getElementById('slide-current');

        const containerW = container.clientWidth;
        const containerH = container.clientHeight;
        const imgNatW = img.naturalWidth || 1380;
        const imgNatH = img.naturalHeight || 752;

        const containerRatio = containerW / containerH;
        const imgRatio = imgNatW / imgNatH;

        let renderedW, renderedH, offsetX, offsetY;
        if (imgRatio > containerRatio) {
            renderedW = containerW;
            renderedH = containerW / imgRatio;
            offsetX = 0;
            offsetY = (containerH - renderedH) / 2;
        } else {
            renderedH = containerH;
            renderedW = containerH * imgRatio;
            offsetX = (containerW - renderedW) / 2;
            offsetY = 0;
        }

        const zone = document.createElement('div');
        zone.className = 'clickable-zone';
        zone.style.left = (offsetX + renderedW * step.zone.x / 100) + 'px';
        zone.style.top = (offsetY + renderedH * step.zone.y / 100) + 'px';
        zone.style.width = (renderedW * step.zone.w / 100) + 'px';
        zone.style.height = (renderedH * step.zone.h / 100) + 'px';

        zone.addEventListener('click', e => {
            e.stopPropagation(); // Prevent slide-container click
            zone.remove();
            flashBorder('green');

            showText('Отлично!', 'bottom');
            setTimeout(() => {
                hideAll();
                if (step.flashRed) flashBorder('red');
                blocked = false;
                stepIndex++;
                textIndex = 0;
                exec();
            }, 1200);
        });

        container.appendChild(zone);
    }

    /* -- Game (auto-advance after completion) -- */
    function execGame(step) {
        blocked = true;
        waitingForInput = false;
        hideAll();

        const cfg = { ...step.config };
        cfg.onComplete = () => {
            blocked = false;
            const gc = document.getElementById('game-container');
            gc.classList.add('hidden');
            gc.innerHTML = '';

            // Auto-advance to next step after short delay
            setTimeout(() => {
                stepIndex++;
                textIndex = 0;
                exec();
            }, 500);
        };

        switch (step.gameType) {
            case 'selectCards': SelectCardsGame.start(cfg); break;
            case 'dragBackpack': DragToTargetGame.startBackpack(cfg); break;
            case 'dragBoxes': DragToTargetGame.startBoxes(cfg); break;
            case 'orderCards': OrderCardsGame.start(cfg); break;
        }
    }

    /* -- Question (auto-advance after correct answer) -- */
    function execQuestion(step) {
        blocked = true;
        waitingForInput = false;
        hideAll();

        const cfg = { ...step.config };
        cfg.onComplete = () => {
            blocked = false;
            // Auto-advance after brief pause
            setTimeout(() => {
                stepIndex++;
                textIndex = 0;
                exec();
            }, 800);
        };

        Question.show(cfg);
    }

    /* ---- HELPERS ---- */

    /** Set slide instantly — no crossfade. Just swap src. */
    function setSlide(src) {
        const current = document.getElementById('slide-current');
        current.src = src;
    }

    function showText(text, position) {
        document.getElementById('text-overlay').classList.add('hidden');
        document.getElementById('center-overlay').classList.add('hidden');

        if (position === 'center') {
            document.getElementById('center-content').textContent = text;
            document.getElementById('center-overlay').classList.remove('hidden');
        } else {
            document.getElementById('text-content').textContent = text;
            document.getElementById('text-overlay').classList.remove('hidden');
        }
    }

    function hideAll() {
        document.getElementById('text-overlay').classList.add('hidden');
        document.getElementById('center-overlay').classList.add('hidden');
        document.querySelectorAll('.clickable-zone').forEach(z => z.remove());
    }

    function end() {
        hideAll();
        document.getElementById('question-overlay').classList.add('hidden');
        const gc = document.getElementById('game-container');
        gc.classList.add('hidden');
        gc.innerHTML = '';
        document.getElementById('slide-current').src = '';
        document.getElementById('slide-next').src = '';
        document.getElementById('story-screen').classList.remove('active');
        document.getElementById('menu-screen').classList.add('active');
        if (onStoryEnd) onStoryEnd();
    }

    return { start, advance, goBack, exitToMenu };
})();

/* ---- Utility: Flash border ---- */
function flashBorder(color) {
    const el = document.getElementById('flash-border');
    el.classList.remove('flash-green', 'flash-red');
    void el.offsetWidth;
    el.classList.add('flash-' + color);
    setTimeout(() => el.classList.remove('flash-green', 'flash-red'), 700);
}

/* ---- Utility: Shuffle array ---- */
function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}
