class Espada {
    constructor(id, nome, dano, range, durabilidade) {
        this.id = id;
        this.nome = nome;
        this.dano = dano;
        this.range = range;
        this.durabilidadeMax = durabilidade;
        this.durabilidade = durabilidade;
    }

    // futuros métodos proprios
    habilidade_arma() {
        // TODO: implementar habilidade específica da arma
    }

    dropar() {
        // TODO: implementar lógica de drop
    }

    // exemplo de método útil que já pode nascer junto
    receberDano(quantidade) {
        this.durabilidade = Math.max(0, this.durabilidade - quantidade);
        return this.durabilidade;
    }

    estaQuebrada() {
        return this.durabilidade <= 0;
    }
}

const espadas = [
    new Espada(1, "Espada Simples", 10, 1, 50),
    new Espada(2, "Espada Longa", 20, 2, 60),
];

export default espadas;
export { Espada };