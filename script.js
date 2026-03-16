// efeito de interferência

setInterval(() => {

let body = document.body

body.style.opacity = 0.97 + Math.random() * 0.03

}, 120)


// mensagens ocultas

const mensagens = [

"registro corrompido",
"atividade biológica detectada",
"membrana instável",
"algo está se movendo abaixo do laboratório"

]

setInterval(() => {

console.log(
mensagens[Math.floor(Math.random()*mensagens.length)]
)

},4000)