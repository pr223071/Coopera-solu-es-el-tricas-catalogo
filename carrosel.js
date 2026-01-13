document.addEventListener("DOMContentLoaded", () => {

    // Seleciona todos os carrosséis da página
    const carrosseis = document.querySelectorAll(".carrossel");

    carrosseis.forEach(carrossel => {

        const imagens = carrossel.querySelector(".carrossel-imagens");
        const imgs = imagens.querySelectorAll("img");
        const btnPrev = carrossel.querySelector(".prev");
        const btnNext = carrossel.querySelector(".next");

        let index = 0;
        const total = imgs.length;

        function atualizarCarrossel() {
            imagens.style.transform = `translateX(-${index * 100}%)`;
        }

        btnNext.addEventListener("click", () => {
            index++;
            if (index >= total) {
                index = 0;
            }
            atualizarCarrossel();
        });

        btnPrev.addEventListener("click", () => {
            index--;
            if (index < 0) {
                index = total - 1;
            }
            atualizarCarrossel();
        });

    });

    

});
