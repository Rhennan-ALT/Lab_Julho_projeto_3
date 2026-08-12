class Arco {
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

    recarregar() {
        // TODO: implementar lógica de recarga (flechas, munição, etc.)
    }

    receberDano(quantidade) {
        this.durabilidade = Math.max(0, this.durabilidade - quantidade);
        return this.durabilidade;
    }

    estaQuebrada() {
        return this.durabilidade <= 0;
    }
}

const arcos = [
    new Arco(3, "Arco Simples", 5, 3, 50),
    new Arco(4, "Arco Longo", 10, 5, 60),
];

export default arcos;
export { Arco };