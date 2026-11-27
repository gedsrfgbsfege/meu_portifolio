# Portfólio — Gregory Santos de Oliveira

## Sobre o projeto

Este projeto consiste em um portfólio digital desenvolvido como parte das atividades do Ensino Médio Técnico no Senac Nações Unidas. Seu objetivo é apresentar minha trajetória acadêmica, os conhecimentos adquiridos ao longo do Ensino Médio e os projetos desenvolvidos durante esse período.

O site reúne diferentes áreas do conhecimento, destacando como cada uma contribuiu para minha formação pessoal, acadêmica e técnica.

## Tecnologias utilizadas

- **HTML5:** estruturação das páginas e dos conteúdos.
- **CSS3:** estilização, organização visual e personalização do site.
- **JavaScript:** funcionalidades interativas, gerenciamento de mensagens e manipulação de dados.
- **Bootstrap 5:** apoio à construção da interface.
- **LocalStorage:** armazenamento das mensagens diretamente no navegador.
- **EmailJS:** integração do formulário de contato com o envio de e-mails.
- **GitHub Pages:** hospedagem e publicação do portfólio na internet.

## Estrutura do projeto

O projeto está organizado nos seguintes arquivos:

| Arquivo | Função |
|---|---|
| `index.html` | Página inicial e apresentação pessoal |
| `MeuPerfil.html` | Informações sobre minha trajetória e perfil |
| `CH.html` | Conteúdos de Ciências Humanas |
| `CN.html` | Conteúdos de Ciências da Natureza |
| `LGG.html` | Conteúdos de Linguagens |
| `MAT.html` | Conteúdos de Matemática |
| `TI.html` | Conteúdos da formação técnica em Informática |
| `Repositorio.html` | Apresentação dos projetos desenvolvidos |
| `style.css` | Estilização geral das páginas |
| `contato.js` | Gerenciamento do formulário e das mensagens |

O projeto também utiliza arquivos de imagem para complementar sua apresentação visual.

## Formulário de contato

O portfólio possui um formulário que permite aos visitantes enviar mensagens por meio de três campos:

- Nome;
- E-mail;
- Mensagem.

O formulário utiliza JavaScript para capturar as informações e o EmailJS para encaminhar os dados ao meu endereço de e-mail.

Após o preenchimento e envio, o sistema apresenta uma mensagem informando se a operação foi realizada com sucesso.

## Armazenamento de dados

As mensagens recebidas também são armazenadas no LocalStorage do navegador.

Os dados são organizados em formato JSON, utilizando os métodos `JSON.stringify()` e `JSON.parse()` para transformar objetos em texto e recuperar as informações armazenadas.

Quando não existem mensagens salvas, o sistema cria automaticamente 20 registros fictícios para demonstrar o funcionamento da aplicação.

## Painel administrativo e CRUD

O projeto conta com um painel administrativo que permite visualizar e gerenciar as mensagens armazenadas.

O painel apresenta as seguintes funcionalidades:

- **Create:** cadastro de novas mensagens por meio do formulário.
- **Read:** visualização das mensagens recebidas.
- **Update:** edição dos dados de uma mensagem.
- **Delete:** exclusão de mensagens.

Para acessar o painel administrativo, utilize o atalho:

`Ctrl + Shift + A`

As operações de gerenciamento são realizadas por meio de JavaScript e armazenadas no LocalStorage.

**Observação:** o painel é uma funcionalidade demonstrativa e não possui autenticação de segurança. O atalho apenas oculta ou exibe sua interface.

## Publicação do projeto

O portfólio é hospedado por meio do GitHub Pages, permitindo o acesso às páginas através de um navegador, inclusive em dispositivos móveis.

Para acessar o projeto, utilize o endereço disponibilizado na seção GitHub Pages do repositório.

## Objetivo acadêmico

O desenvolvimento deste portfólio representa a aplicação prática dos conhecimentos adquiridos durante o Ensino Médio Técnico. Além das competências relacionadas à programação e ao desenvolvimento web, o projeto busca demonstrar a integração entre diferentes áreas do conhecimento e suas contribuições para minha formação.

---

**Desenvolvido por Gregory Santos de Oliveira — 2026.**
