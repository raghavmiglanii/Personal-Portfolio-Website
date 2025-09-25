// Terminal-style loading animation and portfolio reveal
// Typing animation for "Raghav Miglani"
document.addEventListener("DOMContentLoaded", () => {
    const nameElement = document.querySelector(".typing-name");
    const nameText = "Raghav Miglani";
    let index = 0;

    // Add a delay before typing starts
    setTimeout(() => {
        const typingInterval = setInterval(() => {
            if (index < nameText.length) {
                nameElement.textContent += nameText[index];
                index++;
            } else {
                clearInterval(typingInterval);
            }
        }, 70); // Typing speed: 70ms per character
    }, 500); // Delay before typing starts: 500ms
});
document.addEventListener('DOMContentLoaded', function() {
    const loadingSection = document.getElementById('loading-section');
    const mainContent = document.getElementById('main-content');
    
    // Typing animation for commands
    function typeWriter(element, text, speed = 50) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }
    
    // Start typing animations for main content
    function startTypingAnimations() {
        const commandLines = document.querySelectorAll('.main-content .command-line');
        
        commandLines.forEach((line, index) => {
            const command = line.querySelector('.command');
            if (command) {
                const originalText = command.textContent;
                command.textContent = '';
                
                // Add typing animation with delay
                setTimeout(() => {
                    typeWriter(command, originalText, 80);
                }, index * 800 + 500); // Start after 0.5 seconds, 800ms between commands
            }
        });
    }
    
    // Fade-in animation on scroll for main content
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe elements for fade-in after main content is visible
    function observeElements() {
        const elementsToObserve = document.querySelectorAll('.main-content .command-output, .main-content .project-card, .main-content .contact-item, .main-content .social-card, .main-content .achievement-category, .main-content .contact-form');
        elementsToObserve.forEach(element => {
            element.classList.add('fade-in');
            observer.observe(element);
        });
    }
    
    // Add hover effects to interactive elements
    function addHoverEffects() {
        const interactiveElements = document.querySelectorAll('.skill-tag, .tech-tag, .contact-button, .social-card');
        
        interactiveElements.forEach(element => {
            element.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-2px) scale(1.05)';
            });
            
            element.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });
    }
    
    // Add click effects to buttons
    function addClickEffects() {
        const buttons = document.querySelectorAll('.contact-button, .social-card, .submit-button');
        
        buttons.forEach(button => {
            button.addEventListener('click', function(e) {
                // Create ripple effect
                const ripple = document.createElement('span');
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = x + 'px';
                ripple.style.top = y + 'px';
                ripple.classList.add('ripple');
                
                this.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });
    }
    
    // Add CSS for ripple effect
    function addRippleStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .contact-button, .social-card, .submit-button {
                position: relative;
                overflow: hidden;
            }
            
            .ripple {
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.3);
                transform: scale(0);
                animation: ripple-animation 0.6s linear;
                pointer-events: none;
            }
            
            @keyframes ripple-animation {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Add terminal cursor blinking effect
    function addCursorBlink() {
        const commandLines = document.querySelectorAll('.command-line');
        
        commandLines.forEach(line => {
            const cursor = document.createElement('span');
            cursor.textContent = '_';
            cursor.style.color = '#4ade80';
            cursor.style.animation = 'blink 1s infinite';
            cursor.style.marginLeft = '2px';
            line.appendChild(cursor);
        });
    }
    
    // Add CSS for cursor blink
    function addCursorStyles() {
        const cursorStyle = document.createElement('style');
        cursorStyle.textContent = `
            @keyframes blink {
                0%, 50% { opacity: 1; }
                51%, 100% { opacity: 0; }
            }
        `;
        document.head.appendChild(cursorStyle);
    }
    
    // Add smooth scrolling for any internal links
    function addSmoothScrolling() {
        const links = document.querySelectorAll('a[href^="#"]');
        links.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
    
    // Add terminal-like sound effects (optional)
    function playTerminalSound() {
        // Create a simple beep sound using Web Audio API
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    }
    
    // Add sound to interactive elements (optional - can be disabled)
    function addSoundEffects() {
        const enableSounds = false; // Set to true to enable terminal sounds
        
        if (enableSounds) {
            const interactiveElements = document.querySelectorAll('.skill-tag, .tech-tag, .contact-button, .social-card');
            interactiveElements.forEach(element => {
                element.addEventListener('click', playTerminalSound);
            });
        }
    }
    
    // Handle contact form submission
    function handleContactForm() {
        const form = document.getElementById('contact-form');
        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const name = document.getElementById('name').value;
                const email = document.getElementById('email').value;
                const message = document.getElementById('message').value;
                
                // Create mailto link
                const subject = `Portfolio Contact from ${name}`;
                const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
                const mailtoLink = `mailto:raghav.miglani18@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                
                // Open email client
                window.location.href = mailtoLink;
                
                // Show success message
                showSuccessMessage();
            });
        }
    }
    
    // Show success message
    function showSuccessMessage() {
        const successMessage = document.createElement('div');
        successMessage.className = 'success-message';
        successMessage.innerHTML = `
            <div class="command-line">
                <span class="prompt">$</span>
                <span class="command">echo "Message sent successfully!"</span>
            </div>
            <div class="command-output">
                <p style="color: #4ade80; margin-top: 1rem;">✅ Your message has been prepared and your email client should open shortly.</p>
            </div>
        `;
        
        const form = document.getElementById('contact-form');
        form.parentNode.insertBefore(successMessage, form.nextSibling);
        
        // Remove success message after 5 seconds
        setTimeout(() => {
            successMessage.remove();
        }, 5000);
    }
    
    // Initialize everything
    function init() {
        addRippleStyles();
        addCursorStyles();
        addCursorBlink();
        addHoverEffects();
        addClickEffects();
        addSmoothScrolling();
        addSoundEffects();
        handleContactForm();
        
        // Start the loading simulation
        simulateDownload();
        
        // Set up observers after main content is visible
        setTimeout(() => {
            observeElements();
        }, 7000); // After loading + 1 second
    }
    
    // Modern SPA JS
    function initSpa() {
        setupNavToggle();
        setupScrollSpy();
        setupSmoothScroll();
        setupAvatarSkeleton();
        setupResume();
    }

    function setupNavToggle() {
        const toggle = document.querySelector('.nav-toggle');
        const menu = document.getElementById('nav-menu');
        if (!toggle || !menu) return;
        toggle.addEventListener('click', () => {
            const expanded = toggle.getAttribute('aria-expanded') === 'true';
            toggle.setAttribute('aria-expanded', String(!expanded));
            menu.classList.toggle('open');
        });
        menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
            menu.classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
        }));
    }

    function setupSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', e => {
                const targetId = link.getAttribute('href').substring(1);
                const target = document.getElementById(targetId);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
    }

    function setupScrollSpy() {
        const sections = document.querySelectorAll('main section[id]');
        const links = document.querySelectorAll('.nav-menu a[href^="#"]');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${entry.target.id}`));
                }
            });
        }, { rootMargin: '-40% 0px -55% 0px', threshold: 0.01 });
        sections.forEach(s => observer.observe(s));
    }

    function setupAvatarSkeleton() {
        const avatar = document.querySelector('.avatar');
        const skeleton = document.querySelector('.avatar-skeleton');
        if (!avatar || !skeleton) return;
        avatar.addEventListener('load', () => {
            skeleton.style.display = 'none';
            avatar.style.opacity = '1';
        });
    }

    function setupResume() {
        document.querySelectorAll('[data-action="resume"]').forEach(el => {
            el.addEventListener('click', (e) => {
                const resumeUrl = '#'; // TODO: replace with actual resume URL
                if (resumeUrl === '#') return; // keep default link if not set
                e.preventDefault();
                window.open(resumeUrl, '_blank', 'noopener');
            });
        });
    }

    // Initialize both legacy effects and new SPA behavior safely
    try { init(); } catch (e) { /* ignore if legacy not present */ }
    initSpa();
});