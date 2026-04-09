/* =============================================
   Main Application Entry Point
   ============================================= */
document.addEventListener('DOMContentLoaded', () => {
    Glossary.init();
    Menu.init();

    // ---- Back to Menu Button ----
    document.getElementById('btn-back-menu').addEventListener('click', e => {
        e.stopPropagation();
        StoryEngine.exitToMenu();
    });

    // ---- Keyboard Navigation ----
    document.addEventListener('keydown', e => {
        if (!document.getElementById('glossary-modal').classList.contains('hidden')) return;
        if (!document.getElementById('story-screen').classList.contains('active')) return;

        switch (e.code) {
            case 'Space':
            case 'ArrowRight':
            case 'KeyD':
                e.preventDefault();
                StoryEngine.advance();
                break;
            case 'ArrowLeft':
            case 'KeyA':
                e.preventDefault();
                StoryEngine.goBack();
                break;
        }
    });

    // ---- Left-click to advance (on story screen) ----
    document.getElementById('story-screen').addEventListener('click', e => {
        if (!document.getElementById('glossary-modal').classList.contains('hidden')) return;
        // Don't advance if clicking on interactive elements
        if (e.target.closest('.btn-back-menu, .info-icon, .clickable-zone')) return;
        // Don't advance if a game or question overlay is active
        if (!document.getElementById('game-container').classList.contains('hidden')) return;
        if (!document.getElementById('question-overlay').classList.contains('hidden')) return;
        StoryEngine.advance();
    });

    // ---- Right-click to go back ----
    document.addEventListener('contextmenu', e => {
        if (document.getElementById('story-screen').classList.contains('active')) {
            e.preventDefault();
            if (!document.getElementById('glossary-modal').classList.contains('hidden')) return;
            StoryEngine.goBack();
        }
    });
});
