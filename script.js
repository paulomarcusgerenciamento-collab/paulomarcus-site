document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 40) {
                navbar.classList.add('is-scrolled');
            } else {
                navbar.classList.remove('is-scrolled');
            }
        });
    }

    // 2. Accordion Logic for "Guia de Cicatrização"
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    accordionHeaders.forEach(header => {
        header.addEventListener('click', function () {
            this.classList.toggle('active');
            const content = this.nextElementSibling;
            if (content.style.maxHeight) {
                content.style.maxHeight = null;
            } else {
                content.style.maxHeight = content.scrollHeight + 'px';
            }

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
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
            }
        });
    }, { root: null, rootMargin: '0px', threshold: 0.12 });

    fadeElements.forEach(el => observer.observe(el));

    // 4. Portfólio automático via Instagram (Behold)
    const BEHOLD_FEED_URL = 'https://feeds.behold.so/0h0K6THpbYJmqqJJRfPY';
    const WHATSAPP_NUMBER = '5573998413055';

    // Snapshot de segurança com posts reais caso o feed falhe temporariamente
    const FALLBACK_POSTS = [
        {
            id: '18292530667292551',
            mediaType: 'CAROUSEL_ALBUM',
            timestamp: '2026-12-05T23:56:47+0000',
            permalink: 'https://www.instagram.com/p/DglgrntkZZm/',
            sizes: {
                medium: { mediaUrl: 'https://behold.pictures/eyJ1IjoiY3RsYktLUVJRNk9OSnE1M0dTU3dBUVd5ZGFsMiIsImYiOiIwaDBLNlRIcGJZSm1xcUpKUmZQWSIsInAiOiIxODI5MjUzMDY2NzI5MjU1MSIsImgiOiIxMThrdW05In0.jpg?class=originalMedium' },
                large: { mediaUrl: 'https://behold.pictures/eyJ1IjoiY3RsYktLUVJRNk9OSnE1M0dTU3dBUVd5ZGFsMiIsImYiOiIwaDBLNlRIcGJZSm1xcUpKUmZQWSIsInAiOiIxODI5MjUzMDY2NzI5MjU1MSIsImgiOiIxMThrdW05In0.jpg?class=originalLarge' }
            },
            caption: '🕊️ O Rique me procurou para reformar as letras do braço, mas elas estavam ruins demais: desalinhadas e feitas com máquina caseira.\n\nSugeri cobrir com um desenho que ele gostasse. Ele escolheu a pomba da capa do _Direto do Campo de Extermínio_, do Facção Central, com os detalhes de sangue igual à capa, só que em preto e cinza.\n\nCobri as letras de baixo. Só ficaram as 2 de cima, que ele volta depois pra corrigir.\n\nGostou? Orçamentos no direct.\n\n#FacçãoCentral #CoverUp #PauloMarcusTattoo'
        },
        {
            id: '18137866555786386',
            mediaType: 'IMAGE',
            timestamp: '2026-12-02T22:01:16+0000',
            permalink: 'https://www.instagram.com/p/DgdlEg1pmRh/',
            sizes: {
                medium: { mediaUrl: 'https://behold.pictures/eyJ1IjoiY3RsYktLUVJRNk9OSnE1M0dTU3dBUVd5ZGFsMiIsImYiOiIwaDBLNlRIcGJZSm1xcUpKUmZQWSIsInAiOiIxODEzNzg2NjU1NTc4NjM4NiIsImgiOiIxZm5pbnd1In0.jpg?class=originalMedium' },
                large: { mediaUrl: 'https://behold.pictures/eyJ1IjoiY3RsYktLUVJRNk9OSnE1M0dTU3dBUVd5ZGFsMiIsImYiOiIwaDBLNlRIcGJZSm1xcUpKUmZQWSIsInAiOiIxODEzNzg2NjU1NTc4NjM4NiIsImgiOiIxZm5pbnd1In0.jpg?class=originalLarge' }
            },
            caption: '✨ Tudo passa. 🍃\n\nAlgumas fases chegam para nos ensinar, outras para nos transformar. Mas nenhuma delas dura para sempre.\n\nAssim como o vento leva as sementes, a vida também nos ensina a deixar ir, recomeçar e florescer novamente. 🌿\n\nUma tatuagem delicada, carregada de significado, para lembrar que até os momentos difíceis são passageiros.\n\nTudo passa. E tudo nos transforma. ❤️\n\n📩 Gostou dessa ideia? Entre em contato e vamos transformar seu significado em uma arte única!\n\n#TattooFineline #TatuagemDelicada #TudoPassa #TatuagemFeminina #FineLineTattoo'
        },
        {
            id: '18178850245409466',
            mediaType: 'IMAGE',
            timestamp: '2026-11-27T18:17:15+0000',
            permalink: 'https://www.instagram.com/p/DgQTdbJxyqL/',
            sizes: {
                medium: { mediaUrl: 'https://behold.pictures/eyJ1IjoiY3RsYktLUVJRNk9OSnE1M0dTU3dBUVd5ZGFsMiIsImYiOiIwaDBLNlRIcGJZSm1xcUpKUmZQWSIsInAiOiIxODE3ODg1MDI0NTQwOTQ2NiIsImgiOiIxcG4xdDF0In0.jpg?class=originalMedium' },
                large: { mediaUrl: 'https://behold.pictures/eyJ1IjoiY3RsYktLUVJRNk9OSnE1M0dTU3dBUVd5ZGFsMiIsImYiOiIwaDBLNlRIcGJZSm1xcUpKUmZQWSIsInAiOiIxODE3ODg1MDI0NTQwOTQ2NiIsImgiOiIxcG4xdDF0In0.jpg?class=originalLarge' }
            },
            caption: 'Delicadeza nos detalhes, personalidade na composição. ✨\n\nUma tattoo minimalista, com traços finos e elementos ornamentais que se encontram em uma composição leve e harmoniosa.\n\nÀs vezes, são os pequenos detalhes que fazem uma tatuagem se destacar. 🖤\n\nTem uma ideia de tattoo? Me chama no direct e vamos conversar sobre seu projeto.\n\nPaulo Marcus Tattoo\n\n#FinelineTattoo #TattooDelicada #PauloMarcusTattoo #OrçamentoTattoo'
        },
        {
            id: '17876150613637562',
            mediaType: 'IMAGE',
            timestamp: '2026-11-21T19:44:35+0000',
            permalink: 'https://www.instagram.com/p/DgBArzYhEr-/',
            sizes: {
                medium: { mediaUrl: 'https://behold.pictures/eyJ1IjoiY3RsYktLUVJRNk9OSnE1M0dTU3dBUVd5ZGFsMiIsImYiOiIwaDBLNlRIcGJZSm1xcUpKUmZQWSIsInAiOiIxNzg3NjE1MDYxMzYzNzU2MiIsImgiOiIxb3Q1YnN5In0.jpg?class=originalMedium' },
                large: { mediaUrl: 'https://behold.pictures/eyJ1IjoiY3RsYktLUVJRNk9OSnE1M0dTU3dBUVd5ZGFsMiIsImYiOiIwaDBLNlRIcGJZSm1xcUpKUmZQWSIsInAiOiIxNzg3NjE1MDYxMzYzNzU2MiIsImgiOiIxb3Q1YnN5In0.jpg?class=originalLarge' }
            },
            caption: 'Alguns sentimentos são tão grandes que merecem ficar marcados para sempre. ❤️\n\nUma homenagem da Vitória para sua mãe, transformada em tatuagem. Um carinho que vai muito além de palavras e que agora ela carrega na pele, pertinho dela, todos os dias.\n\nPorque amor de mãe é assim: a gente leva no coração e, às vezes, também na pele. ❤️\n\nPaulo Marcus Tattoo\n\n#TatuagemComSignificado #AmorDeMãe #FineLine'
        },
        {
            id: '18100121468344411',
            mediaType: 'CAROUSEL_ALBUM',
            timestamp: '2026-10-28T23:08:53+0000',
            permalink: 'https://www.instagram.com/p/DfDk_hLEesU/',
            sizes: {
                medium: { mediaUrl: 'https://behold.pictures/eyJ1IjoiY3RsYktLUVJRNk9OSnE1M0dTU3dBUVd5ZGFsMiIsImYiOiIwaDBLNlRIcGJZSm1xcUpKUmZQWSIsInAiOiIxODEwMDEyMTQ2ODM0NDQxMSIsImgiOiIxZ3B3aW5rIn0.jpg?class=originalMedium' },
                large: { mediaUrl: 'https://behold.pictures/eyJ1IjoiY3RsYktLUVJRNk9OSnE1M0dTU3dBUVd5ZGFsMiIsImYiOiIwaDBLNlRIcGJZSm1xcUpKUmZQWSIsInAiOiIxODEwMDEyMTQ2ODM0NDQxMSIsImgiOiIxZ3B3aW5rIn0.jpg?class=originalLarge' }
            },
            caption: '🖤 Uma nova história para uma tatuagem que já não representava o cliente.\n\nEsse trabalho começou com um desafio: cobrir uma tatuagem antiga que ele já não gostava.\n\nAntes de começar, sentamos, conversamos e analisamos as possibilidades para encontrar um desenho que funcionasse bem na cobertura, respeitando o espaço e aproveitando os elementos necessários para chegar ao melhor resultado.\n\nEstamos agora na terceira sessão, trabalhando nos detalhes e na evolução do projeto.\n\nUma cobertura exige planejamento, estratégia e paciência. Não é simplesmente esconder uma tatuagem antiga, mas encontrar uma solução que faça sentido para quem vai carregar esse desenho na pele.\n\nE seguimos evoluindo, sessão após sessão. 👊\n\n#CoverUp #CoberturaDeTatuagem #PauloMarcusTattoo'
        },
        {
            id: '17942379816365096',
            mediaType: 'IMAGE',
            timestamp: '2026-10-21T21:17:17+0000',
            permalink: 'https://www.instagram.com/p/DexWpvJO2Vy/',
            sizes: {
                medium: { mediaUrl: 'https://behold.pictures/eyJ1IjoiY3RsYktLUVJRNk9OSnE1M0dTU3dBUVd5ZGFsMiIsImYiOiIwaDBLNlRIcGJZSm1xcUpKUmZQWSIsInAiOiIxNzk0MjM3OTgxNjM2NTA5NiIsImgiOiIxcG4xYms0In0.jpg?class=originalMedium' },
                large: { mediaUrl: 'https://behold.pictures/eyJ1IjoiY3RsYktLUVJRNk9OSnE1M0dTU3dBUVd5ZGFsMiIsImYiOiIwaDBLNlRIcGJZSm1xcUpKUmZQWSIsInAiOiIxNzk0MjM3OTgxNjM2NTA5NiIsImgiOiIxcG4xYms0In0.jpg?class=originalLarge' }
            },
            caption: '🖤 Uma homenagem que vai muito além da pele.\n\nExistem pessoas que partem, mas deixam marcas que o tempo jamais consegue apagar. Esta tatuagem representa o amor, a saudade e a conexão eterna entre Filipe e seu pai, José Resende. ❤️‍🩹\n\nUma lembrança carregada de significado, eternizada na pele para manter viva a memória de quem sempre fará parte da sua história.\n\nObrigado, Filipe, pela confiança em meu trabalho para eternizar uma homenagem tão especial. 🙏🏻🖤\n\nA saudade permanece, o amor é eterno e algumas histórias merecem ser eternizadas para sempre.\n\n🖋️ Retrato realista em preto e cinza.\n\n📍 Paulo Marcus Tattoo\n\n#PauloMarcusTattoo #RealismoBlackAndGrey #TatuagemRealista #TatuagemMemorial #HomenagemEterna TattooPortrait TattooBrasil ArteNaPele'
        }
    ];

    const portfolioGrid = document.getElementById('portfolio-grid');
    const modal = document.getElementById('portfolio-modal');
    const modalMedia = document.getElementById('portfolio-modal-media');
    const modalPrev = document.getElementById('portfolio-modal-prev');
    const modalNext = document.getElementById('portfolio-modal-next');
    const modalCounter = document.getElementById('portfolio-modal-counter');
    const modalTitle = document.getElementById('portfolio-modal-title');
    const modalDate = document.getElementById('portfolio-modal-date');
    const modalMeta = document.getElementById('portfolio-modal-meta');
    const modalCaption = document.getElementById('portfolio-modal-caption');
    const modalBudget = document.getElementById('portfolio-modal-budget');
    const modalIg = document.getElementById('portfolio-modal-ig');
    const modalClose = document.getElementById('portfolio-modal-close');

    let modalMediaItems = [];
    let modalMediaIndex = 0;
    let lastTriggerBtn = null;

    function isSafeUrl(url) {
        return typeof url === 'string' && /^https?:\/\//i.test(url.trim());
    }

    function isVideoUrl(url) {
        return typeof url === 'string' && /\.(mp4|mov|webm)(\?|$)/i.test(url);
    }

    function formatPostDate(timestamp) {
        if (!timestamp) return '';
        const isoFixed = String(timestamp).replace(/([+-]\d{2})(\d{2})$/, '$1:$2');
        const date = new Date(isoFixed);
        if (Number.isNaN(date.getTime())) return '';
        return new Intl.DateTimeFormat('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            timeZone: 'America/Sao_Paulo'
        }).format(date);
    }

    function cleanInvalidValue(val) {
        if (val === undefined || val === null) return '';
        const cleaned = String(val).trim();
        if (!cleaned || /^(undefined|null)$/i.test(cleaned)) return '';
        return cleaned;
    }

    function stripEdgeSymbols(str) {
        return String(str || '')
            .replace(/^[\s\uFE0F\u200D\u2600-\u27BF\p{Extended_Pictographic}]+/gu, '')
            .replace(/[\s\uFE0F\u200D\u2600-\u27BF\p{Extended_Pictographic}]+$/gu, '')
            .trim();
    }

    function isOnlyHashtags(line) {
        return /^(?:#[^\s#]+[\s,]*)+$/u.test(line.trim());
    }

    function matchLabel(line) {
        const estiloMatch = line.match(/^estilo\s*:\s*(.*)$/i);
        if (estiloMatch) return { key: 'estilo', value: cleanInvalidValue(estiloMatch[1]) };
        const tamanhoMatch = line.match(/^tamanho\s*:\s*(.*)$/i);
        if (tamanhoMatch) return { key: 'tamanho', value: cleanInvalidValue(tamanhoMatch[1]) };
        const localMatch = line.match(/^local(?:\s+do\s+corpo)?\s*:\s*(.*)$/i);
        if (localMatch) return { key: 'local', value: cleanInvalidValue(localMatch[1]) };
        return null;
    }

    function truncateWords(text, maxChars) {
        const clean = String(text || '').replace(/\s+/g, ' ').trim();
        if (clean.length <= maxChars) return clean;
        const slice = clean.slice(0, maxChars + 1);
        const lastSpace = slice.lastIndexOf(' ');
        if (lastSpace > 0) {
            return slice.slice(0, lastSpace).replace(/[,;:\-–—]+$/, '').trim();
        }
        return clean.slice(0, maxChars).trim();
    }

    function extractTitleCandidate(firstLine) {
        let s = firstLine.replace(/(?:\s+#[^\s#]+)+\s*$/g, '').trim();
        s = stripEdgeSymbols(s);
        if (!s || isOnlyHashtags(s)) return '';
        const firstSentence = s.match(/^(.+?[.!?])(?:\s|$)/);
        if (firstSentence && s.length > firstSentence[1].trim().length) {
            return firstSentence[1].trim();
        }
        return s;
    }

    function sanitizeModalCaption(text) {
        const lines = String(text || '').replace(/\r\n?/g, '\n').split('\n');
        const filtered = lines.filter(line => !/or[çc]amentos?\s+no\s+direct/i.test(line));
        return filtered.join('\n').replace(/\n{3,}/g, '\n\n').trim();
    }

    function parseCaption(rawCaption) {
        const normalized = String(rawCaption || '').replace(/\r\n?/g, '\n');
        const trimmedFull = normalized.trim();
        if (!trimmedFull) {
            return {
                hasRealTitle: false,
                title: 'Trabalho de Paulo Marcus',
                preCaption: '',
                estilo: '',
                tamanho: '',
                local: '',
                fullCaption: ''
            };
        }

        const blankMatch = normalized.match(/\n\s*\n/);
        const headerBlock = blankMatch ? normalized.slice(0, blankMatch.index) : normalized;
        const headerLines = headerBlock.split('\n').map(l => l.trim()).filter(Boolean);

        const labels = { estilo: '', tamanho: '', local: '' };
        const seenLabels = { estilo: false, tamanho: false, local: false };

        headerLines.forEach(line => {
            const matched = matchLabel(line);
            if (matched && !seenLabels[matched.key]) {
                seenLabels[matched.key] = true;
                labels[matched.key] = matched.value;
            }
        });

        let hasRealTitle = false;
        let title = 'Trabalho de Paulo Marcus';
        let preCaption = '';

        if (headerLines.length > 0 && !matchLabel(headerLines[0]) && !isOnlyHashtags(headerLines[0])) {
            const candidate = extractTitleCandidate(headerLines[0]);
            if (candidate && !/^(undefined|null)$/i.test(candidate)) {
                hasRealTitle = true;
                title = candidate;
            }
        }

        if (hasRealTitle && headerLines.length >= 2) {
            const secondLine = headerLines[1];
            if (!matchLabel(secondLine) && !isOnlyHashtags(secondLine)) {
                let pre = stripEdgeSymbols(secondLine.replace(/^["“”'«»]+|["“”'«»]+$/g, '').trim());
                if (pre && !/^(undefined|null)$/i.test(pre)) {
                    if (pre.length > 90) {
                        const firstSentence = pre.match(/^(.{10,90}?[.!?])(?:\s|$)/);
                        pre = firstSentence ? firstSentence[1].trim() : truncateWords(pre, 90);
                    }
                    preCaption = pre;
                }
            }
        }

        return {
            hasRealTitle,
            title,
            preCaption,
            estilo: labels.estilo,
            tamanho: labels.tamanho,
            local: labels.local,
            fullCaption: sanitizeModalCaption(trimmedFull)
        };
    }

    function buildWhatsAppUrl(parsed, dateStr, permalink) {
        const metaComma = [parsed.estilo, parsed.tamanho, parsed.local].filter(Boolean).join(', ');
        let detailLine = '';
        if (parsed.hasRealTitle) {
            detailLine = metaComma ? `“${parsed.title}” — ${metaComma}` : `“${parsed.title}”`;
        } else {
            detailLine = `Vi um trabalho seu no site (post de ${dateStr || 'seu Instagram'})`;
            if (metaComma) detailLine += ` — ${metaComma}`;
        }

        const lines = [
            'Olá, Paulo! Vi essa tatuagem no seu site e quero um orçamento parecido:',
            '',
            detailLine
        ];
        if (isSafeUrl(permalink)) {
            lines.push(`Post: ${permalink}`);
        }
        lines.push('', 'Pode me passar valor e disponibilidade?');

        return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    }

    function extractMedia(post) {
        const sizes = post.sizes || {};
        const fallbackImg = (sizes.large && sizes.large.mediaUrl) ||
            (sizes.medium && sizes.medium.mediaUrl) ||
            (sizes.small && sizes.small.mediaUrl) ||
            post.thumbnailUrl ||
            (!isVideoUrl(post.mediaUrl) ? post.mediaUrl : '');

        let cardImage = fallbackImg;
        const children = Array.isArray(post.children) ? post.children : [];
        if (!cardImage && children.length > 0) {
            const c0 = children[0];
            const cSizes = c0.sizes || {};
            cardImage = (cSizes.large && cSizes.large.mediaUrl) ||
                (cSizes.medium && cSizes.medium.mediaUrl) ||
                c0.thumbnailUrl ||
                (!isVideoUrl(c0.mediaUrl) ? c0.mediaUrl : '');
        }

        let mediaItems = [];
        if (children.length > 0) {
            mediaItems = children
                .map(c => {
                    const cSizes = c.sizes || {};
                    const isVid = c.mediaType === 'VIDEO' || isVideoUrl(c.mediaUrl);
                    const poster = (cSizes.large && cSizes.large.mediaUrl) ||
                        (cSizes.medium && cSizes.medium.mediaUrl) ||
                        c.thumbnailUrl ||
                        cardImage;
                    const src = isVid
                        ? (c.mediaUrl || poster)
                        : ((cSizes.full && cSizes.full.mediaUrl) || (cSizes.large && cSizes.large.mediaUrl) || (cSizes.medium && cSizes.medium.mediaUrl) || c.mediaUrl || poster);
                    if (!isSafeUrl(src)) return null;
                    return { type: isVid && isVideoUrl(src) ? 'video' : 'image', src, poster };
                })
                .filter(Boolean);
        }

        if (mediaItems.length === 0 && isSafeUrl(cardImage)) {
            const isVid = post.mediaType === 'VIDEO' || isVideoUrl(post.mediaUrl);
            const fullSrc = isVid
                ? (post.mediaUrl || cardImage)
                : ((sizes.full && sizes.full.mediaUrl) || (sizes.large && sizes.large.mediaUrl) || (sizes.medium && sizes.medium.mediaUrl) || post.mediaUrl || cardImage);
            mediaItems = [{
                type: isVid && isVideoUrl(fullSrc) ? 'video' : 'image',
                src: isSafeUrl(fullSrc) ? fullSrc : cardImage,
                poster: cardImage
            }];
        }

        return { cardImage, mediaItems };
    }

    function normalizePost(post) {
        if (!post || typeof post !== 'object') return null;
        const { cardImage, mediaItems } = extractMedia(post);
        if (!isSafeUrl(cardImage)) return null;

        const parsed = parseCaption(post.caption);
        const dateStr = formatPostDate(post.timestamp);
        const permalink = isSafeUrl(post.permalink) ? post.permalink.trim() : '';
        const metaLine = [parsed.estilo, parsed.tamanho, parsed.local].filter(Boolean).join(' · ');
        const waUrl = buildWhatsAppUrl(parsed, dateStr, permalink);

        let altText = parsed.hasRealTitle ? `Tatuagem ${parsed.title}` : 'Tatuagem de Paulo Marcus';
        if (parsed.estilo) altText += `, ${parsed.estilo.toLowerCase()}`;
        if (parsed.local) altText += `, no ${parsed.local.toLowerCase()}`;

        return {
            id: post.id || permalink || cardImage,
            cardImage,
            mediaItems,
            title: parsed.title,
            hasRealTitle: parsed.hasRealTitle,
            dateStr,
            metaLine,
            preCaption: parsed.preCaption,
            fullCaption: parsed.fullCaption,
            permalink,
            waUrl,
            altText
        };
    }

    function renderModalSlide() {
        if (!modalMedia || !modalMediaItems.length) return;
        const item = modalMediaItems[modalMediaIndex];
        modalMedia.innerHTML = '';

        if (item.type === 'video') {
            const video = document.createElement('video');
            video.src = item.src;
            if (isSafeUrl(item.poster)) video.poster = item.poster;
            video.controls = true;
            video.playsInline = true;
            modalMedia.appendChild(video);
        } else {
            const img = document.createElement('img');
            img.src = item.src;
            img.alt = modalTitle ? modalTitle.textContent : 'Tatuagem de Paulo Marcus';
            modalMedia.appendChild(img);
        }

        const hasMultiple = modalMediaItems.length > 1;
        if (modalPrev) modalPrev.hidden = !hasMultiple;
        if (modalNext) modalNext.hidden = !hasMultiple;
        if (modalCounter) {
            modalCounter.hidden = !hasMultiple;
            if (hasMultiple) {
                modalCounter.textContent = `${modalMediaIndex + 1} / ${modalMediaItems.length}`;
            }
        }
    }

    function openModal(item, triggerBtn) {
        if (!modal) return;
        lastTriggerBtn = triggerBtn || null;
        modalMediaItems = item.mediaItems.length ? item.mediaItems : [{ type: 'image', src: item.cardImage }];
        modalMediaIndex = 0;

        if (modalTitle) modalTitle.textContent = item.title;
        if (modalDate) {
            modalDate.textContent = item.dateStr;
            modalDate.hidden = !item.dateStr;
        }
        if (modalMeta) {
            modalMeta.textContent = item.metaLine;
            modalMeta.hidden = !item.metaLine;
        }
        if (modalCaption) {
            modalCaption.textContent = item.fullCaption;
            modalCaption.hidden = !item.fullCaption;
        }
        if (modalBudget) {
            modalBudget.href = item.waUrl;
        }
        if (modalIg) {
            if (item.permalink) {
                modalIg.href = item.permalink;
                modalIg.hidden = false;
            } else {
                modalIg.hidden = true;
            }
        }

        renderModalSlide();
        modal.hidden = false;
        document.body.style.overflow = 'hidden';
        if (modalClose) modalClose.focus({ preventScroll: true });
    }

    function closeModal() {
        if (!modal || modal.hidden) return;
        modal.hidden = true;
        if (modalMedia) modalMedia.innerHTML = '';
        document.body.style.overflow = '';
        if (lastTriggerBtn && typeof lastTriggerBtn.focus === 'function') {
            lastTriggerBtn.focus({ preventScroll: true });
        }
    }

    if (modal) {
        modal.querySelectorAll('[data-modal-close]').forEach(el => {
            el.addEventListener('click', closeModal);
        });
        if (modalClose) modalClose.addEventListener('click', closeModal);
        if (modalPrev) {
            modalPrev.addEventListener('click', () => {
                if (modalMediaItems.length < 2) return;
                modalMediaIndex = (modalMediaIndex - 1 + modalMediaItems.length) % modalMediaItems.length;
                renderModalSlide();
            });
        }
        if (modalNext) {
            modalNext.addEventListener('click', () => {
                if (modalMediaItems.length < 2) return;
                modalMediaIndex = (modalMediaIndex + 1) % modalMediaItems.length;
                renderModalSlide();
            });
        }
        document.addEventListener('keydown', (e) => {
            if (modal.hidden) return;
            if (e.key === 'Escape') closeModal();
            if (e.key === 'ArrowLeft' && modalMediaItems.length > 1) {
                modalMediaIndex = (modalMediaIndex - 1 + modalMediaItems.length) % modalMediaItems.length;
                renderModalSlide();
            }
            if (e.key === 'ArrowRight' && modalMediaItems.length > 1) {
                modalMediaIndex = (modalMediaIndex + 1) % modalMediaItems.length;
                renderModalSlide();
            }
        });
    }

    function renderPortfolio(rawPosts) {
        if (!portfolioGrid) return;
        const items = (rawPosts || []).map(normalizePost).filter(Boolean);
        if (!items.length) return;

        const frag = document.createDocumentFragment();

        items.forEach(item => {
            const card = document.createElement('article');
            card.className = 'portfolio-card';

            const mediaWrap = document.createElement('div');
            mediaWrap.className = 'portfolio-card-media';

            const mediaBtn = document.createElement('button');
            mediaBtn.type = 'button';
            mediaBtn.className = 'portfolio-card-media-btn';
            mediaBtn.setAttribute('aria-label', `Ampliar ${item.title}`);

            const img = document.createElement('img');
            img.src = item.cardImage;
            img.alt = item.altText;
            img.loading = 'lazy';
            mediaBtn.appendChild(img);
            mediaBtn.addEventListener('click', () => openModal(item, mediaBtn));
            mediaWrap.appendChild(mediaBtn);
            card.appendChild(mediaWrap);

            const body = document.createElement('div');
            body.className = 'portfolio-card-body';

            const head = document.createElement('div');
            head.className = 'portfolio-card-head';

            const h3 = document.createElement('h3');
            h3.className = 'portfolio-card-title';
            h3.textContent = item.title;
            head.appendChild(h3);

            if (item.dateStr) {
                const time = document.createElement('time');
                time.className = 'portfolio-card-date';
                time.textContent = item.dateStr;
                head.appendChild(time);
            }
            body.appendChild(head);

            if (item.metaLine) {
                const meta = document.createElement('p');
                meta.className = 'portfolio-card-meta';
                meta.textContent = item.metaLine;
                body.appendChild(meta);
            }

            if (item.preCaption) {
                const pre = document.createElement('p');
                pre.className = 'portfolio-card-pre';
                pre.textContent = `“${item.preCaption}”`;
                body.appendChild(pre);
            }

            const actionWrap = document.createElement('div');
            actionWrap.className = 'portfolio-card-action';

            const budgetBtn = document.createElement('a');
            budgetBtn.className = 'portfolio-budget-btn';
            budgetBtn.href = item.waUrl;
            budgetBtn.target = '_blank';
            budgetBtn.rel = 'noopener noreferrer';
            budgetBtn.textContent = 'Pedir orçamento dessa ideia';
            actionWrap.appendChild(budgetBtn);
            body.appendChild(actionWrap);

            card.appendChild(body);
            frag.appendChild(card);
        });

        portfolioGrid.innerHTML = '';
        portfolioGrid.appendChild(frag);
    }

    if (portfolioGrid) {
        fetch(BEHOLD_FEED_URL, { cache: 'no-store' })
            .then(response => {
                if (!response.ok) throw new Error('Erro ao buscar feed Behold');
                return response.json();
            })
            .then(data => {
                const posts = Array.isArray(data) ? data : (data.posts || data.data || []);
                if (!posts.length) throw new Error('Feed Behold vazio');
                renderPortfolio(posts);
            })
            .catch(() => {
                renderPortfolio(FALLBACK_POSTS);
            });
    }
});
