// Основные функции сайта
document.addEventListener('DOMContentLoaded', function() {
    console.log('Сайт загружен!');
    
    // Пример интерактивной функции
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach(card => {
        card.addEventListener('click', function() {
            this.style.transform = 'scale(1.02)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });
});

// Функция для показа/скрытия контента
function toggleContent(elementId) {
    const element = document.getElementById(elementId);
    if (element.style.display === 'none') {
        element.style.display = 'block';
    } else {
        element.style.display = 'none';
    }
}
// ===== ФУНКЦИОНАЛЬНОСТЬ КНОПОК =====

// Система уведомлений
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close" onclick="this.parentElement.remove()">×</button>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Кнопка "Скопировать ссылку"
function initCopyButtons() {
    document.querySelectorAll('.btn-copy').forEach(button => {
        button.addEventListener('click', function() {
            const textToCopy = this.getAttribute('data-copy') || window.location.href;
            
            navigator.clipboard.writeText(textToCopy).then(() => {
                const originalText = this.innerHTML;
                this.innerHTML = '<i>✓</i> Скопировано!';
                this.classList.add('btn-success');
                
                setTimeout(() => {
                    this.innerHTML = originalText;
                    this.classList.remove('btn-success');
                }, 2000);
            });
        });
    });
}

// Кнопка "Поделиться"
function initShareButtons() {
    if (navigator.share) {
        document.querySelectorAll('.btn-share').forEach(button => {
            button.style.display = 'inline-block';
            button.addEventListener('click', async function() {
                try {
                    await navigator.share({
                        title: document.title,
                        url: window.location.href
                    });
                } catch (err) {
                    console.log('Ошибка sharing:', err);
                }
            });
        });
    }
}

// Кнопка "Наверх"
function initScrollToTop() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '↑';
    scrollBtn.className = 'btn-scroll-top';
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: #3498db;
        color: white;
        border: none;
        font-size: 20px;
        cursor: pointer;
        opacity: 0;
        transition: all 0.3s ease;
        z-index: 1000;
    `;
    
    document.body.appendChild(scrollBtn);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.style.opacity = '1';
        } else {
            scrollBtn.style.opacity = '0';
        }
    });
    
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Кнопки викторины
function initQuizButtons() {
    document.querySelectorAll('.quiz-button').forEach(button => {
        button.addEventListener('click', function() {
            const isCorrect = this.getAttribute('data-correct') === 'true';
            const allButtons = this.parentElement.querySelectorAll('.quiz-button');
            
            // Сброс стилей
            allButtons.forEach(btn => {
                btn.classList.remove('correct', 'incorrect');
            });
            
            // Применение стилей
            if (isCorrect) {
                this.classList.add('correct');
                showNotification('Правильно! 🎉', 'success');
            } else {
                this.classList.add('incorrect');
                showNotification('Попробуйте еще раз!', 'error');
                
                // Показать правильный ответ
                const correctBtn = this.parentElement.querySelector('[data-correct="true"]');
                if (correctBtn) {
                    correctBtn.classList.add('correct');
                }
            }
        });
    });
}

// Кнопка загрузки/сохранения
function initSaveButtons() {
    document.querySelectorAll('.btn-save').forEach(button => {
        button.addEventListener('click', function() {
            const originalText = this.innerHTML;
            this.innerHTML = '<i>⏳</i> Сохранение...';
            this.classList.add('btn-loading');
            
            // Имитация сохранения
            setTimeout(() => {
                this.innerHTML = '<i>✓</i> Сохранено!';
                this.classList.remove('btn-loading');
                this.classList.add('btn-success');
                
                setTimeout(() => {
                    this.innerHTML = originalText;
                    this.classList.remove('btn-success');
                }, 2000);
            }, 1000);
        });
    });
}

// Модальные окна для кнопок
function initModalButtons() {
    // Открытие модального окна
    document.querySelectorAll('[data-modal]').forEach(button => {
        button.addEventListener('click', function() {
            const modalId = this.getAttribute('data-modal');
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.style.display = 'block';
            }
        });
    });
    
    // Закрытие модального окна
    document.querySelectorAll('.modal-close').forEach(button => {
        button.addEventListener('click', function() {
            this.closest('.modal').style.display = 'none';
        });
    });
}

// Инициализация всех кнопок при загрузке
document.addEventListener('DOMContentLoaded', function() {
    initCopyButtons();
    initShareButtons();
    initScrollToTop();
    initQuizButtons();
    initSaveButtons();
    initModalButtons();
});
// ===== ФУНКЦИИ ДЛЯ МОДАЛЬНЫХ ОКОН =====

// Открытие модального окна
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Блокируем прокрутку страницы
    }
}

// Закрытие модального окна
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Восстанавливаем прокрутку
    }
}

// Закрытие при клике вне модального окна
window.addEventListener('click', function(event) {
    document.querySelectorAll('.modal').forEach(modal => {
        if (event.target === modal) {
            closeModal(modal.id);
        }
    });
});

// Закрытие по клавише Escape
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        document.querySelectorAll('.modal').forEach(modal => {
            if (modal.style.display === 'block') {
                closeModal(modal.id);
            }
        });
    }
});

// Функция для отправки формы обратной связи
function submitFeedback(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    
    // Имитация отправки
    showNotification('Сообщение отправлено! Мы ответим в течение 24 часов.', 'success');
    form.reset();
    closeModal('feedbackModal');
}

// Функция для "скачивания" шаблона претензии
function downloadClaimTemplate() {
    showNotification('Шаблон претензии скачан! Проверьте папку "Загрузки".', 'success');
    
    // В реальном проекте здесь будет ссылка на реальный файл
    // window.open('files/претензия_шаблон.docx', '_blank');
}