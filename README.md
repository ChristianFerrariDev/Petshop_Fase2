# PetShop BigFish - Sistema Web (Fase 2) 

Este repositório contém a evolução do front-end do **PetShop BigFish**, desenvolvido para a Fase 2 do projeto da disciplina. Nesta etapa, o foco foi transformar a estrutura estática (HTML) em uma interface dinâmica, atrativa e interativa, utilizando estilização avançada, frameworks e scripts no lado do cliente.

## Objetivo da Fase 2
Implementar melhorias visuais e funcionais na página web através do uso de **CSS customizado**, do framework **Bootstrap 5** e da linguagem **JavaScript**, além de criar um formulário completo para agendamento de serviços e cadastro de clientes e pets.

## Funcionalidades e Requisitos Atendidos
De acordo com o escopo do projeto, as seguintes implementações foram realizadas:

* **Design e Layout (CSS & Bootstrap):**
  * Interface totalmente responsiva utilizando o sistema de Grid do Bootstrap.
  * Inclusão de um componente dinâmico de **Carrossel** de imagens logo no cabeçalho.
  * Estilização customizada em arquivo separado (`style.css`) para cores, espaçamentos e efeitos de *hover* nos cards de produtos e serviços.
* **Formulário de Cadastro e Agendamento:**
  * Criação de uma seção de agendamento contendo inputs variados (`text`, `email`, `tel`, `radio`, `checkbox`, `number`, `date`, `time`).
  * Campos obrigatórios devidamente sinalizados com o atributo `required`.
  * Coleta de dados do tutor (Nome, CPF, Endereço, etc.), do pet (Nome, Raça, Idade) e escolha de serviços (Banho/Tosa e método de transporte via Tele-busca ou Entrega local).
* **Interatividade Dinâmica (JavaScript):**
  * **Funções temporais:** Implementação de um relógio em tempo real no cabeçalho utilizando `setInterval()`.
  * **Eventos de formulário:** Uso de JS para interceptar o envio do formulário (`event.preventDefault()`), validar a ação, emitir um alerta personalizado com o nome do cliente e limpar os campos em seguida.
* **Acessibilidade:**
  * Manutenção e expansão das boas práticas da Fase 1, garantindo que todas as imagens (incluindo as novas do carrossel) possuam o atributo `alt` com audiodescrição para leitores de tela.
* **Organização de Código:**
  * Projeto modularizado em arquivos distintos (`index.html`, `style.css` e `script.js`).
  * Código fonte amplamente comentado para facilitar a manutenção e avaliação.

## Tecnologias Utilizadas
* **HTML5:** Estruturação semântica.
* **CSS3:** Estilização visual customizada.
* **Bootstrap 5:** Framework front-end (Grid, Componentes, Tipografia).
* **JavaScript:** Manipulação do DOM e lógicas temporais/eventos.

## Links do Projeto
* **Repositório (Código-fonte):** https://github.com/ChristianFerrariDev/Petshop_Fase2
* **Site Publicado (GitHub Pages):** https://christianferraridev.github.io/Petshop_Fase2/

---
**Desenvolvido por:** Christian Custodio Ferrari Alves
