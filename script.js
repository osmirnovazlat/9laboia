document.addEventListener('DOMContentLoaded', function() {
    const productForm = document.getElementById('productForm');
    const callbackForm = document.getElementById('callbackForm');
    const modal = document.getElementById('callbackModal');
    const closeModal = document.querySelector('.close');
    const closeModalBtn = document.getElementById('closeModal');
    
    const colorChanger = document.getElementById('colorChanger');
    const movingImage = document.getElementById('movingImage');
    if (colorChanger) {
        let colors = ['#ff8800', '#4981eb', '#51cf66', '#ff6b6b', '#fcc419'];
        let colorIndex = 0;
        
        colorChanger.addEventListener('click', function() {
            colorIndex = (colorIndex + 1) % colors.length;
            this.style.backgroundColor = colors[colorIndex];
            this.style.transform = 'scale(1.05)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    }
    
    if (movingImage) {
        let position = 0;
        let direction = 1;
        
        setInterval(() => {
            position += direction * 5;
            if (position > 20 || position < -20) {
                direction *= -1;
            }
            movingImage.style.transform = translateY($,{position},px);
        }, 100);
    }
    
    if (productForm) {
        productForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateProductForm()) {
                const formData = getFormData();
                displayProductFormData(formData);
            }
        });
    }
    
    if (callbackForm) {
        callbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (this.checkValidity()) {
                const formData = getCallbackFormData();
                showModal(formData);
            } else {
                this.reportValidity();
            }
        });
    }
    
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            modal.style.display = 'none';
        });
    }
    
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', function() {
            modal.style.display = 'none';
        });
    }
    
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    const fields = ['fullname', 'email', 'phone', 'service', 'message'];
    fields.forEach(field => {
        const element = document.getElementById(field);
        if (element) {
            element.addEventListener('blur', validateField);
        }
    });
});

function validateField(e) {
    const field = e.target;
    const fieldName = field.id;
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    removeError(field);
    

    switch(fieldName) {
        case 'fullname':
            if (value.length < 2) {
                isValid = false;
                errorMessage = 'ФИО должно содержать минимум 2 символа';
            } else if (!/^[А-Яа-яЁёA-Za-z\s\-]+$/.test(value)) {
                isValid = false;
                errorMessage = 'ФИО может содержать только буквы, пробелы и дефисы';
            }
            break;
case 'email':
            if (!value) {
                isValid = false;
                errorMessage = 'Email обязателен для заполнения';
            } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                isValid = false;
                errorMessage = 'Введите корректный email адрес';
            }
            break;
            
        case 'phone':
            if (!value) {
                isValid = false;
                errorMessage = 'Телефон обязателен для заполнения';
            } else if (!/^[\+]?[0-9\s\-\(\)]{10,}$/.test(value)) {
                isValid = false;
                errorMessage = 'Введите корректный номер телефона';
            }
            break;
            
        case 'service':
            if (!value) {
                isValid = false;
                errorMessage = 'Выберите услугу';
            }
            break;
            
        case 'message':
            if (value && value.length < 10) {
                isValid = false;
                errorMessage = 'Сообщение должно содержать минимум 10 символов';
            }
            break;
    }
    
    if (!isValid) {
        showError(field, errorMessage);
    } else {
        field.style.borderColor = '#51cf66';
    }
    
    return isValid;
}

function validateProductForm() {
    const fields = ['fullname', 'email', 'phone', 'service'];
    let isValid = true;
    
    fields.forEach(fieldName => {
        const field = document.getElementById(fieldName);
        const event = new Event('blur');
        field.dispatchEvent(event);
        
        if (field.style.borderColor === 'rgb(255, 107, 107)') {
            isValid = false;
        }
    });
    
    return isValid;
}

function showError(field, message) {
    field.style.borderColor = '#ff6b6b';
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error';
    errorDiv.textContent = message;
    errorDiv.id = field.id + 'Error';
    
    field.parentNode.appendChild(errorDiv);
}

function removeError(field) {
    const errorDiv = document.getElementById(field.id + 'Error');
    if (errorDiv) {
        errorDiv.remove();
    }
}

function getFormData() {
    return {
        fullname: document.getElementById('fullname').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        service: document.getElementById('service').value,
        message: document.getElementById('message').value
    };
}

function getCallbackFormData() {
    const form = document.getElementById('callbackForm');
    return {
        name: form.querySelector('[name="name"]').value,
        email: form.querySelector('[name="email"]').value,
        phone: form.querySelector('[name="phone"]').value,
        topic: form.querySelector('[name="topic"]').value
    };
}

function displayProductFormData(data) {
    const serviceNames = {
        'consultation': 'Консультация',
        'development': 'Разработка',
        'design': 'Дизайн',
        'support': 'Поддержка'
    };
    
    const resultHTML = `
        <h3>Ваша заявка принята!</h3>
        <p><strong>ФИО:</strong> ${data.fullname}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Телефон:</strong> ${data.phone}</p>
        <p><strong>Услуга:</strong> ${serviceNames[data.service]}</p>
        <p><strong>Дополнительная информация:</strong> ${data.message || 'Не указано'}</p>
        <p>Мы свяжемся с вами в ближайшее время!</p>
    `;
    

    alert(`Заявка принята!\n\nФИО: ${data.fullname}\nEmail: ${data.email}\nТелефон: ${data.phone}\nУслуга: ${serviceNames[data.service]}\nСообщение: ${data.message || 'Не указано'}`);
   
    const formResult = document.getElementById('formResult');
    if (formResult) {
        formResult.
innerHTML = resultHTML;
    }

    document.getElementById('productForm').reset();

    const fields = ['fullname', 'email', 'phone', 'service', 'message'];
    fields.forEach(field => {
        const element = document.getElementById(field);
        element.style.borderColor = '#ddd';
    });
}

function showModal(data) {
    const modal = document.getElementById('callbackModal');
    const modalData = document.getElementById('modalData');
    
    const modalHTML = `
        <p><strong>Имя:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Телефон:</strong> ${data.phone}</p>
        <p><strong>Тема:</strong> ${data.topic}</p>
        <p style="color: #51cf66; font-weight: bold;">Мы перезвоним вам в ближайшее время!</p>
    `;
    
    modalData.innerHTML = modalHTML;
    modal.style.display = 'block';
    

    document.getElementById('callbackForm').reset();
}