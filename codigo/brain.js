let agora = new Date()
let hora = agora.getHours()
let prin=document.getElementById('principall')
let txt=document.getElementById('texto')
let imag=document.getElementById('ima')
txt.innerText=('Olá, são '+ hora +'h')

if (hora >= 0 && hora < 12) {
    prin.style.backgroundColor='var(--cordia)'
    let saud=document.getElementById('saudacao')
    saud.innerText='Bom dia!'
     imag.src = '../im1.jpg'
    
    

} else if (hora >= 12 && hora < 18) {
     prin.style.backgroundColor='var(--cortarde)'
     let saud=document.getElementById('saudacao')
     saud.innerText='Boa Tarde!'
     imag.src = '../im2.jpg'
     

} else if (hora >= 18 && hora <= 23) {
     prin.style.backgroundColor='var(--cornoite)'
     let saud=document.getElementById('saudacao')
     saud.innerText='Boa Noite!'
     imag.src = '../im3.jpg'
}
imagem.classList.remove('fade') // reinicia a animação
void imagem.offsetWidth         // força o reset
imagem.classList.add('fade')
