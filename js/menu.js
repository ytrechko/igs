/* =============================================
   Menu Module
   ============================================= */
const Menu = (() => {
    function init() {
        document.querySelectorAll('.character').forEach(char => {
            char.addEventListener('click', () => {
                const storyName = char.dataset.story;
                startStory(storyName);
            });
        });
    }

    function startStory(name) {
        let storyData;
        switch (name) {
            case 'maxim': storyData = MaximStory; break;
            case 'dasha': storyData = DashaStory; break;
            case 'ilya': storyData = IlyaStory; break;
            default: return;
        }

        StoryEngine.start({
            steps: storyData.getSteps(),
            onEnd: () => { /* back to menu */ }
        });
    }

    return { init, startStory };
})();
