# Explicação simples do sistema

## 1. Como funciona o questionário

O questionário é uma conversa com o estudante, dividida em 4 partes, com 34 perguntas no total.

**Parte 1 — Do que você gosta (12 perguntas).** Perguntas sobre o que desperta a curiosidade da pessoa: mexer com computador, cuidar de pessoas, debater assuntos, ensinar, criar coisas, lidar com números, estar na natureza, cozinhar e receber gente. A pessoa responde de 0 a 4, sendo 0 "não tem a ver comigo" e 4 "amo".

**Parte 2 — O que você já sabe fazer (10 perguntas).** Aqui não importa só curso feito. Importa o que a pessoa já fez na vida: um bico, um trabalho voluntário, uma experiência na escola. Também de 0 a 4, de "nunca fiz" até "faço sempre".

**Parte 3 — Como você age nas situações (8 perguntas).** São situações do dia a dia, como "quando o grupo trava, o que você faz?". A pessoa escolhe uma das alternativas. Isso mostra comunicação, organização, criatividade e liderança.

**Parte 4 — Onde você se sente bem (4 perguntas).** Se prefere trabalhar sozinho ou em equipe, em ambiente calmo ou agitado, com muito ou pouco contato com pessoas. Essas respostas **não** contam pontos: só ajudam a decidir empates.

**Como as perguntas foram feitas.** Escrevemos em linguagem de adolescente, com situações reais da escola e da vida. Não usamos perguntas do tipo "você é organizado?", porque a pessoa pode responder o que gostaria de ser. Em vez disso, perguntamos o que ela **faz** quando acontece algo.

**Como o sistema descobre as áreas.** Cada resposta aponta para uma, duas ou três áreas. Por exemplo, "gostar de criar conteúdo" conta para Design e também para Comunicação, com pesos diferentes. O sistema soma os pontos de cada área e calcula uma porcentagem de compatibilidade. Depois mostra as áreas que mais combinam com o estudante — nunca uma profissão certa.

**Como o resultado aparece.** As áreas com mais de 60% aparecem primeiro. As que ficam entre 40% e 59% ficam num botão "ver mais". As abaixo de 40% não aparecem, para não confundir. Se duas áreas empatam, as preferências da pessoa desempatam.

**Uma vantagem importante:** o estudante pode parar no meio e voltar depois que continua de onde parou, porque o progresso fica salvo.

---

## 2. Simulados e preparação para o trabalho

Os simulados são treinos que imitam uma entrevista de emprego e um processo seletivo. O estudante responde e vê o que acertou e o que errou, com explicação.

**Quais simulados existem.**
- **Simulado geral:** vale para qualquer área. Fala de currículo, entrevista, dinâmica em grupo, e-mail, pontualidade e cuidados com dados.
- **Simulado de tecnologia:** para quem pensa em suporte ou programação.
- **Simulado de saúde:** para quem pensa em enfermagem, atendimento e cuidado.

**O que aparece neles.**
- Perguntas de entrevista de emprego, como "fale sobre você" e "qual seu ponto a melhorar".
- Orientações de currículo: o que colocar, o que evitar, como ser objetivo.
- Conhecimentos gerais: pontualidade, e-mail profissional, roupa, apresentação.
- Situações de dinâmica em grupo: saber ouvir, colaborar e respeitar a vez dos outros.
- Situações de pressão: como organizar o tempo e o que fazer primeiro.
- Ética: sigilo, consentimento e cuidado com dados das pessoas.

**Como funciona.** Cada simulado tem 15 perguntas de múltipla escolha, sem tempo correndo. No final, o estudante vê o gabarito com a explicação de cada questão. O simulado serve só para treinar: **não muda o resultado do questionário**.

**Materiais de apoio.** Além dos simulados, o site tem uma parte de materiais com um passo a passo de currículo e de redação, para o estudante consultar quando precisar.

---

## 3. Privacidade e proteção dos dados

Como o site é feito para adolescentes, tomamos cuidado redobrado com os dados, seguindo a lei de proteção de dados (LGPD).

**O que pedimos.** Só pedimos o necessário: nome, um nome de usuário, uma senha e, se a pessoa quiser, idade e cidade. Não pedimos e-mail, CPF, endereço, renda nem nada que não seja preciso.

**Como guardamos.** A senha fica guardada de forma segura, sem que ninguém consiga ler. Cada estudante só vê os próprios resultados. Nada é compartilhado com outros usuários e não existe ranking público.

**Para que usamos.** Usamos os dados apenas para mostrar as áreas que combinam com o estudante e para ele continuar o questionário de onde parou. Não vendemos nem repassamos dados.

**Direitos do estudante.** A pessoa pode ver e mudar seus dados, pode sair quando quiser e pode **apagar a conta**. Ao apagar, tudo é removido: conta, resultados, respostas e simulados. Nada fica guardado.

**Cuidado com adolescentes.** O uso é pensado para acontecer na escola, com acompanhamento de professores e orientadores. A linguagem é clara e o site não faz diagnóstico psicológico nem define a profissão de ninguém.

---

## 4. Banco de dados e armazenamento

**O que é o banco de dados.** É o lugar onde as informações ficam guardadas de forma organizada, como uma planilha que ninguém vê. Usamos um sistema de banco de dados chamado PostgreSQL, que é seguro e muito usado.

**O que fica guardado.**
- Os dados da conta (nome, usuário, senha protegida, idade e cidade, se informados).
- As respostas do questionário enquanto o estudante não termina — é isso que permite continuar depois.
- Os resultados das últimas 5 vezes que a pessoa fez o questionário.
- O desempenho nos simulados das últimas 5 vezes.

**Como funciona na prática.** O estudante vai respondendo e o sistema vai guardando. Se ele sair, o sistema sabe onde ele parou. Quando termina, o resultado fica salvo e o estudante pode ver depois.

**Se não tiver banco.** Para a apresentação, caso não seja possível usar um banco de dados, o sistema guarda as informações no próprio computador, só para a demonstração funcionar. A lógica é a mesma.

**Como ligar o sistema.** Abrir a pasta do projeto, instalar o que falta e dar o comando de partida. O site abre no navegador, no endereço do próprio computador.

**Excluir e backup.** Apagar a conta apaga tudo, sem deixar resto. E, durante a apresentação, é bom fazer uma cópia de segurança dos dados de vez em quando.
