const usuarios = [
  {
    nome: "Carlos",
    idade: 28,
    email: "carlos@exemplo.com",
    cidade: "São Paulo",
    interesses: ["Música", "Tecnologia", "Fotografia"]
  },
  {
    nome: "Beatriz",
    idade: 22,
    email: "beatriz@exemplo.com",
    cidade: "Rio de Janeiro",
    interesses: ["Viagens", "Leitura", "Cinema"]
  }
];

//Desafio 1

const [{nome, cidade}] = usuarios

console.log(nome, cidade)

//Desafio 2

const usuariosDoNorte = [...usuarios, {
    nome: "Ana",
    idade: 20,
    email: "Ana@gmail.com",
    cidade: "Manaus",
    interesses: ["Ouvir musicas", "Estudar", "Assistir anime"]
}]

console.log(usuariosDoNorte)

//Desafio 3

const BeatrizAtualizada = {...usuarios[1]}
BeatrizAtualizada.email = 'bia.dev@exemplo.com'

console.log(BeatrizAtualizada)

//Desafio 4 - Para ir alem!

function mostrarInteresses () {
    usuariosDoNorte.forEach(({nome, interesses}) => {
        console.log(`
        nome:${nome}
        interesses:${interesses}`)
    })
}

mostrarInteresses()