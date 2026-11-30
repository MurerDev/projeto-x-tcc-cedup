# Inteligência artificial: duas situações diferentes

Ao longo do projeto aparecem duas menções a inteligência artificial que podem gerar confusão. É importante separá-las: uma é uma ferramenta usada pela equipe para **construir** o sistema; a outra seria um recurso de IA **dentro** da plataforma, voltado ao estudante. São coisas distintas.

---

## 1. IA como apoio à programação (fora do sistema)

A primeira situação acontece **antes** da plataforma existir, durante o desenvolvimento. A equipe usou ferramentas de inteligência artificial, como o Claude, para ajudar na programação.

Nesse caso, a IA atuou como uma espécie de apoio para os integrantes: ajudou a escrever parte do código, a organizar ideias, a revisar textos e a tirar dúvidas técnicas. Ela foi usada como uma ferramenta de trabalho da equipe, do mesmo modo que se usa um editor de código ou um site de documentação.

**Essa IA não faz parte do site.** Ela não está rodando dentro da plataforma, não é acessada pelo estudante e não participa do cálculo dos resultados. O estudante nunca interage com ela. O produto final entregue é o código — a ferramenta usada para escrevê-lo é um detalhe do processo de desenvolvimento e não uma funcionalidade do sistema.

---

## 2. IA dentro da plataforma (voltada ao estudante)

A segunda situação seria a presença de recursos de inteligência artificial **funcionando dentro do site**, para ajudar o estudante a usar a plataforma.

No planejamento do TCC, essa ideia apareceu como possibilidade: um ajudante que explicasse termos das perguntas, ajudasse a entender questões dos simulados ou desse orientações extras. Mas ficou definido que a IA **não seria obrigatória**. A prioridade era que o sistema funcionasse com regras próprias, controladas e explicáveis.

É importante deixar claro: **a análise do perfil do estudante não usa inteligência artificial**. O cálculo de compatibilidade das áreas é feito por regras definidas pela equipe — cada resposta tem um peso, os pontos são somados e a porcentagem de cada área é calculada por uma fórmula fixa. Isso foi uma decisão consciente do TCC, porque torna o resultado transparente: a banca consegue ver exatamente como o sistema chegou àquele número. A IA poderia até ser usada para isso, mas foi descartada justamente para evitar um resultado "caixa-preta", difícil de explicar.

---

## 3. O que está implementado de fato

Hoje, o único recurso parecido com inteligência artificial dentro da plataforma é o **ajudante flutuante** (o botão com o robozinho no canto da tela).

Mas ele **não é uma IA de verdade**. Ele funciona com um conjunto fixo de respostas treinadas pela equipe: quando o estudante escreve uma pergunta, o sistema reconhece palavras-chave e escolhe a resposta já preparada sobre aquele assunto. Ele sabe falar sobre o questionário, as etapas, as áreas, os simulados, os materiais, a conta e a privacidade. Se a pergunta sair do tema, ele responde que só pode falar sobre o Projeto X.

Ou seja, ele é um **ajudante com respostas programadas**, e não um modelo de inteligência artificial que "pensa" ou aprende. Isso tem algumas vantagens: não custa nada, não precisa de internet, não envia dados dos estudantes para empresas externas e sempre dá a mesma resposta para a mesma dúvida — o que é bom para um trabalho acadêmico.

**Resumo das funcionalidades com IA implementadas:** nenhuma utiliza IA generativa ou externa. O ajudante é baseado em regras simples, e o cálculo das áreas é feito por fórmulas definidas no projeto.

---

## 4. Por que essa distinção importa

Separar as duas situações evita confundir a banca. O que a equipe deve dizer é:

- usamos IA **como ferramenta de apoio** para escrever e revisar o código durante o desenvolvimento;
- o sistema entregue **não depende de IA externa** para funcionar;
- a análise de perfil é feita por **regras explicáveis**, e não por IA;
- o ajudante do site é um **recurso de respostas fixas**, sem IA generativa.

Isso reforça dois pontos fortes do TCC: o resultado é auditável e a plataforma funciona de forma independente, sem custo extra e sem enviar dados dos estudantes para serviços de terceiros.
