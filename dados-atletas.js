class Atleta {
  constructor(nome, idade, peso, altura, notas) {
    this.nome = nome;
    this.idade = idade;
    this.peso = peso;
    this.altura = altura;
    this.notas = notas;
  }

  // Método para calcular a categoria do atleta
  calculaCategoria() {
    if (this.idade >= 9 && this.idade <= 11) {
      return "Infantil";
    } else if (this.idade >= 12 && this.idade <= 13) {
      return "Juvenil";
    } else if (this.idade >= 14 && this.idade <= 15) {
      return "Intermediário";
    } else if (this.idade >= 16 && this.idade <= 30) {
      return "Adulto";
    } else {
      return "Sem categoria";
    }
  }

  // Método para calcular o IMC do atleta
  calculaIMC() {
    return this.peso / (this.altura * this.altura);
  }

  // Método para calcular a média válida (desconsiderando maior e menor nota)
  calculaMediaValida() {
    let notasOrdenadas = this.notas.slice().sort((a, b) => a - b);
    let notasComputadas = notasOrdenadas.slice(1, 4);
    
    let soma = 0;
    notasComputadas.forEach(function(nota) {
      soma = soma + nota;
    });
    
    return soma / notasComputadas.length;
  }

  // Método que retorna o nome do atleta
  obtemNomeAtleta() {
    return this.nome;
  }

  // Método que retorna a idade do atleta
  obtemIdadeAtleta() {
    return this.idade;
  }

  // Método que retorna o peso do atleta
  obtemPesoAtleta() {
    return this.peso;
  }

  // Método que retorna a altura do atleta
  obtemAlturaAtleta() {
    return this.altura;
  }

  // Método que retorna as notas do atleta
  obtemNotasAtleta() {
    return this.notas;
  }

  // Método que retorna a categoria do atleta
  obtemCategoria() {
    return this.calculaCategoria();
  }

  // Método que retorna o IMC do atleta
  obtemIMC() {
    return this.calculaIMC();
  }

  // Método que retorna a média válida do atleta
  obtemMediaValida() {
    return this.calculaMediaValida();
  }
}

// Exemplo de uso
const atleta = new Atleta("Cesar Abascal",
  30, 80, 1.70,
  [10, 9.34, 8.42, 10, 7.88]);

console.log("Nome: " + atleta.obtemNomeAtleta());
console.log("Idade: " + atleta.obtemIdadeAtleta());
console.log("Peso: " + atleta.obtemPesoAtleta());
console.log("Altura: " + atleta.obtemAlturaAtleta());
console.log("Notas: " + atleta.obtemNotasAtleta().join(','));
console.log("Categoria: " + atleta.obtemCategoria());
console.log("IMC: " + atleta.obtemIMC());
console.log("Média válida: " + atleta.obtemMediaValida());