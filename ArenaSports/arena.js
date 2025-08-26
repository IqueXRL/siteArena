/*Menu hamburguer*/
const exibeDropdown = () =>{
    const toggle = document.querySelector(".menu-header");
    toggle.classList.toggle('exibe-dropdown')
}

/*Sliders*/

let currentIndex = 0;
const slides = document.querySelectorAll('.slide')
const totalSlides = slides.length;

function showSlide(index) {
    if(index < 0){
        currentIndex = totalSlides -1;
    } else if(index >= totalSlides) {
        currentIndex =0;
    } else {
        currentIndex = index;
    }

    const newTransform = `translateX(-${currentIndex * 100}%`;
    document.querySelector('.sliderImg').style.transform = newTransform;
}

function prevSlideBT(){
    showSlide(currentIndex -1);
}

function nextSlideBT(){
    showSlide(currentIndex +1);
}

showSlide(currentIndex);

/*Planos */
const precosAulas = document.querySelector('.precosAulas')
const precosDayUse = document.querySelector('.precosDayUse')
const precosClubinho = document.querySelector('.precosClubinho')

function exibeAulas(){
    precosDayUse.classList.remove('exibePrecos')
    precosClubinho.classList.remove('exibePrecos')
    precosAulas.classList.toggle('exibePrecos')
}

function exibeDayUse(){
    precosAulas.classList.remove('exibePrecos')
    precosClubinho.classList.remove('exibePrecos')
    precosDayUse.classList.toggle('exibePrecos')
}

function exibeClubinho(){
    precosDayUse.classList.remove('exibePrecos')
    precosAulas.classList.remove('exibePrecos')
    precosClubinho.classList.toggle('exibePrecos')
}

/*Sec 8 - slider Society */

let currentIndexSociety = 0;
const slidesSociety = document.querySelectorAll('.slideSociety')
const totalSlidesSociety = slidesSociety.length;

function showSlideSociety(index) {
    if(index < 0){
        currentIndexSociety = totalSlidesSociety -1;
    } else if(index >= totalSlidesSociety) {
        currentIndexSociety =0;
    } else {
        currentIndexSociety = index;
    }

    const newTransformSociety = `translateX(-${currentIndexSociety * 100}%`;
    document.querySelector('.sliderImgSociety').style.transform = newTransformSociety;
}

function prevSlideSociety(){
    showSlideSociety(currentIndexSociety -1);
}

function nextSlideSociety(){
    showSlideSociety(currentIndexSociety +1);
}

/*Sec 9 - Slider Escolinha */

let currentIndexEscolinha = 0;
const slidesEscolinha = document.querySelectorAll('.slideEscolinha')
const totalSlidesEscolinha = slidesEscolinha.length;

function showSlideEscolinha(index) {
    if(index < 0){
        currentIndexEscolinha = totalSlidesEscolinha -1;
    } else if(index >= totalSlidesEscolinha) {
        currentIndexEscolinha =0;
    } else {
        currentIndexEscolinha = index;
    }

    const newTransformEscolinha = `translateX(-${currentIndexEscolinha * 100}%`;
    document.querySelector('.sliderImgEscolinha').style.transform = newTransformEscolinha;
}

function prevSlideEscolinha(){
    showSlideEscolinha(currentIndexEscolinha -1);
}

function nextSlideEscolinha(){
    showSlideEscolinha(currentIndexEscolinha +1);
}


/* Slide Professor*/
const treinadores = [
    {
        nome: 'Myller Marques',
        imagem: '/imgArena/myller.webp',
        cargo: 'Professor',
        atleta: 'Nas categorias de base jogou pelo São Paulo FC, Guarani FC, Ponte Preta e Paulínia FC.',
        profissional: 'Profissionalmente, jogou pelo Paulínia FC e Velo Clube de Rio Claro.',
        professor: 'Como professor, iniciou como estagiário na Escolinha do André Cruz. De 2012 a 2019 foi professor e coordenador da Escolinha Oficial do Internacional RS em Campinas. Em 2019 chegou na Arena Sports para assumir como professor da Escolinha oficial do Athletico Paranaense e, em 2022, junto com seu amigo Carlos Eduardo Porcari, abriu a Escolinha Arena FC.'
    },
    // Adicione mais treinadores aqui
    {
        nome: 'Murilo Perini',
        imagem: '/imgArena/murilo.webp',
        cargo: 'Professor',
        atleta: '',
        profissional: 'Profissionalmente, jogou nos clubes Associação Portuguesa de Desportos SP e Campinas Futebol Clube no Brasil e Calcio Montebelluna e Mogliano Calcio na Itália.',
        professor: 'Como professor, começou como estagiário na Escola de Futebol Oficial do São Paulo Futebol Clube em Campinas. Depois, atuou como professor na Escola de Futebol Eurobarcelona e Escola de Futebol Barcelona City. Em 2019 abriu sua própria escola e, em 2021, se juntou ao time Arena Esportes em Paulínia, além da ALS Global, como educador físico.'
    },
    {
        nome: 'Julio Santos',
        imagem: '/imgArena/julio.webp',
        cargo: 'Professor',
        atleta: ' ',
        profissional: 'Profissionalmente, iniciou como estagiário na Xprime Academia auxiliando os alunos e elaborando treinos. No mesmo ano, também estagiou na Academia Tribos do Corpo, dando suporte aos professores nas aulas de esportes, lutas e danças e preparando e orientando alunos nas atividades mensais. Atualmente, atua como treinador de corrida e funcional na Prime Run em Campinas.',
        professor: 'Como professor, preparou e ministrou aulas para alunos de 4 a 11 anos na Academia Tribos do Corpo e, em 2024, veio para a Arena Sports, ministrando aulas para as categorias de base sub 7 a sub 15.'
    }
];

let currentTreinadorIndex = 0;

function updateTreinador() {
    const treinador = treinadores[currentTreinadorIndex];
    document.getElementById('foto-professor').style.backgroundImage = `url(${treinador.imagem})`;
    document.getElementById('nome-treinador').textContent = treinador.nome;
    document.getElementById('cargo-treinador').textContent = treinador.cargo;
    document.getElementById('atleta-texto').textContent = treinador.atleta;
    document.getElementById('profissional-texto').textContent = treinador.profissional;
    document.getElementById('professor-texto').textContent = treinador.professor;
}

document.getElementById('nextBtn').addEventListener('click', function() {
    currentTreinadorIndex = (currentTreinadorIndex + 1) % treinadores.length;
    updateTreinador();
});

document.getElementById('prevBtn').addEventListener('click', function() {
    currentTreinadorIndex = (currentTreinadorIndex - 1 + treinadores.length) % treinadores.length;
    updateTreinador();
});

// Inicialize o primeiro treinador
updateTreinador();
