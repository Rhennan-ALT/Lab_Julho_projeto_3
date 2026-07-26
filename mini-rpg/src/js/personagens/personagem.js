import inventario from "/mini-rpg/src/js/inventarios/inventario.js"
import racas from "/mini-rpg/src/js/racas/racas.js"

const personagem = [

    {  // Futuramente esta entidade poderá ser representada por uma classe.
        nome: "",
        vida: 100,
        nivel: 1,

        // métodos - futuras logicas de ataque e defesa.

        atacar(){},
        defender(){},

    }
]

personagem.push(inventario)
personagem.push(racas[0])

console.log(personagem)