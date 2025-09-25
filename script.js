// Terminal-style loading animation and portfolio reveal
// Wait for the DOM to load
document.addEventListener("DOMContentLoaded", () => {
    const loadingScreen = document.querySelector(".loading-screen");
    const mainContent = document.querySelector(".main-content");

    // Simulate loading completion (e.g., after 3 seconds)
    setTimeout(() => {
        // Hide the loading screen
        loadingScreen.style.display = "none";

        // Show the main content
        mainContent.classList.add("visible");
    }, 3000); // Adjust the timeout duration as needed
});
document.addEventListener('DOMContentLoaded', function() {
    const loadingSection = document.getElementById('loading-section');
    const mainContent = document.getElementById('main-content');
    
    // Simulate terminal download process
    function simulateDownload() {
        // Show loading section initially
        loadingSection.classList.remove('hidden');
        mainContent.classList.add('hidden');
        
        // After loading animation completes, show main content
        setTimeout(() => {
            loadingSection.classList.add('hidden');
            mainContent.classList.remove('hidden');
            mainContent.classList.add('visible');
            
            // Start typing animations for main content
            startTypingAnimations();
        }, 6000); // 6 seconds total loading time
    }
    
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
    
    // Start the application
    init();
});