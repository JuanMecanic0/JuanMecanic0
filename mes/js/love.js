// Letra del JS

document.addEventListener('DOMContentLoaded', function() {
    // DOM
    const envelopeContainer = document.getElementById('envelope-container');
    const envelope = document.getElementById('envelope');
    const mainContent = document.getElementById('main-content');
    const loveAudio = document.getElementById('love-audio');
    const playPauseBtn = document.getElementById('play-pause-btn');
    const toggleButtons = document.querySelectorAll('.toggle-button');
    
    // Audio
    let isPlaying = false;
    let audioLoaded = false;

    // Inicializacion
    init();

    function init() {
        setupEnvelopeClick();
        setupToggleSections();
        setupMusicControls();
        setupAudioEvents();
        createFloatingHearts();
    }

    function setupEnvelopeClick() {
        envelope.addEventListener('click', function() {
            envelope.style.transform = 'scale(0.95)';
            setTimeout(() => {
                envelope.style.transform = 'scale(1)';
                openEnvelope();
            }, 150);
        });

        envelope.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.05)';
        });
        envelope.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    }

    // entrada
    function openEnvelope() {
        playLoveAudio();
        // ocultar sobre
        envelopeContainer.classList.add('fade-out');
        
        setTimeout(() => {
            envelopeContainer.style.display = 'none';
            mainContent.classList.remove('hidden');
            mainContent.classList.add('fade-in');
            
            window.scrollTo({ top: 0, behavior: 'smooth' });
            animateGalleryItems();
        }, 800);
    }
    // Audio
    function playLoveAudio() {
        if (loveAudio) {
            const playPromise = loveAudio.play();
            
            if (playPromise !== undefined) {
                playPromise
                    .then(() => {
                        isPlaying = true;
                        updatePlayButton();
                        console.log('Audio bueno');
                    })
                    .catch(error => {
                        console.log('Audio malo:', error);
                        showAudioError();
                    });
            }
        }
    }

    function setupToggleSections() {
        toggleButtons.forEach(button => {
            button.addEventListener('click', function() {
                const targetId = this.getAttribute('data-target');
                const targetContent = document.getElementById(targetId);
                
                if (targetContent) {
                    const isActive = targetContent.classList.contains('active');
                    document.querySelectorAll('.toggle-content').forEach(content => {
                        content.classList.remove('active');
                    });
                    if (!isActive) {
                        targetContent.classList.add('active');
                        setTimeout(() => {
                            targetContent.scrollIntoView({ 
                                behavior: 'smooth', 
                                block: 'nearest' 
                            });
                        }, 300);
                        animateContentCard(targetContent);
                    }
                    this.style.transform = 'scale(0.98)';
                    setTimeout(() => {
                        this.style.transform = 'scale(1)';
                    }, 150);
                }
            });
        });
    }

    // Controles musci
    function setupMusicControls() {
        if (playPauseBtn) {
            playPauseBtn.addEventListener('click', function() {
                if (loveAudio) {
                    if (isPlaying) {
                        loveAudio.pause();
                        isPlaying = false;
                    } else {
                        const playPromise = loveAudio.play();
                        if (playPromise !== undefined) {
                            playPromise
                                .then(() => {
                                    isPlaying = true;
                                })
                                .catch(error => {
                                    console.log('Audio play failed:', error);
                                    showAudioError();
                                });
                        }
                    }
                    updatePlayButton();
                }
            });
        }
    }

    function setupAudioEvents() {
        if (loveAudio) {
            loveAudio.addEventListener('loadeddata', function() {
                audioLoaded = true;
                console.log('Audio loaded successfully');
            });

            loveAudio.addEventListener('ended', function() {
                isPlaying = false;
                updatePlayButton();
            });

            loveAudio.addEventListener('pause', function() {
                isPlaying = false;
                updatePlayButton();
            });

            loveAudio.addEventListener('play', function() {
                isPlaying = true;
                updatePlayButton();
            });

            loveAudio.addEventListener('error', function(e) {
                console.log('Audio error:', e);
                showAudioError();
            });
        }
    }

    // pausa
    function updatePlayButton() {
        if (playPauseBtn) {
            if (isPlaying) {
                playPauseBtn.textContent = '⏸️ Pausar';
            } else {
                playPauseBtn.textContent = '▶️ Reproducir';
            }
        }
    }

    // error
    function showAudioError() {
        if (playPauseBtn) {
            playPauseBtn.textContent = ' Audio no disponible';
            playPauseBtn.style.background = 'linear-gradient(135deg, #666, #888)';
            setTimeout(() => {
                alert('te falta el audio crack, agregalo al js.');
            }, 500);
        }
    }

    // galeria
    function animateGalleryItems() {
        const galleryItems = document.querySelectorAll('.photo-container');
        
        galleryItems.forEach((item, index) => {
            setTimeout(() => {
                item.style.opacity = '0';
                item.style.transform = 'translateY(30px)';
                item.style.transition = 'all 6s ease';
                
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, 50);
                
            }, index * 200);
        });
    }

    function animateContentCard(contentElement) {
        const card = contentElement.querySelector('.content-card');
        if (card) {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                card.style.transition = 'all 6s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 100);
        }
    }

    function createFloatingHearts() {
        const hearts = ['💕', '❤️', '💖', '💗', '💝'];
        
        setInterval(() => {
            if (envelopeContainer.style.display !== 'none') {
                createFloatingHeart(hearts[Math.floor(Math.random() * hearts.length)]);
            }
        }, 3000);
    }

    function createFloatingHeart(heartEmoji) {
        const heart = document.createElement('div');
        heart.textContent = heartEmoji;
        heart.className = 'floating-heart';
        heart.style.cssText = `
            position: absolute;
            font-size: 1.5rem;
            pointer-events: none;
            z-index: 999;
            animation: floatUp 6s ease-out forwards;
            left: ${Math.random() * 90}%;
            top: 90%;
        `;
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes floatUp {
                0% {
                    opacity: 0;
                    transform: translateY(0) rotate(0deg);
                }
                10% {
                    opacity: 1;
                }
                90% {
                    opacity: 1;
                }
                100% {
                    opacity: 0;
                    transform: translateY(-100vh) rotate(360deg);
                }
            }
        `;
        
        if (!document.querySelector('#floating-heart-styles')) {
            style.id = 'floating-heart-styles';
            document.head.appendChild(style);
        }
        
        envelopeContainer.appendChild(heart);
        
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, 4000);
    }

    document.addEventListener('keydown', function(e) {
        if ((e.code === 'Space' || e.code === 'Enter') && envelopeContainer.style.display !== 'none') {
            e.preventDefault();
            openEnvelope();
        }
        
        if (e.code === 'Escape' && mainContent.classList.contains('fade-in')) {
            e.preventDefault();
            if (playPauseBtn) {
                playPauseBtn.click();
            }
        }
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    setTimeout(() => {
        document.querySelectorAll('.toggle-section, .photo-container').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'all 6s ease';
            observer.observe(el);
        });
    }, 1000);

    let touchStartY = 0;
    
    document.addEventListener('touchstart', function(e) {
        touchStartY = e.touches[0].clientY;
    });
    
    document.addEventListener('touchend', function(e) {
        const touchEndY = e.changedTouches[0].clientY;
        const diff = touchStartY - touchEndY;
        
        if (diff > 50 && envelopeContainer.style.display !== 'none') {
            openEnvelope();
        }
    });
    console.log('💕 La letra jalo chido! 💕');
    console.log('Agrega el mp3 a la carpeta tontito');
});

function createHeartParticles(x, y) {
    const colors = ['#ff69b4', '#ff1493', '#dc143c', '#ff6347'];
    
    for (let i = 0; i < 6; i++) {
        const particle = document.createElement('div');
        particle.innerHTML = '❤️';
        particle.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            font-size: 1rem;
            pointer-events: none;
            z-index: 9999;
            animation: heartParticle 6s ease-out forwards;
            color: ${colors[Math.floor(Math.random() * colors.length)]};
        `;
        
        const angle = (Math.PI * 2 * i) / 6;
        const velocity = 50 + Math.random() * 50;
        
        particle.style.setProperty('--dx', Math.cos(angle) * velocity + 'px');
        particle.style.setProperty('--dy', Math.sin(angle) * velocity + 'px');
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 1000);
    }
}

const particleStyles = document.createElement('style');
particleStyles.textContent = `
    @keyframes heartParticle {
        0% {
            opacity: 1;
            transform: translate(0, 0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(var(--dx), var(--dy)) scale(0);
        }
    }
`;
document.head.appendChild(particleStyles);

document.addEventListener('click', function(e) {
    if (e.target.classList.contains('envelope') || e.target.closest('.envelope')) {
        createHeartParticles(e.clientX, e.clientY);
    }
});
