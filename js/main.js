
document.addEventListener('DOMContentLoaded', () => {

    const container = document.getElementById('container');
    const anterior = document.getElementById('anterior');
    const proxima = document.getElementById('proxima');
    const janela = document.querySelector('.janela');

    if (!container || !anterior || !proxima || !janela) {
        console.error('Não foi possível encontrar os elementos do carrossel.');
        return;
    }

    const cards = container.querySelectorAll('.card');

    let indiceAtual = 0;

    function quantidadeVisivel() {
        if (window.innerWidth <= 600) {
            return 1;
        }

        if (window.innerWidth <= 900) {
            return 2;
        }

        return 3;
    }

    function atualizarCarrossel() {

        const visiveis = quantidadeVisivel();

        const limite = Math.max(0, cards.length - visiveis);

        indiceAtual = Math.min(indiceAtual, limite);

        const deslocamento = cards[indiceAtual].offsetLeft -
                             cards[0].offsetLeft;

        container.style.transform =
            `translateX(-${deslocamento}px)`;

        anterior.disabled = indiceAtual === 0;
        proxima.disabled = indiceAtual >= limite;
    }

    anterior.addEventListener('click', () => {
        if (indiceAtual > 0) {
            indiceAtual--;
            atualizarCarrossel();
        }
    });

    proxima.addEventListener('click', () => {
        const limite = Math.max(
            0,
            cards.length - quantidadeVisivel()
        );

        if (indiceAtual < limite) {
            indiceAtual++;
            atualizarCarrossel();
        }
    });

    window.addEventListener('resize', atualizarCarrossel);

    atualizarCarrossel();

});
