/* =============================================
   Dasha Story Data
   Theme: Fire in apartment, property insurance
   ============================================= */
const DashaStory = {
    path: 'Dasha_story/',

    getSteps() {
        const p = this.path;
        return [
            // Slide 1 + intro texts
            {
                type: 'slide', slide: 1, storyPath: p,
                texts: [
                    'Познакомьтесь, это Даша. Ей 16 лет, и это её комната — её личный уютный мир. Как и многие подростки, Даша не задумывается о том, сколько стоят вещи вокруг неё.',
                    'Для Даши это просто место, где она учится и отдыхает. А для её семьи — это имущество, в которое вложено много труда и денег.',
                    'Подруги уже ждут Дашу на улице.'
                ],
                position: 'bottom'
            },

            // Slide 2 + text
            {
                type: 'slide', slide: 2, storyPath: p,
                texts: ['Хлопнув дверью, она убегает к девочкам.'],
                position: 'bottom'
            },

            // Game 1 announcement
            {
                type: 'slide', slide: 2, storyPath: p,
                texts: ['Найди скрытые угрозы в комнате Даши'],
                position: 'center'
            },

            // Find target 1: Phone on bookshelf (slide 3) — shifted right
            {
                type: 'findSlide', slide: 3, storyPath: p,
                zone: { x: 37, y: 52, w: 12, h: 14 },
                hintText: 'Найди опасный предмет'
            },

            // Find target 2: Laptop on desk (slide 4) — shifted right
            {
                type: 'findSlide', slide: 4, storyPath: p,
                zone: { x: 22, y: 30, w: 28, h: 42 },
                hintText: 'Найди опасный предмет'
            },

            // Find target 3: Powerbank on windowsill (slide 5) — shifted right
            {
                type: 'findSlide', slide: 5, storyPath: p,
                zone: { x: 18, y: 42, w: 28, h: 38 },
                hintText: 'Найди опасный предмет',
                flashRed: true
            },

            // Question (slide 6 background)
            {
                type: 'slide', slide: 6, storyPath: p,
                texts: [],
                position: 'bottom'
            },
            {
                type: 'question',
                config: {
                    question: 'Как вы думаете, что чаще всего становится причиной пожара в комнате?',
                    answers: ['свеча', 'открытое окно', 'неисправное или перегретое устройство', 'забытая одежда'],
                    correct: 'неисправное или перегретое устройство'
                }
            },

            // Slide 7
            {
                type: 'slide', slide: 7, storyPath: p,
                texts: [],
                position: 'bottom'
            },

            // Slide 8
            {
                type: 'slide', slide: 8, storyPath: p,
                texts: ['Прохожие вызвали пожарных'],
                position: 'bottom'
            },

            // Slide 9
            {
                type: 'slide', slide: 9, storyPath: p,
                texts: ['Огонь потушен, но теперь семье предстоит подсчитать убытки.'],
                position: 'bottom'
            },

            // Slide 10
            {
                type: 'slide', slide: 10, storyPath: p,
                texts: ['Даша плачет, чувствуя вину. Но её папа обнимает её и говорит: «Главное, что все живы. А с ремонтом нам поможет страховая».'],
                position: 'bottom'
            },

            // Center texts (moral)
            {
                type: 'slide', slide: 10, storyPath: p,
                texts: [
                    'В кино большие катастрофы случаются из-за метеоритов или коварных злодеев.',
                    'В реальной жизни огромные финансовые потери часто начинаются с маленькой человеческой ошибки — забытого утюга или перегревшегося на подоконнике гаджета.',
                    'Мы не идеальные. Нам свойственно спешить, отвлекаться и ошибаться.',
                    'Суть в том, чтобы одна случайность чуть не пробила дыру в семейном бюджете на несколько лет вперед.',
                    'Страховка существует для того, чтобы защитить наши деньги и наше будущее от последствий нашей же забывчивости.'
                ],
                position: 'center'
            },

            // Game 2: Select documents
            {
                type: 'game',
                gameType: 'selectCards',
                config: {
                    title: 'Выберите, что нужно предоставить страховой после пожара',
                    correct: [
                        'дата и время пожара',
                        'адрес',
                        'место возгорания',
                        'предполагаемая причина',
                        'описание повреждений',
                        'фото- и видеодоказательства',
                        'справка о происшествии',
                        'подтверждение стоимости ремонта'
                    ],
                    incorrect: [
                        'переписка с друзьями о пожаре',
                        'чек за интернет',
                        'инструкция от повербанка',
                        'расписание школьных уроков в день происшествия'
                    ]
                }
            },

            // Slide 11 - ending
            {
                type: 'slide', slide: 11, storyPath: p,
                texts: ['К счастью, спустя время комнату удалось восстановить.'],
                position: 'bottom'
            },
        ];
    }
};
