
const anime = document.getElementById('anime')
const film = document.getElementById('film')
const jeu = document.getElementById('jeu')
const drama = document.getElementById('drama')
const buttontout = document.getElementById('pagetout')
const pageanime = document.getElementById('pageanime')
const pagedrama = document.getElementById('pagedrama')
const pagefilm = document.getElementById('pagefilm')
const pagejeu = document.getElementById('pagejeu')
const tout = document.getElementById('tout')



const afficher = (ecran) => {
    anime.classList.add("cache")
    film.classList.add("cache")
    jeu.classList.add("cache")
    drama.classList.add("cache")
    ecran.classList.remove("cache")
}

const active = (bouton) => {
  pageanime.classList.remove("active1")
  pagedrama.classList.remove("active1")
  pagefilm.classList.remove("active1")
  pagejeu.classList.remove("active1")
  buttontout.classList.remove("active1")
  bouton.classList.add("active1")
}

buttontout.addEventListener('click', () => {
    anime.classList.remove("cache")
    film.classList.remove("cache")
    jeu.classList.remove("cache")
    drama.classList.remove("cache")
    active(buttontout)
})

pageanime.addEventListener('click', ()=> {
    afficher(anime)
    active(pageanime)
})

pagedrama.addEventListener('click', ()=> {
    afficher(drama)
    active(pagedrama)
})

pagefilm.addEventListener('click', ()=> {
    afficher(film)
    active(pagefilm)
})

pagejeu.addEventListener('click', ()=> {
    afficher(jeu)
    active(pagejeu)
})



