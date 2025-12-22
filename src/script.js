class PanelManager {
    constructor() {
        this.leftPanels = document.querySelectorAll('.left-panel .letter');
        this.rightPanels = document.querySelectorAll('.right-panel .letter');
        this.leftPanelContainer = document.querySelector('.left-panel');
        this.rightPanelContainer = document.querySelector('.right-panel');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        
        this.currentIndex = 0;
        this.updateMaxIndex();
        this.init();
        this.setupResponsive();
    }
    
    setupResponsive() {
        const mediaQuery = window.matchMedia("(max-width: 768px) and (orientation: portrait)");
        
        const handleOrientationChange = (e) => {
            if (e.matches) {
                // Вертикальный режим - объединяем все панели в один контейнер
                this.mergePanelsForVertical();
            } else {
                // Горизонтальный режим - возвращаем обратно
                this.restorePanelsForHorizontal();
            }
            this.updateMaxIndex();
            this.updateView();
        };
        
        mediaQuery.addEventListener('change', handleOrientationChange);
        handleOrientationChange(mediaQuery);
    }
    
    mergePanelsForVertical() {
        // Создаем единый контейнер для вертикального режима
        const allPanels = [...this.leftPanels, ...this.rightPanels];
        
        // Очищаем оба контейнера
        this.leftPanelContainer.innerHTML = '';
        this.rightPanelContainer.innerHTML = '';
        
        // Помещаем все панели в левый контейнер
        allPanels.forEach(panel => {
            panel.style.order = panel.dataset.index; // Сохраняем порядок
            this.leftPanelContainer.appendChild(panel);
        });
        
        // Скрываем правый контейнер
        this.rightPanelContainer.style.display = 'none';
    }
    
    restorePanelsForHorizontal() {
        this.rightPanelContainer.style.display = 'block';
        this.leftPanels.forEach(panel => {
            this.leftPanelContainer.appendChild(panel);
        });
        
        this.rightPanels.forEach(panel => {
            this.rightPanelContainer.appendChild(panel);
        });
    }
    
    updateMaxIndex() {
        const isVertical = window.matchMedia("(max-width: 768px) and (orientation: portrait)").matches;
        
        if (isVertical) {
            // В вертикальном режиме: чередование левая-правая
            const maxPairs = Math.max(this.leftPanels.length, this.rightPanels.length);
            this.maxIndex = (maxPairs * 2) - 1;
        } else {
            // В горизонтальном режиме: пары панелей
            this.maxIndex = Math.max(this.leftPanels.length - 1, this.rightPanels.length - 1);
        }
        
        this.updateButtons();
    }
    
    init() {
        this.prevBtn.addEventListener('click', () => this.previous());
        this.nextBtn.addEventListener('click', () => this.next());

        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                this.previous();
            } else if (e.key === 'ArrowRight') {
                this.next();
            }
        });
        
        window.addEventListener('resize', () => {
            this.updateMaxIndex();
            this.updateView();
        });
        
        this.updateView();
        this.updateButtons();
    }
    
    previous() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            this.updateView();
            this.updateButtons();
        }
    }
    
    next() {
        if (this.currentIndex < this.maxIndex) {
            this.currentIndex++;
            this.updateView();
            this.updateButtons();
        }
    }
    
    updateView() {
        const isVertical = window.matchMedia("(max-width: 768px) and (orientation: portrait)").matches;
        
        if (isVertical) {
            this.showVerticalPanels();
        } else {
            this.showHorizontalPanels();
        }
    }
    
    showVerticalPanels() {
        this.leftPanels.forEach(panel => {
            panel.classList.remove('letter-visible');
            panel.classList.add('letter-hidden');
        });
        this.rightPanels.forEach(panel => {
            panel.classList.remove('letter-visible');
            panel.classList.add('letter-hidden');
        });
        
        const isLeftPanel = this.currentIndex % 2 === 0;
        const panelIndex = Math.floor(this.currentIndex / 2);
        
        if (isLeftPanel) {
            if (this.leftPanels[panelIndex]) {
                this.leftPanels[panelIndex].classList.remove('letter-hidden');
                this.leftPanels[panelIndex].classList.add('letter-visible');
            }
        } else {
            if (this.rightPanels[panelIndex]) {
                this.rightPanels[panelIndex].classList.remove('letter-hidden');
                this.rightPanels[panelIndex].classList.add('letter-visible');
            }
        }
    }
    
    showHorizontalPanels() {
        this.leftPanels.forEach((panel, index) => {
            panel.classList.toggle('letter-visible', index === this.currentIndex);
            panel.classList.toggle('letter-hidden', index !== this.currentIndex);
        });
        
        this.rightPanels.forEach((panel, index) => {
            panel.classList.toggle('letter-visible', index === this.currentIndex);
            panel.classList.toggle('letter-hidden', index !== this.currentIndex);
        });
    }
    
    updateButtons() {
        this.prevBtn.disabled = this.currentIndex === 0;
        this.nextBtn.disabled = this.currentIndex === this.maxIndex;
     
        if (this.prevBtn.disabled) {
            this.prevBtn.classList.add('disabled');
        } else {
            this.prevBtn.classList.remove('disabled');
        }
        
        if (this.nextBtn.disabled) {
            this.nextBtn.classList.add('disabled');
        } else {
            this.nextBtn.classList.remove('disabled');
        }
    }
    
    goToIndex(index) {
        if (index >= 0 && index <= this.maxIndex) {
            this.currentIndex = index;
            this.updateView();
            this.updateButtons();
        }
    }
}


document.addEventListener('DOMContentLoaded', () => {
    window.panelManager = new PanelManager();
});


function playVideoOnce(element) {
    const video = element.querySelector('video');

    if (video.paused) {
        video.controls = false;
        video.play();
        
        video.onended = function() {
            setTimeout(() => {
                video.currentTime = 0;
            }, 300);
        };
    }
}


style = document.createElement('style');
style.textContent = `
    .animation-box video::-webkit-media-controls {
        display: none !important;
    }
    .animation-box video::-moz-media-controls {
        display: none !important;
    }
`;
document.head.appendChild(style);



function goHome() {
    console.log('Функция goHome вызвана!');
    window.location.href = 'sitehomepage.html';
}


document.addEventListener('DOMContentLoaded', function() {
    const audioMap = {
        'Аа': 'Альпака.mp3',
        'Бб': 'Баран.mp3',
        'Вв': 'Верблюд.mp3',
        'Гг': 'Гусь.mp3',
        'Дд': 'Дракон.mp3',
        'Ее': 'Енот.mp3',
        'Ёё': 'Ёж.mp3',
        'Жж': 'Жираф.mp3',
        'Зз': 'Заяц.mp3',
        'Ии': 'Индюк.mp3',
        'Йй': 'Йогурт.mp3',
        'Кк': 'Кот.mp3',
        'Лл': 'Лама.mp3',
        'Мм': 'Мышь.mp3',
        'Нн': 'Носорог.mp3',
        'Оо': 'Олень.mp3',
        'Пп': 'Пингвин.mp3',
        'Рр': 'Рыба.mp3',
        'Сс': 'Сова.mp3',
        'Тт': 'Тигр.mp3',
        'Уу': 'Улитка.mp3',
        'Фф': 'Фламинго.mp3',
        'Хх': 'Хомяк.mp3',
        'Цц': 'Цапля.mp3',
        'Чч': 'Черепаха.mp3',
        'Шш': 'Шмель.mp3',
        'Щщ': 'Щука.mp3',
        'Ъъ': 'Объектив.mp3',
        'Ыы': 'Лыжи.mp3',
        'Ьь': 'Лось.mp3',
        'Ээ': 'Эскимо.mp3',
        'Юю': 'Юла.mp3',
        'Яя': 'Ягуар.mp3'
    };

    document.addEventListener('click', function(e) {
        const playButton = e.target.closest('.play-btn');
        if (!playButton) return;
        
        e.stopPropagation();
        
        const letterBlock = playButton.closest('.letter');
        if (!letterBlock) return;
        const header = letterBlock.querySelector('h1');
        if (!header) return;
        
        const letterText = header.textContent.trim();
        const audioFileName = audioMap[letterText];

        const audioPath = `../audio/${audioFileName}`;

        const audio = new Audio(audioPath);
        
        audio.play()
    });
});

