/**
 * ============================================
 * SOFTICA - FUNCIONALIDADES PRINCIPALES
 * ============================================
 * Número de contacto: +57 314 683 4789
 */

const app = {
    // Configuración
    config: {
        phoneNumber: '573146834789',
        whatsappBase: 'https://wa.me/',
        autoRotateInterval: 5000
    },
    
    // Estado
    state: {
        currentTestimonial: 0,
        testimonialInterval: null,
        isChatOpen: false
    },
    
    // Datos de testimonios
    testimonials: [
        {
            name: 'Gabriel Torres',
            text: 'Softica superó todas nuestras expectativas. Desarrollaron nuestra aplicación móvil con profesionalismo y rapidez excepcional.',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
        },
        {
            name: 'María González',
            text: 'El equipo de Softica transformó completamente nuestra presencia digital. Su atención al detalle es impresionante.',
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face'
        },
        {
            name: 'Carlos Rodríguez',
            text: 'Excelente trabajo en nuestro software de gestión. La interfaz es intuitiva y el rendimiento es óptimo.',
            image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
        },
        {
            name: 'Ana Martínez',
            text: 'Contratamos a Softica para nuestra tienda online y los resultados superaron nuestras expectativas. Ventas aumentaron un 200%.',
            image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
        }
    ],
    
    // Nombres de servicios para el formulario
    serviceNames: {
        web: 'Desarrollo Web',
        mobile: 'Aplicación Móvil',
        desktop: 'Software de Escritorio',
        consulting: 'Consultoría'
    },
    
    // ============================================
    // INICIALIZACIÓN
    // ============================================
    
    init() {
        this.initCounter();
        this.initTestimonials();
        this.initSmoothScroll();
        console.log('🚀 SOFTICA inicializado correctamente');
    },
    
    // ============================================
    // CHATBOT
    // ============================================
    
    toggleChatbot() {
        const chatWindow = document.getElementById('chatbotWindow');
        this.state.isChatOpen = !this.state.isChatOpen;
        chatWindow.classList.toggle('active');
        
        if (this.state.isChatOpen) {
            document.getElementById('chatInput').focus();
        }
    },
    
    addMessage(text, sender) {
        const container = document.getElementById('chatMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;
        messageDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-${sender === 'bot' ? 'robot' : 'user'}"></i>
            </div>
            <div class="message-content">${this.escapeHtml(text)}</div>
        `;
        container.appendChild(messageDiv);
        container.scrollTop = container.scrollHeight;
    },
    
    sendQuickMessage(type) {
        const messages = {
            presupuesto: {
                user: 'Quiero solicitar un presupuesto',
                bot: 'Perfecto, te redirigiré a WhatsApp para atenderte personalmente con uno de nuestros asesores...'
            },
            servicio: {
                user: 'Quiero consultar sobre un servicio',
                bot: 'Claro, ofrecemos desarrollo web, apps móviles y software de escritorio. ¿Sobre cuál te gustaría saber más?'
            }
        };
        
        const msg = messages[type];
        this.addMessage(msg.user, 'user');
        
        setTimeout(() => {
            this.addMessage(msg.bot, 'bot');
            
            if (type === 'presupuesto') {
                setTimeout(() => {
                    this.openWhatsApp('Hola SOFTICA, quiero solicitar un presupuesto');
                }, 1500);
            }
        }, 500);
    },
    
    sendMessage() {
        const input = document.getElementById('chatInput');
        const text = input.value.trim();
        
        if (!text) return;
        
        this.addMessage(text, 'user');
        input.value = '';
        
        // Respuesta automática del bot
        setTimeout(() => {
            const responses = [
                'Gracias por tu mensaje. Te conectaré con un asesor en WhatsApp para una atención más personalizada.',
                'Entendido. Un momento por favor, te redirigiré para que hables directamente con nuestro equipo.',
                'Perfecto, déjame ayudarte con eso. Te contactaré por WhatsApp enseguida.'
            ];
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];
            this.addMessage(randomResponse, 'bot');
            
            // Abrir WhatsApp después de 2 segundos
            setTimeout(() => {
                this.openWhatsApp(text);
            }, 2000);
        }, 500);
    },
    
    handleChatKeypress(event) {
        if (event.key === 'Enter') {
            this.sendMessage();
        }
    },
    
    // ============================================
    // TESTIMONIOS
    // ============================================
    
    initTestimonials() {
        this.startTestimonialRotation();
    },
    
    changeTestimonial(index) {
        this.state.currentTestimonial = index;
        this.updateTestimonial();
        this.resetTestimonialInterval();
    },
    
    updateTestimonial() {
        const testimonial = this.testimonials[this.state.currentTestimonial];
        const card = document.querySelector('.testimonial-card');
        
        // Animación de salida
        card.style.opacity = '0';
        card.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            // Actualizar contenido
            document.getElementById('testimonialName').textContent = testimonial.name;
            document.getElementById('testimonialText').textContent = testimonial.text;
            document.getElementById('testimonialImage').src = testimonial.image;
            document.getElementById('testimonialImage').alt = testimonial.name;
            
            // Actualizar dots
            document.querySelectorAll('.t-dot').forEach((dot, i) => {
                dot.classList.toggle('active', i === this.state.currentTestimonial);
            });
            
            // Animación de entrada
            card.style.opacity = '1';
            card.style.transform = 'translateX(0)';
        }, 300);
    },
    
    startTestimonialRotation() {
        this.state.testimonialInterval = setInterval(() => {
            this.state.currentTestimonial = (this.state.currentTestimonial + 1) % this.testimonials.length;
            this.updateTestimonial();
        }, this.config.autoRotateInterval);
    },
    
    resetTestimonialInterval() {
        clearInterval(this.state.testimonialInterval);
        this.startTestimonialRotation();
    },
    
    // ============================================
    // MODAL Y FORMULARIO
    // ============================================
    
    openModal(title = 'Solicitar Presupuesto') {
        document.getElementById('modalTitle').textContent = title;
        document.getElementById('modalOverlay').classList.add('active');
        document.body.style.overflow = 'hidden';
    },
    
    openServiceModal(service) {
        const titles = {
            web: 'Solicitar Presupuesto - Desarrollo Web',
            mobile: 'Solicitar Presupuesto - App Móvil',
            desktop: 'Solicitar Presupuesto - Software de Escritorio'
        };
        
        this.openModal(titles[service]);
        
        // Pre-seleccionar servicio en el formulario
        const select = document.getElementById('formService');
        if (select && service !== 'consulting') {
            select.value = service;
        }
    },
    
    closeModal(event) {
        if (!event || event.target === document.getElementById('modalOverlay')) {
            document.getElementById('modalOverlay').classList.remove('active');
            document.body.style.overflow = '';
        }
    },
    
    handleFormSubmit(event) {
        event.preventDefault();
        
        // Obtener valores del formulario
        const formData = {
            name: document.getElementById('formName').value.trim(),
            email: document.getElementById('formEmail').value.trim(),
            phone: document.getElementById('formPhone').value.trim(),
            service: document.getElementById('formService').value,
            message: document.getElementById('formMessage').value.trim()
        };
        
        // Validación básica
        if (!formData.name || !formData.email || !formData.message) {
            this.showToast('Por favor completa todos los campos obligatorios');
            return;
        }
        
        // Construir mensaje de WhatsApp
        const whatsappMessage = this.buildWhatsAppMessage(formData);
        
        // Cerrar modal y mostrar confirmación
        this.closeModal();
        this.showToast('Redirigiendo a WhatsApp...');
        
        // Abrir WhatsApp
        setTimeout(() => {
            this.openWhatsApp(whatsappMessage, true);
        }, 1000);
        
        // Limpiar formulario
        event.target.reset();
    },
    
    buildWhatsAppMessage(data) {
        return `Hola SOFTICA,%0A%0A` +
            `Solicitud de presupuesto:%0A` +
            `• Nombre: ${data.name}%0A` +
            `• Email: ${data.email}%0A` +
            `• Teléfono: ${data.phone || 'No especificado'}%0A` +
            `• Servicio: ${this.serviceNames[data.service]}%0A%0A` +
            `Mensaje:%0A${data.message}`;
    },
    
    // ============================================
    // UTILIDADES
    // ============================================
    
    openWhatsApp(message, isEncoded = false) {
        const encodedMessage = isEncoded ? message : encodeURIComponent(message);
        const url = `${this.config.whatsappBase}${this.config.phoneNumber}?text=${encodedMessage}`;
        window.open(url, '_blank', 'noopener,noreferrer');
    },
    
    showToast(message) {
        const toast = document.getElementById('toast');
        document.getElementById('toastMessage').textContent = message;
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    },
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    },
    
    // ============================================
    // CONTADOR ANIMADO
    // ============================================
    
    initCounter() {
        const counter = document.getElementById('projectCounter');
        if (!counter) return;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(counter, 150);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(counter);
    },
    
    animateCounter(element, target) {
        let current = 0;
        const increment = target / 50;
        const duration = 30;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = '+' + Math.floor(current);
        }, duration);
    },
    
    // ============================================
    // SMOOTH SCROLL
    // ============================================
    
    initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ 
                        behavior: 'smooth', 
                        block: 'start' 
                    });
                }
            });
        });
    }
};

// ============================================
// INICIALIZAR CUANDO EL DOM ESTÉ LISTO
// ============================================

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => app.init());
} else {
    app.init();
}

// Exponer app globalmente para debugging
window.softicaApp = app;