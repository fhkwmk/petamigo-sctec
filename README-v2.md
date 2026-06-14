# Documentação do Projeto: Landing Page PetAmigo 🐾

## 🔗 Link de Acesso ao Site
O projeto está publicado e pode ser acessado em tempo real através do link abaixo:
👉 **[Acessar o PetAmigo Centro Estético Online](https://fhkwmk.github.io/petamigo-sctec/)**

---

## 🚀 Sobre o Projeto
Este projeto consiste em uma landing page responsiva, moderna e funcional desenvolvida para o **PetAmigo Centro Estético e Veterinário**, atendendo integralmente às solicitações e especificações técnicas estabelecidas no edital da segunda onda (Desafio Extra) do programa **SCTEC (2026)**. 

O objetivo do site é atuar como um cartão de visitas digital de alta conversão, apresentando os serviços do pet shop, destacando seus diferenciais competitivos através de indicadores de mercado e capturando novos clientes através de um formulário estruturado.

---

## 🛠️ Tecnologias Utilizadas
Em conformidade com os critérios de avaliação (Linguagens e arquivos utilizados), o projeto foi desenvolvido combinando as três camadas fundamentais da web:
* **HTML5**: Estruturação semântica avançada utilizando tags estruturais (`<header>`, `<nav>`, `<section>`, `<article>`, `<footer>`) que asseguram excelente acessibilidade e SEO técnico.
* **CSS3**: Estilização baseada em propriedades modernas como **CSS Variables (Custom Properties)** para fácil manutenção, layouts híbridos com **Flexbox** e **CSS Grid**, uso preciso da propriedade `aspect-ratio` para os cards, e regras de mídia (*Media Queries*) para responsividade fluida.
* **JavaScript (ES6+)**: Manipulação nativa do DOM para validação em tempo real de formulários de contato e inserção de efeitos de animação sob demanda.

---

## 📐 Arquitetura, Design e Atendimento aos Requisitos

### 1. Identidade Visual e Tipografia (Item 1 do Edital)
* **Tipografia**: Integração com a API do *Google Fonts* utilizando as fontes **Fredoka** (para títulos amigáveis e com personalidade alegre) e **Quicksand** (para textos de leitura fluida e confortável).
* **Paleta de Cores**: Definição de tons modernos e acolhedores — Verde Menta Pastel (`#02c39a`) transmitindo saúde e higiene, Amarelo Ouro (`#ffb703`) para alegria e energia pet, e Azul Escuro Metálico (`#2b2d42`) garantindo contraste e sofisticação profissional.

### 2. Seção de Destaque / Hero (Item 2 do Edital)
* **Estrutura de Impacto**: Posicionamento estratégico das chamadas para ação primárias e secundárias (*CTAs*).
* **Uso de Position**: O elemento decorativo flutuante `.pet-badge-overlay` ("100% Amor") utiliza posicionamento absoluto (`position: absolute`) sobreposto ao wrapper relativo, cumprindo rigorosamente a diretriz de layout em camadas do desafio.

### 3. Seção Sobre com Indicadores (Item 3 do Edital)
* Organização em duas colunas através de layout responsivo.
* Apresentação clara da missão corporativa integrada a um painel de **4 indicadores quantitativos** com metas de mercado (ex: +5.000 Pets Atendidos e 8+ Anos de Experiência).

### 4. Seção de Serviços com Cards (Item 4 do Edital)
* Distribuição tridimensional utilizando *Grid Layout* em telas grandes.
* Aplicação da propriedade `aspect-ratio: 1 / 1` na área interna do ícone de cada card, mantendo uma proporção geométrica perfeita e profissional em qualquer resolução de tela.

### 5. Formulário de Contato e Validação Front-End (Item 5 do Edital)
* O formulário conta com captura de nome, e-mail estruturado e campo de mensagem.
* **Lógica JavaScript**: Implementação de escuta de eventos (`submit`) que impede o envio incorreto, valida os campos obrigatórios vazios, testa o e-mail contra uma Expressão Regular padrão (`Regex`), e exibe mensagens de erro customizadas em tempo real.

### 6. Toque Especial e Performance
* Mantendo a assinatura lúdica do desenvolvedor, um clique sobre a logo do cabeçalho dispara um efeito de celebração dinâmica que cria e remove confetes coloridos baseados na paleta do site de forma eficiente e sem sobrecarregar a memória do navegador.

---

## 💻 Como Executar o Projeto Localmente

Para visualizar o site no seu computador, siga os passos abaixo:
1. **Extraia o arquivo compactado** em uma pasta de sua escolha.
2. Certifique-se de que os arquivos `index.html`, `style.css` e `script.js` estejam todos localizados no mesmo diretório (raiz).
3. Dê um **duplo clique no arquivo `index.html`** para abri-lo automaticamente no seu navegador web de preferência (Google Chrome, Mozilla Firefox, Microsoft Edge, etc.).
4. Caso use o *Visual Studio Code*, você também pode clicar com o botão direito sobre o `index.html` e selecionar a opção **"Open with Live Server"** para visualizar com atualização automática em tempo real.

---
**Identificação do Autor**
* **Nome**: Fabiano Henrique Kock  
* **Programa**: SCTEC 2026 - Desafio Extra C2 (Introdução à Programação Front-End e Back-End)  
* **Status**: Concluído com Sucesso e pronto para Avaliação.
