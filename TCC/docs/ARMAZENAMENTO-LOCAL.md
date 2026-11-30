# Armazenamento local (quando o PostgreSQL não está configurado)

## Como funciona

O sistema foi preparado para usar o PostgreSQL como banco de dados principal. Porém, para facilitar a apresentação do TCC, ele também funciona sem banco de dados instalado.

A decisão é automática: quando o sistema liga, ele verifica se existe uma configuração de conexão com o PostgreSQL. Se existir, usa o banco. Se não existir, ele passa a guardar as informações em um **arquivo local**, no próprio computador onde o servidor está rodando.

Esse arquivo fica dentro da pasta do servidor, com o nome **data.json**. Ele é criado na primeira vez que o sistema precisa salvar alguma coisa. Antes disso, se o arquivo não existir, o sistema começa com uma estrutura vazia.

Sempre que acontece uma ação — criar conta, responder perguntas, finalizar um questionário ou fazer um simulado — o sistema lê esse arquivo, inclui a nova informação e grava tudo de novo. É como se fosse uma planilha salva em disco: a cada mudança, o arquivo é atualizado.

## Qual formato de arquivo é usado

É usado o formato **JSON** (arquivo `.json`), um formato de texto bem comum para guardar dados de forma organizada. As informações ficam escritas em texto, com pares de nome e valor, o que permite que qualquer pessoa consiga abrir e ler o arquivo com um editor de texto comum.

O arquivo não precisa de um programa de banco de dados para funcionar. Ele está junto do projeto e acompanha a pasta do servidor.

## Quais informações são armazenadas

Dentro do `data.json` ficam guardados os mesmos dados que iriam para as tabelas do banco de dados:

- **Contas dos estudantes:** nome, usuário, senha protegida por hash, idade e cidade (quando informadas), data de criação e a data da última troca de usuário.
- **Sessões:** os tokens de acesso de quem está logado e a data de validade de cada um.
- **Andamento do questionário:** em qual pergunta o estudante parou, quais respostas já marcou e se a etapa foi finalizada. É isso que permite continuar de onde parou.
- **Resultados:** a porcentagem de compatibilidade das 12 áreas, as preferências e qual foi a área principal de cada tentativa. Guarda somente as cinco tentativas mais recentes.
- **Simulados:** qual simulado foi feito, quantos acertos, quantas questões e a porcentagem. Também guarda somente os cinco últimos.
- **Registro de acesso:** anotações de entradas e ações relevantes, com o usuário, o tipo de ação, detalhes e data.
- **Contador interno:** um número usado para gerar novos códigos de identificação para os cadastros.

## Diferença para o banco de dados

Na prática, o funcionamento é o mesmo. O estudante não percebe a diferença: cria conta, responde, salva e volta depois normalmente.

A diferença está apenas em como os dados são guardados. No PostgreSQL, as informações ficam em tabelas dentro de um sistema de banco de dados. No modo local, ficam nesse único arquivo de texto na pasta do servidor.

Esse modo local existe apenas para garantir que a apresentação funcione mesmo em um computador sem banco de dados instalado. Em um ambiente definitivo, basta configurar a conexão com o PostgreSQL para o sistema passar a usar o banco, sem precisar mudar a lógica do site.

## Cuidados

Como o arquivo fica no computador, ele deve ser mantido junto com a pasta do projeto se quiser levar os dados de uma máquina para outra. Para apagar tudo, basta excluir a conta pelo próprio sistema — ele remove os dados da pessoa do arquivo, sem deixar resto.
