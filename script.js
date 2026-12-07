document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.05)';
            navbar.style.padding = '0.5rem 0';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.padding = '1rem 0';
        }
    });

    // 2. Accordion Logic for "Cuidados" Section
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            // Toggle active class on header
            this.classList.toggle('active');
            
            // Get the content element
            const content = this.nextElementSibling;
            
            // Toggle max-height for animation
            if (content.style.maxHeight) {
                content.style.maxHeight = null;
            } else {
                content.style.maxHeight = content.scrollHeight + "px";
            }
            
            // Optional: Close other open accordions
            accordionHeaders.forEach(otherHeader => {
                if (otherHeader !== this && otherHeader.classList.contains('active')) {
                    otherHeader.classList.remove('active');
                    otherHeader.nextElementSibling.style.maxHeight = null;
                }
            });
        });
    });

    // 3. Scroll Reveal Animations (Intersection Observer)
    const fadeElements = document.querySelectorAll('.fade-up');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Triggers when 15% of element is visible
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once it's visible to animate only once
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    fadeElements.forEach(el => {
        observer.observe(el);
    });
    
    // 4. Instagram Feed Carousel & Live Interaction Logic
    let postsData = [
        {
            id: 1,
            image: 'imagens/WhatsApp Image 2026-05-17 at 10.23.41 PM (2).jpeg',
            likes: 342,
            liked: false,
            caption: 'Mandala ornamental em Fineline. Detalhes milimétricos que fluem com a anatomia do corpo. Agende seu horário!',
            comments: [
                { author: 'mariana.silva', text: 'Sem palavras para esse traço! Perfeito demais.' },
                { author: 'carlos_edu', text: 'Ficou extremamente simétrica. Trabalho de mestre!' }
            ]
        },
        {
            id: 2,
            image: 'imagens/WhatsApp Image 2026-05-17 at 10.23.41 PM.jpeg',
            likes: 512,
            liked: false,
            caption: 'Leão em Blackwork e traços finos. Força e arte eternizadas na pele. Obrigado pela confiança!',
            comments: [
                { author: 'igor.fracalossi', text: 'Minha próxima tattoo com certeza!' },
                { author: 'tassio_louzada', text: 'Melhor tatuador da região disparado!' }
            ]
        },
        {
            id: 3,
            image: 'imagens/WhatsApp Image 2026-05-17 at 10.23.40 PM.jpeg',
            likes: 289,
            liked: false,
            caption: 'Simetria e geometria sagrada. Cada linha calculada para um caimento corporal impecável.',
            comments: [
                { author: 'fernanda.gama', text: 'Amei cada detalhe desse projeto autoral!' }
            ]
        },
        {
            id: 4,
            image: 'imagens/WhatsApp Image 2026-05-17 at 10.23.36 PM (3).jpeg',
            likes: 418,
            liked: false,
            caption: 'Borboleta botânica e traço ultra-fino (fineline). Cicatrização impecável garantida.',
            comments: [
                { author: 'janete_campos', text: 'Super delicada! Traço maravilhoso.' },
                { author: 'beatriz.m', text: 'Que lindeza! Já quero fazer uma parecida.' }
            ]
        },
        {
            id: 5,
            image: 'imagens/WhatsApp Image 2026-05-17 at 10.23.39 PM (1).jpeg',
            likes: 195,
            liked: false,
            caption: 'Caveira botânica em pontilhismo e traço fino. Arte exclusiva e autoral.',
            comments: [
                { author: 'rodrigo.s', text: 'Muito brutal esse design autoral!' }
            ]
        },
        {
            id: 6,
            image: 'imagens/WhatsApp Image 2026-05-17 at 10.23.35 PM.jpeg',
            likes: 624,
            liked: false,
            caption: 'Fases da Lua minimalistas na coluna. Delicadeza extrema em cada linha.',
            comments: [
                { author: 'gabriela_lima', text: 'Ficou incrivelmente reta e delicada!' },
                { author: 'aline.silveira', text: 'Um dos trabalhos mais lindos que já vi.' }
            ]
        }
    ];

    const track = document.getElementById('instagram-carousel-track');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    let currentPosition = 0;
    const cardWidth = 304; // card (280) + gap (24)
    let highlightedCardId = null;

    function renderCarousel() {
        if (!track) return;
        track.innerHTML = '';
        
        postsData.forEach((post) => {
            const card = document.createElement('div');
            card.className = `instagram-card${highlightedCardId === post.id ? ' highlight' : ''}`;
            card.dataset.id = post.id;
            
            // Build comments HTML
            const commentsHtml = post.comments.map(c => `
                <div class="instagram-comment">
                    <span class="instagram-comment-author">${c.author}</span>${c.text}
                </div>
            `).join('');
 
            card.innerHTML = `
                <div class="instagram-card-header">
                    <img class="instagram-card-avatar" src="imagens/WhatsApp Image 2026-05-17 at 10.23.44 PM.jpeg" alt="Paulo Marcus">
                    <div class="instagram-card-user-info">
                        <a href="https://instagram.com/paulomarcus.tattoo" target="_blank" class="instagram-card-username">paulomarcus.tattoo</a>
                        <span class="instagram-card-location">Itamaraju, Bahia</span>
                    </div>
                </div>
                <div class="instagram-card-image-wrapper">
                    <img class="instagram-card-image" src="${post.image}" alt="Tatuagem do Portfólio">
                </div>
                <div class="instagram-card-actions">
                    <button class="instagram-card-action-btn like-btn ${post.liked ? 'liked' : ''}" aria-label="Curtir">
                        ${post.liked ? '❤️' : '🤍'}
                    </button>
                    <button class="instagram-card-action-btn" aria-label="Comentar" onclick="this.closest('.instagram-card').querySelector('.instagram-card-input').focus()">
                        💬
                    </button>
                    <a href="https://wa.me/5511959580702" target="_blank" class="instagram-card-action-btn" style="text-decoration:none;" aria-label="Compartilhar no WhatsApp">
                        ✈️
                    </a>
                </div>
                <div class="instagram-card-likes">${post.likes} curtidas</div>
                <div class="instagram-card-caption">
                    <span class="instagram-card-caption-username">paulomarcus.tattoo</span>${post.caption}
                </div>
                <div class="instagram-card-comments">
                    ${commentsHtml}
                </div>
                <div class="instagram-card-input-area">
                    <input type="text" class="instagram-card-input" placeholder="Escreva um comentário..." aria-label="Adicionar comentário">
                    <button class="instagram-card-send-btn">Publicar</button>
                </div>
            `;

            // Like event
            const likeBtn = card.querySelector('.like-btn');
            likeBtn.addEventListener('click', () => {
                post.liked = !post.liked;
                if (post.liked) {
                    post.likes++;
                    likeBtn.classList.add('liked');
                    likeBtn.textContent = '❤️';
                } else {
                    post.likes--;
                    likeBtn.classList.remove('liked');
                    likeBtn.textContent = '🤍';
                }
                card.querySelector('.instagram-card-likes').textContent = `${post.likes} curtidas`;
            });

            // Comment events
            const sendBtn = card.querySelector('.instagram-card-send-btn');
            const input = card.querySelector('.instagram-card-input');
            
            const handleCommentSubmit = () => {
                const text = input.value.trim();
                if (text === '') return;

                // Add comment
                post.comments.push({ author: 'Você', text: text });
                
                // Move this post to the top of the array!
                const postIndex = postsData.findIndex(p => p.id === post.id);
                if (postIndex > -1) {
                    postsData.splice(postIndex, 1);
                    postsData.unshift(post); // Insert at index 0
                }

                // Highlight this card and scroll to front
                highlightedCardId = post.id;
                currentPosition = 0;
                track.style.transform = `translateX(0px)`;
                
                // Re-render and apply transitions
                renderCarousel();

                // Clear highlights after animation ends
                setTimeout(() => {
                    const activeCard = track.querySelector(`.instagram-card[data-id="${post.id}"]`);
                    if (activeCard) activeCard.classList.remove('highlight');
                    highlightedCardId = null;
                }, 1500);
            };

            sendBtn.addEventListener('click', handleCommentSubmit);
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') handleCommentSubmit();
            });

            track.appendChild(card);
        });
    }

    // Carousel buttons navigation
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            const maxScroll = track.scrollWidth - track.parentElement.clientWidth;
            currentPosition = Math.max(currentPosition - cardWidth, 0);
            track.style.transform = `translateX(-${currentPosition}px)`;
        });

        nextBtn.addEventListener('click', () => {
            const maxScroll = track.scrollWidth - track.parentElement.clientWidth;
            currentPosition = Math.min(currentPosition + cardWidth, maxScroll > 0 ? maxScroll : 0);
            track.style.transform = `translateX(-${currentPosition}px)`;
        });
    }

    // Carrega o feed do Instagram dinamicamente via Behold
    const BEHOLD_FEED_URL = 'https://feeds.behold.so/0h0K6THpbYJmqqJJRfPY';
    fetch(BEHOLD_FEED_URL, { cache: 'no-store' })
        .then(response => {
            if (!response.ok) throw new Error('Não foi possível carregar o feed do Instagram.');
            return response.json();
        })
        .then(data => {
            const rawPosts = Array.isArray(data) ? data : (data.posts || data.data || []);
            const normalized = rawPosts
                .map((p, index) => {
                    const sizes = p.sizes || {};
                    const imageUrl = (sizes.medium && sizes.medium.mediaUrl) || p.mediaUrl || p.thumbnailUrl || p.image || '';
                    if (!imageUrl) return null;
                    return {
                        id: p.id || `behold-${index + 1}`,
                        image: imageUrl,
                        likes: typeof p.likeCount === 'number' ? p.likeCount : (typeof p.likes === 'number' ? p.likes : 0),
                        liked: false,
                        caption: String(p.caption || ''),
                        permalink: p.permalink || '',
                        timestamp: p.timestamp || '',
                        comments: Array.isArray(p.comments) ? p.comments : []
                    };
                })
                .filter(Boolean);

            if (normalized.length > 0) {
                postsData = normalized;
            }
            renderCarousel();
        })
        .catch(err => {
            console.warn('Usando feed de backup local:', err.message);
            renderCarousel();
        });
});
