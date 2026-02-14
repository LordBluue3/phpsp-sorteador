
function largada() {
    const botaoLargada = document.getElementById('btnPlay');
    botaoLargada.disabled = true; // Evita cliques duplos
    botaoLargada.style.opacity = "0.5";

    // 2. Câmera segue o líder
    const pista = document.getElementById('pista-elephpant');
    const vencedorId = Number(pista.dataset.vencedor);
    const total = Number(pista.dataset.total);
    const resultadoTxt = document.getElementById('resultado');
    const linhaDeChegada = 730; // Distância em pixels até a faixa vermelha

    let corridaAtiva = true;
    resultadoTxt.innerText = "ELES PARTIRAM! 💨";

    // 1. Configurar o destino e tempos
    for (let i = 0; i < total; i++) {
        const el = document.getElementById('ele-' + i);

        const img = el.querySelector('img');
        img.src = "./assets/image/elephant_correndo.png";

        // Definimos a duração. O vencedor SEMPRE será o mais rápido (ex: 3s)
        // Os outros levam entre 3.1s e 4s
        let duracao = (i === vencedorId) ? 3 : (Math.random() * 0.9 + 3.1);
        let delay = (i === vencedorId) ? 0.05 : (Math.random() * 0.3);

        el.style.transition = `left ${duracao}s linear ${delay}s`;
        el.style.left = "750px"; // Tentam passar um pouco da linha
    }


    // 2. Câmera segue o líder
    const camera = setInterval(() => {
        if (!corridaAtiva) {
            clearInterval(camera);
            return;
        }

        let maiorPosicao = 0;
        let lider = null;

        for (let i = 0; i < total; i++) {
            const el = document.getElementById('ele-' + i);
            const pos = el.offsetLeft; // posição horizontal
            if (pos > maiorPosicao) {
                maiorPosicao = pos;
                lider = el;
            }
        }

        if (lider) {
            // pega a posição do líder na tela
            const rect = lider.getBoundingClientRect();
            const meioTela = window.innerHeight / 2;

            // scrolla verticalmente pra centralizar o líder
            window.scrollBy({
                top: rect.top - meioTela,
                behavior: 'smooth'
            });
        }
    }, 16);



    // 2. O JUIZ (Monitor de colisão)
    const juiz = setInterval(() => {
        if (!corridaAtiva) return;

        // Checamos a posição do vencedor sorteado
        const eleVencedor = document.getElementById('ele-' + vencedorId);
        const posicaoX = eleVencedor.offsetLeft;

        if (posicaoX >= linhaDeChegada) {
            interromperCorrida(vencedorId);
            clearInterval(juiz);
            corridaAtiva = false;
        }
    }, 10); // Checa a cada 10 milissegundos

    function interromperCorrida(idGanhador) {
        for (let i = 0; i < total; i++) {
            const el = document.getElementById('ele-' + i);

            // Captura a posição exata de cada um no milissegundo da vitória
            const estiloInstante = window.getComputedStyle(el);
            const posicaoOndeParou = estiloInstante.getPropertyValue('left');

            // Congela o movimento
            el.style.transition = 'none';
            el.style.left = posicaoOndeParou;

            if (i !== idGanhador) {
                el.style.opacity = "0.4";
                el.style.filter = "grayscale(100%)";
            } else {
                el.querySelector('img').style.transform = "scale(1.4)";
                el.style.zIndex = "100";
            }
        }
        resultadoTxt.innerHTML = `🏆 <strong>FIM DE PROVA!</strong> O Elephpant <strong>#${idGanhador + 1}</strong> é o grande vencedor!`;
    }
}
