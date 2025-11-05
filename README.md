# 🏃‍♂️ Sistema de Gerenciamento de Dados de Atletas

## 📋 Descrição do Projeto

Aplicação orientada a objetos desenvolvida em JavaScript para gerenciar informações completas de atletas. O sistema utiliza uma classe `Atleta` que armazena dados pessoais, calcula métricas de saúde (IMC), classifica por categoria etária e processa avaliações de desempenho.

## 🎯 Objetivo

Criar uma solução completa para gerenciar atletas em competições, fornecendo cálculos automáticos de categoria, IMC e média de notas, facilitando o trabalho dos organizadores de eventos esportivos.

## 💻 Funcionalidades

- ✅ Armazenamento de dados do atleta (nome, idade, peso, altura, notas)
- ✅ Cálculo automático de categoria por faixa etária
- ✅ Cálculo de IMC (Índice de Massa Corporal)
- ✅ Cálculo de média válida das notas (desconsiderando maior e menor)
- ✅ Métodos de acesso para todos os atributos e cálculos

## 📊 Categorias de Atletas

| Categoria | Faixa Etária |
|-----------|--------------|
| Infantil | 9 a 11 anos |
| Juvenil | 12 e 13 anos |
| Intermediário | 14 e 15 anos |
| Adulto | 16 a 30 anos |
| Sem categoria | Demais idades |

## 🧮 Cálculos Realizados

### IMC (Índice de Massa Corporal)
```
IMC = peso / (altura × altura)
```

### Média Válida
1. Ordena as 5 notas
2. Remove a maior nota
3. Remove a menor nota
4. Calcula a média das 3 notas restantes

## 🚀 Como Usar

### Criando um Atleta

```javascript
const atleta = new Atleta(
  "Cesar Abascal",  // nome
  30,               // idade
  80,               // peso (kg)
  1.70,             // altura (m)
  [10, 9.34, 8.42, 10, 7.88]  // notas
);
```

### Acessando Informações

```javascript
console.log(atleta.obtemNomeAtleta());      // Retorna: Cesar Abascal
console.log(atleta.obtemIdadeAtleta());     // Retorna: 30
console.log(atleta.obtemPesoAtleta());      // Retorna: 80
console.log(atleta.obtemAlturaAtleta());    // Retorna: 1.70
console.log(atleta.obtemNotasAtleta());     // Retorna: [10, 9.34, 8.42, 10, 7.88]
console.log(atleta.obtemCategoria());       // Retorna: Adulto
console.log(atleta.obtemIMC());             // Retorna: 27.68166089965398
console.log(atleta.obtemMediaValida());     // Retorna: 9.253333333333334
```

## 📦 Estrutura da Classe

### Construtor
```javascript
constructor(nome, idade, peso, altura, notas)
```

### Métodos de Cálculo
- `calculaCategoria()` - Determina a categoria do atleta
- `calculaIMC()` - Calcula o IMC
- `calculaMediaValida()` - Calcula média das notas válidas

### Métodos de Acesso (Getters)
- `obtemNomeAtleta()`
- `obtemIdadeAtleta()`
- `obtemPesoAtleta()`
- `obtemAlturaAtleta()`
- `obtemNotasAtleta()`
- `obtemCategoria()`
- `obtemIMC()`
- `obtemMediaValida()`

## 💡 Exemplo Completo

```javascript
const atleta = new Atleta("Cesar Abascal", 30, 80, 1.70, [10, 9.34, 8.42, 10, 7.88]);

console.log("Nome: " + atleta.obtemNomeAtleta());
console.log("Idade: " + atleta.obtemIdadeAtleta());
console.log("Peso: " + atleta.obtemPesoAtleta());
console.log("Altura: " + atleta.obtemAlturaAtleta());
console.log("Notas: " + atleta.obtemNotasAtleta().join(','));
console.log("Categoria: " + atleta.obtemCategoria());
console.log("IMC: " + atleta.obtemIMC());
console.log("Média válida: " + atleta.obtemMediaValida());
```

**Saída:**
```
Nome: Cesar Abascal
Idade: 30
Peso: 80
Altura: 1.7
Notas: 10,9.34,8.42,10,7.88
Categoria: Adulto
IMC: 27.68166089965398
Média válida: 9.253333333333334
```

## 🛠️ Tecnologias Utilizadas

- JavaScript (ES6+)
- Programação Orientada a Objetos (POO)
- Classes e Métodos

## 🎓 Conceitos Aplicados

- **Encapsulamento**: Dados e métodos organizados em uma classe
- **Métodos de instância**: Operações específicas para cada atleta
- **Cálculos automáticos**: Lógica encapsulada nos métodos
- **Reutilização de código**: Metodologia do projeto anterior aplicada

## 📁 Estrutura do Projeto

```
sistema-atletas/
│
├── atleta.js          # Classe Atleta
├── index.js           # Arquivo de execução/exemplo
└── README.md          # Documentação
```

## 🚀 Como Executar

1. Clone o repositório
2. Execute o arquivo JavaScript:
```bash
node atleta.js
```

## 👨‍💻 Desenvolvimento

Projeto desenvolvido como evolução do sistema de avaliação de ginástica artística, expandindo funcionalidades para incluir dados físicos e categorização de atletas.

## 📄 Licença

Este projeto está sob a licença MIT.

---

⭐ Desenvolvido com JavaScript e POO
