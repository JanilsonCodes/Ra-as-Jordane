// ---------- CONFIG: substitui pelos dados reais ----------
const CONFIG = {
    whatsappNumber: "2389999999", // TODO: substitui pelo número de WhatsApp do Jordane (formato: código do país + número, sem + nem espaços)
    lat: null,   // TODO: coloca a latitude real, ex: 14.9330
    lng: null    // TODO: coloca a longitude real, ex: -23.4890
};

// Se lat/lng forem definidos, atualiza o mapa para o ponto exato
if (CONFIG.lat && CONFIG.lng) {
    document.getElementById('mapaEmbed').src =
        `https://www.google.com/maps?q=${CONFIG.lat},${CONFIG.lng}&output=embed`;
}

// ---------- Imagens reais dos penteados ----------
// Fácil de trocar depois: basta atualizar os links abaixo.
const IMAGES = {
    locks: 'https://i.pinimg.com/736x/f7/da/0e/f7da0e0a69a8f6f38199669ea950977d.jpg',
    barrel: 'https://i.pinimg.com/736x/41/f0/e8/41f0e8a5c4014e6dff511b34060f295e.jpg',
    twist: 'https://i.pinimg.com/736x/fd/c0/82/fdc08232f37965c1e67739480bcd4190.jpg',
    manutencao: 'https://i.pinimg.com/1200x/d6/07/72/d607721c1b421897c6ee5bf779170041.jpg',
    pintar: 'https://i.pinimg.com/736x/44/d9/2f/44d92fd5da4d297c29610a3d277a3edb.jpg',
    cortar: 'https://i.pinimg.com/736x/ef/b5/a5/efb5a5bf7fc20e10696309406d9e57b3.jpg'
};
const IMAGE_LIST = Object.values(IMAGES);

// ---------- Vídeos reais dos trabalhos ----------
const VIDEOS = [
    'https://res.cloudinary.com/ghdagtxx/video/upload/v1785977500/cliplatch-DZ8aPchAA0_-720p_ph6m2v.mp4',
    'https://res.cloudinary.com/ghdagtxx/video/upload/v1785977481/cliplatch-DZikHo6g9zl-720p_bitqso.mp4',
    'https://res.cloudinary.com/ghdagtxx/video/upload/v1785977470/cliplatch-DZbEvckoPvu-720p_ufnypk.mp4',
    'https://res.cloudinary.com/ghdagtxx/video/upload/v1785977438/cliplatch-DVMon-mCHQI-720p_hhou47.mp4',
    'https://res.cloudinary.com/ghdagtxx/video/upload/v1785977431/cliplatch-DZMk7tmgfia-720p_mohwyl.mp4',
    'https://res.cloudinary.com/ghdagtxx/video/upload/v1785977429/cliplatch-DZW3Nn5ge9d-720p_ofjiny.mp4'
];

// Faixa de imagens no topo (marquee) — duas fileiras, sentido oposto
const row1 = document.getElementById('marqueeRow1');
const row2 = document.getElementById('marqueeRow2');
function buildMarqueeRow(el, imgs) {
    const html = imgs.map(src => `<img src="${src}" alt="Penteado" loading="lazy">`).join('');
    el.innerHTML = html + html; // duplicado para loop infinito sem cortes
}
buildMarqueeRow(row1, IMAGE_LIST);
buildMarqueeRow(row2, [...IMAGE_LIST].reverse());

// Grid de imagens de fundo do hero
const heroBg = document.getElementById('heroBgImgs');
heroBg.innerHTML = IMAGE_LIST.map(src => `<img src="${src}" alt="">`).join('');

// Fundo dos cartões de serviço (mesma ordem: Locks, Barrel Twist, Twist, Manutenção, Pintar, Cortar)
document.querySelectorAll('.servico-card').forEach((card, i) => {
    card.style.backgroundImage = `url(${IMAGE_LIST[i] || IMAGE_LIST[0]})`;
});

// Gera a imagem de capa (poster) automaticamente a partir do próprio vídeo do Cloudinary,
// assim a pessoa nunca vê um quadrado preto enquanto o vídeo carrega.
function posterFromCloudinary(url) {
    return url.replace('/upload/', '/upload/so_0/').replace(/\.mp4$/i, '.jpg');
}

// Cartões de vídeo da roleta
const reelTrack = document.getElementById('reelTrack');
reelTrack.innerHTML = VIDEOS.map(src => `
    <div class="reel-card">
      <div class="video-wrap">
        <img class="video-poster" src="${posterFromCloudinary(src)}" alt="" loading="eager">
        <video src="${src}" muted loop playsinline autoplay preload="auto" poster="${posterFromCloudinary(src)}"></video>
        <span class="video-spinner"></span>
        <span class="play-badge">Jordane Tavares</span>
      </div>
    </div>
  `).join('');

// Garante autoplay real (alguns navegadores ignoram o atributo autoplay em vídeos
// criados via innerHTML) e esconde o spinner só quando o vídeo já está pronto para tocar.
function primeVideo(video) {
    const wrap = video.closest('.video-wrap');
    const startPlayback = () => { video.play().catch(() => { }); };

    if (video.readyState >= 3) { // já tem dados suficientes
        wrap.classList.add('is-ready');
        startPlayback();
    } else {
        video.addEventListener('canplay', () => {
            wrap.classList.add('is-ready');
            startPlayback();
        }, { once: true });
    }
    video.load();
}
document.querySelectorAll('#reelTrack video').forEach(primeVideo);

// Reforça o play sempre que o vídeo entra na tela (alguns navegadores pausam
// vídeos fora do ecrã para poupar bateria/dados).
const videoVisibilityObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        const video = entry.target;
        if (entry.isIntersecting) { video.play().catch(() => { }); }
    });
}, { threshold: 0.4 });
document.querySelectorAll('#reelTrack video').forEach(v => videoVisibilityObserver.observe(v));

// ---------- Reveal on scroll ----------
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

// ---------- Hero mini preview: clone first reel card ----------
const anchor = document.getElementById('hero-reel-anchor');
const firstCard = reelTrack.querySelector('.reel-card');
if (anchor && firstCard) {
    const clone = firstCard.cloneNode(true);
    clone.style.width = '100%';
    const cloneVideo = clone.querySelector('video');
    if (cloneVideo) {
        cloneVideo.muted = true;
        anchor.appendChild(clone);
        primeVideo(cloneVideo);
    } else {
        anchor.appendChild(clone);
    }
}

// ---------- Reel controls ----------
const track = document.getElementById('reelTrack');
const cards = () => Array.from(track.children);
const dotsWrap = document.getElementById('reelDots');
cards().forEach((_, i) => {
    const d = document.createElement('span');
    if (i === 0) d.classList.add('active');
    dotsWrap.appendChild(d);
});

function cardWidth() {
    const c = track.querySelector('.reel-card');
    return c ? c.offsetWidth + 22 : 320;
}
function updateDots() {
    const idx = Math.round(track.scrollLeft / cardWidth());
    Array.from(dotsWrap.children).forEach((d, i) => d.classList.toggle('active', i === idx));
}
document.getElementById('reelNext').addEventListener('click', () => {
    track.scrollBy({ left: cardWidth(), behavior: 'smooth' });
});
document.getElementById('reelPrev').addEventListener('click', () => {
    track.scrollBy({ left: -cardWidth(), behavior: 'smooth' });
});
track.addEventListener('scroll', () => { window.requestAnimationFrame(updateDots); });

// Autoplay rotation (pauses on hover/touch)
let autoplay = setInterval(() => {
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (track.scrollLeft >= maxScroll - 10) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
        track.scrollBy({ left: cardWidth(), behavior: 'smooth' });
    }
}, 5500);
['mouseenter', 'touchstart'].forEach(evt => track.addEventListener(evt, () => clearInterval(autoplay)));

// ---------- Form: sexo pills ----------
let sexoSelecionado = null;
document.querySelectorAll('.pill[data-sexo]').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.pill[data-sexo]').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        sexoSelecionado = btn.dataset.sexo;
    });
});

// ---------- Form: penteado chips ----------
let penteadoSelecionado = null;
const penteadoLabel = document.getElementById('penteadoEscolhido');
document.querySelectorAll('.chip[data-penteado]').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.chip[data-penteado]').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        penteadoSelecionado = btn.dataset.penteado;
        penteadoLabel.textContent = penteadoSelecionado;
    });
});

// ---------- Toast ----------
function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3200);
}

// ---------- Submit -> WhatsApp ----------
document.getElementById('pedidoForm').addEventListener('submit', (e) => {
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const idade = document.getElementById('idade').value.trim();
    const insta = document.getElementById('insta').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const data = document.getElementById('data').value;
    const hora = document.getElementById('hora').value;

    if (!nome || !idade || !telefone || !data || !hora) {
        showToast('Preenche todos os campos obrigatórios.');
        return;
    }
    if (!sexoSelecionado) {
        showToast('Escolhe o sexo.');
        return;
    }
    if (!penteadoSelecionado) {
        showToast('Escolhe o penteado desejado.');
        return;
    }

    const dataFormatada = data.split('-').reverse().join('/');

    const mensagem =
        `Olá Jordane! Quero marcar um penteado:

Nome: ${nome}
Idade: ${idade}
Sexo: ${sexoSelecionado === 'M' ? 'Masculino' : 'Feminino'}
Penteado: ${penteadoSelecionado}
Instagram: ${insta || '-'}
Telefone: ${telefone}
Data: ${dataFormatada}
Hora: ${hora}`;

    const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, '_blank');
    showToast('Pedido pronto! Abrindo o WhatsApp...');
});