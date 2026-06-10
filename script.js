var currentTemplate = 'birthday';
var cardImageData = '';

var templates = {
    birthday: { bg: '#ff6b6b', text: '#ffffff', emoji: '🎂' },
    love: { bg: '#e94560', text: '#ffffff', emoji: '💕' },
    nature: { bg: '#2ecc71', text: '#ffffff', emoji: '🌸' },
    simple: { bg: '#3498db', text: '#ffffff', emoji: '✨' }
};

function changeTemplate(type) {
    currentTemplate = type;
    var t = templates[type];
    
    document.getElementById('bgColor').value = t.bg;
    document.getElementById('textColor').value = t.text;
    
    document.querySelectorAll('.template').forEach(function(el) { el.classList.remove('active'); });
    document.querySelector('[data-template="' + type + '"]').classList.add('active');
    
    updateCard();
}

function updateCard() {
    var card = document.querySelector('.card-content');
    var title = document.getElementById('titleInput').value || 'تبریک!';
    var message = document.getElementById('messageInput').value || 'پیام خود را بنویسید...';
    var footer = document.getElementById('footerInput').value || 'با عشق ❤️';
    var bgColor = document.getElementById('bgColor').value;
    var textColor = document.getElementById('textColor').value;

    card.style.background = bgColor;
    card.style.color = textColor;
    
    document.getElementById('cardTitle').textContent = title;
    document.getElementById('cardMessage').textContent = message;
    document.getElementById('cardFooter').textContent = footer;
    
    if (cardImageData) {
        document.getElementById('cardImage').innerHTML = '<img src="' + cardImageData + '" alt="عکس">';
    } else {
        document.getElementById('cardImage').textContent = templates[currentTemplate].emoji;
    }
}

function loadImage(event) {
    var file = event.target.files[0];
    if (!file) return;
    
    var reader = new FileReader();
    reader.onload = function(e) {
        cardImageData = e.target.result;
        document.getElementById('cardImage').innerHTML = '<img src="' + cardImageData + '" alt="عکس">';
    };
    reader.readAsDataURL(file);
}

function downloadCard() {
    var card = document.querySelector('.card-content');
    
    html2canvas(card, { scale: 2 }).then(function(canvas) {
        var link = document.createElement('a');
        link.download = 'کارت-پستال-من.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
    }).catch(function() {
        alert('❌ برای دانلود، از مرورگر کامپیوتر استفاده کن یا اسکرین شات بگیر.');
    });
}

function shareCard() {
    var title = document.getElementById('titleInput').value;
    var message = document.getElementById('messageInput').value;
    var text = '🎴 ' + title + '\n\n' + message + '\n\nساخته شده با کارت پستال دیجیتال ❤️';
    
    if (navigator.share) {
        navigator.share({ title: title, text: text }).catch(function() {});
    } else {
        var url = 'https://wa.me/?text=' + encodeURIComponent(text);
        window.open(url, '_blank');
    }
}

function resetCard() {
    if (!confirm('کارت بازنشانی بشه؟')) return;
    
    document.getElementById('titleInput').value = 'تبریک!';
    document.getElementById('messageInput').value = 'متن پیام خود را بنویسید...';
    document.getElementById('footerInput').value = 'با عشق ❤️';
    document.getElementById('bgColor').value = '#ff6b6b';
    document.getElementById('textColor').value = '#ffffff';
    cardImageData = '';
    currentTemplate = 'birthday';
    
    document.querySelectorAll('.template').forEach(function(el) { el.classList.remove('active'); });
    document.querySelector('[data-template="birthday"]').classList.add('active');
    
    updateCard();
}

// اضافه کردن html2canvas برای دانلود
var script = document.createElement('script');
script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
document.head.appendChild(script);

updateCard();