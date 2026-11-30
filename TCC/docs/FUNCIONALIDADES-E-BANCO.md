# Informações para a documentação

## 1. Funcionalidades

O Projeto X é uma plataforma para ajudar estudantes do ensino médio a descobrirem áreas profissionais que combinam com o seu perfil e a se prepararem para o mercado de trabalho. O sistema não escolhe uma profissão para o estudante: ele mostra possibilidades e caminhos.

### 1.1 Cadastro e acesso
- O estudante cria uma conta com nome, usuário e senha.
- O usuário é único — não pode ter outro igual, mesmo com letras maiúsculas.
- Idade e cidade são opcionais.
- Existe uma conta de demonstração para a apresentação da banca.
- O estudante pode entrar, sair e excluir a conta quando quiser.

### 1.2 Questionário em etapas (joguinho)
- O questionário é apresentado como um joguinho, com um bonequinho que anda entre as perguntas.
- Ele é dividido em 4 etapas: Interesses, Habilidades, Competências e Preferências.
- No começo, só a primeira etapa está aberta. As outras ficam com cadeado e vão sendo liberadas conforme o estudante termina cada uma.
- São 34 perguntas, respondidas uma de cada vez.
- O progresso é salvo automaticamente: se o estudante sair, pode voltar e continuar de onde parou.
- Ao final, o sistema mostra um boletim com as áreas que mais combinam com o perfil.

### 1.3 Áreas profissionais
- O sistema trabalha com 12 áreas, como Tecnologia, Saúde, Educação, Design e outras.
- Cada área tem uma explicação, competências necessárias, exemplos de carreiras e caminhos de formação.
- O estudante pode clicar em qualquer área para ver a trilha de desenvolvimento.
- A trilha mostra o que fazer primeiro, o que estudar e como se preparar.

### 1.4 Simulados
- Existem três simulados: um geral, um de tecnologia e um de saúde.
- Cada um tem 15 perguntas de múltipla escolha, sem tempo correndo.
- No final, o estudante vê o gabarito com a explicação de cada resposta.
- O simulado serve para treinar entrevistas, currículo, dinâmica de grupo e situações de trabalho.
- O resultado do simulado não muda a trilha do questionário.

### 1.5 Materiais de preparação
- Uma seção com dicas de como montar um currículo.
- Outra com dicas de como escrever uma redação.
- É só leitura, sem correção automática.

### 1.6 Histórico e comparação
- O sistema guarda as últimas 5 vezes em que o estudante fez o questionário.
- Também guarda os últimos 5 simulados.
- O estudante pode comparar duas tentativas para ver se melhorou.

### 1.7 Boletim e relatório
- Mostra as áreas com mais de 60% em destaque.
- Mostra as áreas entre 40% e 59% em um botão "ver mais".
- Áreas abaixo de 40% não aparecem.
- Tem um gráfico simples com as melhores áreas.
- O boletim pode ser impresso ou salvo em arquivo.

### 1.8 Ajuda dentro do site
- Existe um botão flutuante com um robozinho no canto da tela.
- Ele tira dúvidas sobre o questionário, as etapas, as áreas, os simulados, a conta e a privacidade.
- Ele responde somente assuntos do site — não é uma IA externa e não custa nada.

### 1.9 Cuidado com os dados
- Cada estudante vê somente os seus próprios resultados.
- A senha fica protegida.
- O estudante pode apagar a conta e todos os dados, sem deixar resto.

---

## 2. Banco de dados

### 2.1 Qual banco foi usado
O sistema usa o **PostgreSQL**, um banco de dados seguro e muito usado. Ele fica guardado no próprio computador onde o sistema roda, para facilitar a apresentação do TCC.

Para a demonstração, caso o banco não esteja configurado, o sistema salva as informações em um arquivo no computador. O funcionamento é o mesmo.

### 2.2 O que fica guardado

**Dados da conta**
- Nome do estudante;
- Nome de usuário;
- Senha protegida (ninguém consegue ler o que está escrito);
- Idade e cidade, se a pessoa informou.

**Andamento do questionário**
- Em qual pergunta o estudante parou;
- Quais perguntas ele já respondeu e o que marcou;
- Se ele já terminou ou não.

É isso que permite continuar de onde parou quando a pessoa sai e volta.

**Resultados**
- A porcentagem de cada uma das 12 áreas;
- O que a pessoa respondeu sobre preferências;
- Qual foi a área com maior compatibilidade;
- A data da tentativa.

Guardamos só as 5 tentativas mais recentes.

**Simulados**
- Qual simulado foi feito;
- Quantas perguntas a pessoa acertou;
- Quantas perguntas tinha o simulado;
- A porcentagem de acerto;
- A data.

Também ficam só os 5 últimos.

**Registro de acesso**
- Entradas e saídas do sistema ficam anotadas, com usuário, ação e data, para conferência da equipe.

### 2.3 Como os dados são usados
- Para mostrar as áreas que combinam com o estudante;
- Para o estudante continuar o questionário de onde parou;
- Para mostrar o histórico e a evolução;
- Para guardar os resultados dos simulados.

Os dados não são vendidos nem enviados para outras pessoas ou sites.

### 2.4 O que acontece quando a conta é apagada
Ao excluir a conta, tudo é removido junto: dados da conta, andamento do questionário, resultados, simulados e registros de acesso. Não fica nada salvo.
