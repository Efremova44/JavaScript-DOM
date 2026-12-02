const cup = document.getElementById('cup');
const scene = document.getElementById('scene');
const page = document.body.dataset.page;
let timer;

// Анимация выполняется JavaScript: каждый кадр меняет стиль элемента.
function animate(draw) {
    clearInterval(timer);
    let frame = 0;
    timer = setInterval(function () {
        frame++;
        draw(frame / 30);
        if (frame === 30) clearInterval(timer);
    }, 16);
}

// Главная: поворот чашки мышью и клавиатурой.
if (page === '0') {
    let angle = 0;
    function rotate(target) {
        const start = angle;
        animate(function (progress) {
            angle = start + (target - start) * progress;
            cup.style.transform = 'rotate(' + angle + 'deg)';
        });
    }
    scene.addEventListener('mouseenter', function () { rotate(18); });
    scene.addEventListener('mouseleave', function () { rotate(0); });
    document.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowLeft') rotate(-25);
        if (event.key === 'ArrowRight') rotate(25);
        if (event.key === 'Escape') rotate(0);
    });
}

// Коллекция: переключаем содержимое DOM и анимируем появление.
if (page === '1') {
    const drinks = [
        ['Эспрессо', 'Насыщенный вкус и яркий аромат.', '150 ₽', '#dce8d9', '#593b2a'],
        ['Капучино', 'Эспрессо с нежной молочной пеной.', '220 ₽', '#f0d8bc', '#b77f50'],
        ['Латте', 'Мягкий молочный вкус.', '250 ₽', '#e7dfd1', '#d2a675']
    ];
    let index = 0;
    function show(step) {
        index = (index + step + drinks.length) % drinks.length;
        document.getElementById('drink').textContent = drinks[index][0];
        document.getElementById('description').textContent = drinks[index][1];
        document.getElementById('price').textContent = drinks[index][2];
        document.getElementById('counter').textContent = '0' + (index + 1) + ' / 03';
        scene.style.backgroundColor = drinks[index][3];
        cup.querySelectorAll('ellipse')[2].setAttribute('fill', drinks[index][4]);
        animate(function (progress) {
            cup.style.opacity = progress;
            cup.style.transform = 'translateX(' + (1 - progress) * step * 45 + 'px)';
        });
    }
    document.getElementById('prev').addEventListener('click', function () { show(-1); });
    document.getElementById('next').addEventListener('click', function () { show(1); });
    document.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowLeft') show(-1);
        if (event.key === 'ArrowRight') show(1);
    });
}

// Контакты: прыжок чашки, обработка формы и изменение текста.
if (page === '2') {
    function jump() {
        animate(function (progress) {
            cup.style.transform = 'translateY(' + (-55 * Math.sin(Math.PI * progress)) + 'px)';
        });
    }
    scene.addEventListener('click', jump);
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') jump();
    });
    const form = document.getElementById('order');
    const name = document.getElementById('name');
    const result = document.getElementById('result');
    name.addEventListener('input', function () {
        result.textContent = name.value.trim() ? 'Привет, ' + name.value.trim() + '!' : '';
    });
    form.addEventListener('submit', function (event) {
        event.preventDefault();
        if (!name.value.trim()) { result.textContent = 'Введите имя.'; return; }
        result.textContent = 'Спасибо, ' + name.value.trim() + '! Вы выбрали: ' + document.getElementById('drinkChoice').value + '. Это демонстрационная заявка.';
        jump();
    });
    form.addEventListener('reset', function () { result.textContent = ''; });
}
