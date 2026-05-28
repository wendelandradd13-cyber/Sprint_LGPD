// Array storage class
let carouselArr = [];

// class Carousel
class Carousel {

    constructor(imagem, texto, link){
        this.imagem = imagem;
        this.texto = texto;
        this.link = link;
    }
      
    static Start(arr){
        if(arr && arr.length > 0){
            carouselArr = arr; // Garante a atribuição dos dados
            Carousel._sequence = 0;
            Carousel._size = arr.length;
            Carousel.render(); // Início imediato
            Carousel.resetTimer(); // Inicia o temporizador automático
        } else {
            throw "Method Start need a valid Array Variable.";
        }
    }
    
    static render(){
        let carousel = document.getElementById("carousel");
        let objeto = carouselArr[Carousel._sequence];

        // Injeta o HTML com os IDs
        carousel.innerHTML = `
        <div class="conteiner">
            <button id="esquerda"> < </button>
            <a href="${objeto.link}"> <img src="img/${objeto.imagem}"> </a>
            <button id="direita"> > </button>
        </div>`;

        let carousel_titulo = document.getElementById("carousel-title");
        carousel_titulo.style.color = "black";
        carousel_titulo.innerHTML = `<a href="${objeto.link}"><p>${objeto.texto}</p></a>`;

        // CORREÇÃO: Os eventos são atrelados AQUI, logo após o HTML ser criado.
        // Usamos uma abordagem direta para evitar acumular cliques.
        document.getElementById("esquerda").onclick = () => Carousel.Prev();
        document.getElementById("direita").onclick = () => Carousel.Next();
    }

    static Next(){
        Carousel._sequence++;
        if (Carousel._sequence > Carousel._size - 1) {
            Carousel._sequence = 0;
        }
        Carousel.render();
        Carousel.resetTimer(); // Reseta os 5 segundos
    }

    // NOVO MÉTODO: Criado especificamente para voltar
    static Prev(){
        Carousel._sequence--;
        if (Carousel._sequence < 0) {
            Carousel._sequence = Carousel._size - 1;
        }
        Carousel.render();
        Carousel.resetTimer(); // Reseta os 5 segundos
    }

    // NOVO MÉTODO: Limpa o timer antigo e cria um novo
    static resetTimer() {
        clearInterval(Carousel._interval);
        Carousel._interval = setInterval(function(){ Carousel.Next(); }, 5000);
    }
};