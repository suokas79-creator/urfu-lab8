
// ============================================
// ПУНКТ 1: HTML5 валидация для первой формы
// ============================================
// Атрибуты добавлены прямо в HTML:
// - required (обязательное поле)
// - minlength, maxlength (длина)
// - pattern (регулярное выражение)
// - type="email", type="tel" (тип данных)

// Обработка отправки первой формы
document.getElementById('callbackForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Проверка валидности формы
    if (this.checkValidity()) {
        var formData = new FormData(this);
        var message = "✅ Данные формы обратного звонка:\n\n";
        message += "Имя: " + formData.get('name') + "\n";
        message += "E-mail: " + formData.get('email') + "\n";
        message += "Телефон: " + formData.get('phone') + "\n";
        message += "Сообщение: " + formData.get('message');
        
        alert(message);
        this.reset();
    } else {
        alert("❌ Пожалуйста, заполните все поля корректно!");
    }
});

// ============================================
// ПУНКТ 3: JS-валидация для второй формы
// ============================================

document.getElementById('subscribeForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Сброс предыдущих ошибок
    clearErrors();
    
    // Получение значений полей
    var name = document.getElementById('subName').value.trim();
    var email = document.getElementById('subEmail').value.trim();
    var topic = document.getElementById('subTopic').value;
    var agree = document.getElementById('subAgree').checked;
    
    var isValid = true;
    
    // Валидация имени
    if (name === '') {
        showError('subName', 'subNameError', 'Введите ваше имя');
        isValid = false;
    } else if (name.length < 2) {
        showError('subName', 'subNameError', 'Имя должно содержать минимум 2 символа');
        isValid = false;
    } else if (!/^[A-Za-zА-Яа-яЁё\s]+$/.test(name)) {
        showError('subName', 'subNameError', 'Имя может содержать только буквы');
        isValid = false;
    } else {
        showValid('subName');
    }
    
    // Валидация email
    if (email === '') {
        showError('subEmail', 'subEmailError', 'Введите e-mail');
        isValid = false;
    } else if (!/^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/.test(email)) {
        showError('subEmail', 'subEmailError', 'Введите корректный e-mail (например, user@mail.ru)');
        isValid = false;
    } else {
        showValid('subEmail');
    }
    
    // Валидация темы
    if (topic === '') {
        showError('subTopic', 'subTopicError', 'Выберите тему рассылки');
        isValid = false;
    } else {
        showValid('subTopic');
    }
    
    // Валидация чекбокса
    if (!agree) {
        showError('subAgree', 'subAgreeError', 'Необходимо согласие на получение рассылки');
        isValid = false;
    }
    
    // Если всё валидно - выводим данные
    if (isValid) {
        var topicNames = {
            'web': 'Веб-разработка',
            'mobile': 'Мобильные приложения',
            'design': 'Дизайн',
            'marketing': 'Маркетинг'
        };
        
        // ПУНКТ 4: Вывод данных на страницу
        var resultDiv = document.getElementById('formResult');
        resultDiv.innerHTML = '<strong>✅ Вы успешно подписались на рассылку!</strong><br><br>' +
            '<strong>Имя:</strong> ' + name + '<br>' +
            '<strong>E-mail:</strong> ' + email + '<br>' +
            '<strong>Тема:</strong> ' + topicNames[topic];
        resultDiv.classList.add('show');
        
        // Очистка формы
        this.reset();
        
        // Сброс стилей валидации через 3 секунды
        setTimeout(function() {
            clearValidationStyles();
        }, 3000);
    }
});

// Вспомогательные функции для валидации
function showError(inputId, errorId, message) {
    var input = document.getElementById(inputId);
    var error = document.getElementById(errorId);
    
    if (input) {
        input.classList.add('invalid');
        input.classList.remove('valid');
    }
    if (error) {
        error.textContent = message;
    }
}

function showValid(inputId) {
    var input = document.getElementById(inputId);
    if (input) {
        input.classList.add('valid');
        input.classList.remove('invalid');
    }
}

function clearErrors() {
    var errors = document.querySelectorAll('.error-message');
    errors.forEach(function(error) {
        error.textContent = '';
    });
    
    var inputs = document.querySelectorAll('.subscribe-form input, .subscribe-form select');
    inputs.forEach(function(input) {
        input.classList.remove('invalid', 'valid');
    });
}

function clearValidationStyles() {
    var inputs = document.querySelectorAll('.subscribe-form input, .subscribe-form select');
    inputs.forEach(function(input) {
        input.classList.remove('valid');
    });
}

// ============================================
// ПУНКТ 5: Изменение CSS-стилей через JS
// ============================================

// Элемент 1: Заголовок hero - меняет цвет при наведении
var heroTitle = document.getElementById('heroTitle');

heroTitle.addEventListener('mouseenter', function() {
    this.style.color = '#F5D742';
    this.style.textShadow = '2px 2px 4px rgba(0,0,0,0.3)';
    this.style.transition = 'color 0.3s ease, text-shadow 0.3s ease';
});

heroTitle.addEventListener('mouseleave', function() {
    this.style.color = '#fff';
    this.style.textShadow = 'none';
});

// Элемент 2: Кнопка отправки формы - меняет стиль при клике
var submitBtn = document.getElementById('submitBtn');

submitBtn.addEventListener('click', function(e) {
    e.preventDefault();
    
    // Меняем цвет кнопки на зелёный
    this.style.backgroundColor = '#27ae60';
    this.style.color = '#fff';
    this.style.transform = 'scale(0.95)';
    this.style.transition = 'all 0.2s ease';
    
    // Возвращаем исходный стиль через 1 секунду
    var btn = this;
    setTimeout(function() {
        btn.style.backgroundColor = '#F5D742';
        btn.style.color = '#333';
        btn.style.transform = 'scale(1)';
    }, 1000);
    
    // Запускаем отправку формы
    document.getElementById('callbackForm').dispatchEvent(new Event('submit'));
});