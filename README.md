# Fintech

Projeto desenvolvido para a fase **Integration** da FIAP, com o objetivo de integrar uma aplicação full-stack utilizando **Spring Boot**, **Oracle Database** e **React com Vite**.

O sistema simula uma aplicação de controle financeiro pessoal, permitindo que o usuário cadastre contas, registre movimentações financeiras e acompanhe um resumo geral do saldo, receitas, despesas e investimentos.

---

## Autor

**Victor Pedro Gaspar Martins Silva**  
RM566730

Grupo: Grupo 2

---

## Sobre o projeto

A proposta do projeto é construir uma aplicação web integrada com front-end, back-end e banco de dados, aplicando conceitos de desenvolvimento full-stack.

A aplicação permite:

- realizar login;
- cadastrar novo usuário;
- cadastrar contas bancárias;
- listar, editar e excluir contas;
- cadastrar movimentações financeiras;
- listar, editar e excluir movimentações;
- visualizar um resumo financeiro na tela inicial;
- acessar uma tela de perfil;
- tratar rotas inexistentes com página 404.

O projeto foi desenvolvido com foco em uma estrutura simples, organizada e funcional para demonstrar a integração entre as camadas da aplicação.

---

## Estrutura do projeto

```text
fintech-grand-finale/
│
├── backend-fintech/
│
├── frontend-fintech/
│
└── README.md
```

## Configuração do banco de dados

Para a FIAP, as credenciais do Oracle FIAP ja estão configuradas em:

```text
backend-fintech/src/main/resources/application.properties
```

Para git:
O arquivo `application.properties` não foi incluído no repositório por conter dados sensíveis.

Para rodar o backend, crie um arquivo:

```text
backend-fintech/src/main/resources/application.properties
```

Com base no arquivo:

```text
backend-fintech/src/main/resources/application-example.properties
```

## Como rodar o backend

Entre na pasta:

```bash
cd backend-fintech
```

Execute:

```bash
mvnw.cmd spring-boot:run
```

Se tiver Maven instalado:

```bash
mvn spring-boot:run
```

O backend roda em:

```text
http://localhost:8080
```

## Como rodar o frontend

Entre na pasta:

```bash
cd frontend-fintech
```

Instale as dependencias:

```bash
npm install
```

Rode:

```bash
npm run dev
```

O frontend abre em:

```text
http://localhost:5173
```

## Login de teste

```text
email: teste@fintech.com
senha: 123456

ou "Cadastrar novo usuário"
```

## Telas do frontend

- Login
- Cadastro de usuário
- Home
- Contas
- Movimentações
- Perfil
- Pagina 404

## Regras do resumo financeiro

Na Home, o resumo usa as movimentacoes cadastradas:

- Receita aumenta o saldo disponível.
- Despesa reduz o saldo disponível.
- Investimento reduz o saldo disponível e aumenta o total investido.
- Resgate aumenta o saldo disponível e reduz o total investido.

## Exemplos de teste

Login:

```json
{
    "email": "teste@fintech.com",
    "senha": "123456"
}
```

Ou criar usuário:

```json
{
    "nome": "Usuario Teste2",
    "email": "teste2@fintech.com",
    "senha": "123456",
    "status": "ATIVO"
}
```

Criar conta:

```json
{
    "banco": "Banco FIAP",
    "agencia": "0001",
    "numero": "123456",
    "tipo": "CORRENTE",
    "saldo": 1000,
    "status": "ATIVA"
}
```

Criar movimentações:

```json
{
    "descricao": "Salário",
    "valor": 3500,
    "tipo": "RECEITA",
    "categoria": "Renda",
    "dataMovimentacao": "2026-05-19",
    "status": "ATIVA"
}
```

Tipos de movimentações

```text
RECEITA
DESPESA
INVESTIMENTO
RESGATE
```

## Banco de dados

O projeto usa principalmente as tabelas:

- `T_FINT_USUARIO`
- `T_FINT_CONTA`
- `T_FINT_SALDO`
- `T_FINT_TIPO`
- `T_FINT_MOVIMENTACAO`
- `T_FINT_RECEITA`
- `T_FINT_DESPESA`
- `T_FINT_INVESTIMENTO`

Relacionamentos:

- Um usuario pode ter varias contas.
- Uma conta pode ter varias movimentacoes.
- Uma conta pode ter um saldo.
- Uma movimentacao possui um tipo cadastrado em `T_FINT_TIPO`.
- Receita, despesa e investimento detalham uma movimentacao.

## Tecnologias utilizadas

- Java 17
- Spring Boot
- Spring Data JPA
- Oracle
- ReactJS
- Vite
- React Router
- Bootstrap
- HTML, CSS e JavaScript
