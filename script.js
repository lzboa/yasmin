// 1. Sistema de Partículas (Corações flutuantes)
const canvas = document.getElementById('heartCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

class HeartParticle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + Math.random() * 100;
        this.size = Math.random() * 15 + 5;
        this.speedY = Math.random() * 1.5 + 0.5;
        this.opacity = Math.random() * 0.5 + 0.2;
    }

    draw() {
        ctx.fillStyle = `rgba(255, 51, 102, ${this.opacity})`;
        ctx.beginPath();
        // Desenha um coração simples
        ctx.moveTo(this.x, this.y);
        ctx.bezierCurveTo(this.x - this.size / 2, this.y - this.size / 2, this.x - this.size, this.y + this.size / 3, this.x, this.y + this.size);
        ctx.bezierCurveTo(this.x + this.size, this.y + this.size / 3, this.x + this.size / 2, this.y - this.size / 2, this.x, this.y);
        ctx.fill();
    }

    update() {
        this.y -= this.speedY;
        if (this.y < -20) this.y = canvas.height + 20;
    }
}

function init() {
    for (let i = 0; i < 50; i++) {
        particles.push(new HeartParticle());
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animate);
}

init();
animate();

// 2. Efeito de Brilho Dinâmico (Glow)
// Faz a luz seguir o mouse sem inclinar o card
const cards = document.querySelectorAll('.premium-card');

cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        // Calcula a posição do mouse relativa ao card
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Passa as coordenadas para as variáveis do CSS
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

// 3. Sistema de Revelação (Scroll Reveal)
// Faz os elementos aparecerem conforme você desce a página
const revealOptions = {
    threshold: 0.15 // Ativa quando 15% do elemento aparece
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Para de observar depois que já apareceu para poupar memória
            revealObserver.unobserve(entry.target);
        }
    });
}, revealOptions);

// Aplicando o efeito em tudo que deve "surgir"
document.querySelectorAll('.story-box, .section-title, .photo-card').forEach(el => {
    revealObserver.observe(el);
});

// 4. Header Ativo
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    header.classList.toggle('active', window.scrollY > 80);
});

// EFEITO DE MOUSE NAS FOTOS
document.querySelectorAll('.foto-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});
function desenharCoracaoAosPoucos() {
    const container = document.getElementById('coracao-dinamico');
    if (!container) return;

    const totalTextos = 220; // Aumentamos a densidade para ficar mais detalhado
    const larguraContainer = container.offsetWidth / 2;
    const alturaContainer = container.offsetHeight / 2;
    
    // Tempo total que o coração leva para se desenhar completo (em milissegundos)
    const tempoDesenho = 3000; 
    const intervaloEntrePalavras = tempoDesenho / totalTextos;

    for (let i = 0; i < totalTextos; i++) {
        // Começa o ângulo pelo ponto inferior do coração (PI/2) para desenhar de baixo para cima
        const t = (i / totalTextos) * 2 * Math.PI - Math.PI / 2;

        let x = 16 * Math.pow(Math.sin(t), 3);
        let y = 13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t);

        const escala = window.innerWidth < 600 ? 9 : 14; 
        x = x * escala + larguraContainer;
        y = -y * escala + alturaContainer;

        // Criamos a estrutura mas guardamos o disparo para depois
        setTimeout(() => {
            const span = document.createElement('span');
            span.className = 'texto-fatia';
            span.innerText = 'eu te amo';
            span.style.left = `${x}px`;
            span.style.top = `${y}px`;

            // Configura variáveis de rotação exclusivas para a animação CSS usar
            const rotBase = (Math.random() - 0.5) * 15;
            span.style.setProperty('--rot-base', `${rotBase}deg`);

            // Paleta de cores dinâmica e mista (Rosa, Roxo e Vermelho)
            if (i % 4 === 0) {
                span.style.color = '#ff3366'; // Rosa Choque
                span.style.textShadow = '0 0 8px rgba(255, 51, 102, 0.6)';
            } else if (i % 4 === 1) {
                span.style.color = '#ff66b2'; // Rosa Claro Neon
                span.style.textShadow = '0 0 8px rgba(255, 102, 178, 0.6)';
            } else if (i % 4 === 2) {
                span.style.color = '#9933ff'; // Roxo Elétrico
                span.style.textShadow = '0 0 8px rgba(153, 51, 255, 0.6)';
            } else {
                span.style.color = '#e60039'; // Vermelho Paixão
                span.style.textShadow = '0 0 8px rgba(230, 0, 57, 0.6)';
            }

            // Adiciona uma leve variação aleatória no tamanho para dar textura ao coração
            const tamanhoAleatorio = 0.75 + Math.random() * 0.3;
            span.style.fontSize = `${tamanhoAleatorio}rem`;

            container.appendChild(span);
        }, i * intervaloEntrePalavras); // Cria o efeito de linha do tempo/desenho em tempo real
    }
}

// Inicializa a animação
window.addEventListener('DOMContentLoaded', desenharCoracaoAosPoucos);

// Banco de dados da Linha do Tempo da NASA
const dadosNasa = [
    {
        titulo: "Quando Eu Nasci",
        imagem: "meu-nascimento.jpg", // Nome da foto que você vai salvar
        desc: "O universo celebrava o meu nascimento!!!! O olho de Deus vigiava o escolhido KAKAKAKAKAKAKKAKAKAKA."
    },
    {
        titulo: "Quando Ela Nasceu",
        imagem: "nascimento-dela.jpg",
        desc: "Neste dia nascia o amor da minha vida! E para comemorar seu nascimento a nasa decidiu tirar foto da Estaçao espacial internacional vista de cima."
    },
    {
        titulo: "Primeira Conversa",
        imagem: "primeira-conversa.jpg",
        desc: "No dia em que conversamos pela primeira vez a nasa tirou foto das manchas solares!! Nao entendi o pq."
    },
    {
        titulo: "O Pedido / Minha Declaração",
        imagem: "declaracao.jpg",
        desc: "No dia em que me declarei para ti, a nasa tirou uma foto de varias galaxias juntas com um buraco negro perto delas."
    },
    {
        titulo: "Primeiro Beijo",
        imagem: "primeiro-beijo.jpg",
        desc: "No nosso primeiro beijo a nasa publicou um video sobre toda a trajetoria da Artemis II. Essa foto nao é a da nasa pois é um video gigante de 2 minutos mdss."
    },
    {
        titulo: "Nosso primeiro dia dos namorados juntos",
        imagem: "namoro.jpg",
        desc: "Um dia especial! pois hoje é o primeiro dia dos namorados que eu e vc passamos juntos e a nasa tirou essa foto de 2 pedras! Onde parando para pensar sou eu e vc."
    }
];

function mudarDataNasa(index) {
    // Atualiza os textos e imagem da tela
    const imgElement = document.getElementById('nasa-imagem-mutavel');
    const tituloElement = document.getElementById('nasa-titulo-mutavel');
    const descElement = document.getElementById('nasa-desc-mutavel');
    
    // Adiciona um efeito suave de transição mudando a opacidade
    imgElement.style.opacity = 0;
    
    setTimeout(() => {
        imgElement.src = dadosNasa[index].imagem;
        tituloElement.innerText = dadosNasa[index].titulo;
        descElement.innerText = dadosNasa[index].desc;
        imgElement.style.opacity = 1;
    }, 200);

    // Atualiza a classe 'active' nos botões do menu
    const botoes = document.querySelectorAll('.nasa-btn');
    botoes.forEach(btn => btn.classList.remove('active'));
    botoes[index].classList.add('active');
}