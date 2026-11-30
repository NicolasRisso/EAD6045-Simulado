# Guia de Intuição — EAD6045 (Zero Decoreba)
**Técnicas Avançadas de Modelagem e Análise Multimetodológica em Administração**  
PPGA FEA-USP | Prof. Luis Hernan Contreras Pinochet | Leitura rápida: ~10–15 min

> **A filosofia da prova (dos próprios slides do professor):** *"A pergunta orienta o modelo. A mensuração dá significado aos números. O desenho de pesquisa delimita a conclusão."*  
> Em vez de decorar 20 tabelas de números, este guia foca em **entender para que cada método serve, qual pergunta ele responde e quando um faz sentido no lugar do outro**.

---

## 1. O Mapa da Disciplina: Qual Ferramenta Usar?

Pense nas 6 aulas como uma **caixa de ferramentas**. Nenhuma ferramenta é "melhor" que a outra — cada uma responde a uma **pergunta diferente**:

| Se a sua pergunta for... | Use... | Ideia em 1 frase |
| :--- | :--- | :--- |
| "Minha teoria inteira bate com os dados?" | **CB-SEM** | Testa se o desenho teórico reproduz as covariâncias observadas (**confirmar teoria**). |
| "Quanto consigo explicar e prever um alvo complexo?" | **PLS-SEM** | Combina indicadores em escores para maximizar explicação ($R^2$) e **predição**. |
| "Quero usar PLS, mas meus construtos são fatores comuns." | **PLSc** | PLS consistente: corrige o viés do PLS padrão em blocos reflexivos. |
| "Sem um nível mínimo de $X$, $Y$ simplesmente não acontece?" | **NCA** | Acha **gargalos** (condições *necessárias, mas não suficientes*). |
| "E se a relação não for linha reta? Quem pesa mais na prática?" | **SEM + RNA (MLP)** | 2 estágios: SEM testa o **"porquê"** (linear); RNA captura **curvas** e rankeia importância. |
| "Para quem ou em qual contexto $X \to Y$ fica mais forte/fraca?" | **Moderação (PROCESS)** | Testa se uma terceira variável muda a **força ou o sinal** da relação. |
| "Quais *combinações* diferentes levam ao mesmo resultado?" | **fsQCA** | Descobre **receitas** (múltiplos caminhos = *equifinalidade*), sem exigir simetria. |
| "Como testar um método antes de ter dados reais?" | **Cópula Gaussiana** | Simula respostas Likert mantendo a estrutura de correlação entre variáveis. |

---

## 2. Aula 1 — Base de Dados, Correlação, Mensuração e SEM

### 2.1 Dados, Correlação e o Perigo de Olhar Só o Número
- **Unidade de análise:** é o que cada linha da tabela representa (pessoa, equipe, empresa, país). Confundir níveis gera conclusões erradas.
- **Tipos de variável:**
  - **Nominal:** rótulos sem ordem (setor, sim/não).
  - **Ordinal:** categorias com ordem, mas sem distância garantidamente igual (escolaridade, **Likert**).
  - **Discreta:** contagem (nº de compras). **Contínua:** medição em intervalo (tempo, distância, receita).
- **Covariância vs. Correlação:** a covariância muda se você trocar horas por minutos; a **correlação** padroniza (tira a unidade) e fica sempre entre $-1$ e $+1$.
- **Pearson vs. Spearman:**
  - **Pearson ($r$):** mede associação **em linha reta** usando os valores reais. Curvas e valores extremos (*outliers*) enganam o Pearson.
  - **Spearman ($\rho$):** transforma tudo em **ranking (postos)** e mede se a relação sobe ou desce de forma **monotônica** (mesmo fazendo curva). Bom para dados ordinais, mas perde a distância exata entre valores e sofre com muitos empates.
- **Por que sempre olhar o gráfico?**
  - **Correlação zero pode esconder uma curva perfeita** (ex.: parábola $Y = X^2$ tem $r = 0$).
  - **Quarteto de Anscombe (1973):** 4 nuvens de pontos totalmente diferentes (reta, curva, outlier, ponto isolado) produzem quase o mesmo $r \approx 0,816$.
- **Associação $\neq$ Causalidade:** duas coisas sobem juntas por vários motivos (ex.: **causa comum** — calor aumenta tanto venda de sorvete quanto ocorrências na praia; sono/carga explicam café e desempenho). Para falar em causa, o que manda é o **desenho de pesquisa** (não o software nem o $R^2$).

### 2.2 Mensuração: Reflexivo vs. Formativo (e MIMIC)
Antes de ligar construtos (conceitos não observáveis diretamente, como *confiança*), você precisa saber **como** eles se ligam às perguntas do questionário (variáveis observadas). E a **validade de conteúdo** (fazer sentido teórico e ser compreensível) vem **antes** de rodar qualquer conta.

- **Reflexivo ("espelho"):** o construto **causa/explica** os indicadores (seta sai do construto para os itens). Como gripe causando febre e tosse: espera-se que os itens andem juntos (alta correlação) e, se você tirar um item, o conceito central continua lá (só perde precisão).
- **Formativo / Compósito ("tijolos"):** os indicadores **constroem** o construto (seta entra no construto). Como renda + escolaridade + moradia formando status socioeconômico: os itens **não precisam** ser correlacionados entre si, mas se você tirar um item, **muda o significado** do construto.
- **Modelo MIMIC:** junta os dois mundos — múltiplas causas entrando no construto e múltiplos indicadores reflexivos saindo dele.

### 2.3 Anatomia de um Modelo SEM
- **Modelo de Mensuração:** liga cada construto às suas perguntas (avalia-se **primeiro** — não adianta olhar setas estruturais se suas medidas estão ruins).
- **Modelo Estrutural:** liga construto a construto (suas hipóteses).
- **Exógeno vs. Endógeno:** exógeno **não recebe** seta estrutural de ninguém no desenho; endógeno **recebe** pelo menos uma seta (e tem variância explicada, $R^2$). *Cuidado:* ser exógeno no diagrama não prova exogeneidade causal na vida real!
- **Mediação vs. Moderação:**
  - **Mediação:** explica o **mecanismo** (*como / por quê*). $X$ afeta $M$, que afeta $Y$ (efeito indireto $= a \times b$; direto $= c'$).
  - **Moderação:** explica **quando / para quem**. A inclinação da relação $X \to Y$ muda dependendo do nível do moderador.

### 2.4 CB-SEM vs. PLS-SEM vs. PLSc (e os 3 Mitos!)
- **CB-SEM** (Jöreskog & Sörbom / LISREL; Bollen; Kline; softwares: `lavaan` no R, AMOS, Mplus, LISREL, JASP, SmartPLS 4): trata construtos como **fatores comuns**, compara covariâncias observadas vs. implícitas pela teoria e foca em **ajuste global** e **teste de teoria**. No `lavaan`: `=~` define mensuração, `~` define regressão, e `WLSMV` trata dados ordinais.
- **PLS-SEM** (Wold — *soft modeling*; Lohmöller; Chin 1998; Hair et al.): cria **compósitos ponderados** (escores) de forma iterativa para maximizar variância explicada ($R^2$) e **predição fora da amostra** (*PLSpredict*, *CVPAT*). Usa **bootstrap** (reamostragem com reposição) para estimar incerteza (IC 95% não cruza zero = significativo).
- **PLSc (PLS consistente):** corrige o PLS padrão em blocos reflexivos para aproximar os resultados de modelos de fator comum.

> **Pegadinha Clássica — Os 3 Mitos que o Professor Desmontou na Aula 1:**
> 1. *"CB-SEM exige dados normais"* → **Falso!** Estimadores robustos e para dados ordinais (como `WLSMV`) lidam com isso.
> 2. *"PLS resolve amostra pequena"* → **Falso!** A amostra precisa ter **poder estatístico** para o tamanho do efeito esperado. A "regra das 10 vezes" sozinha é insuficiente (use análise de poder / G*Power / simulação).
> 3. *"Todo tema novo/exploratório pede PLS"* → **Falso!** O tema ser novo não define se o construto é fator comum ou compósito nem qual é seu objetivo estatístico.

---

## 3. Aula 2 — PLS-SEM na Prática, Qualidade dos Dados e CMB

Na Aula 2, o foco é o passo a passo de replicar um artigo real (Contreras Pinochet et al., 2024, *REGE*, tecnologias inteligentes em supermercados, $n=469$) usando **G*Power** (tamanho de amostra/poder), **WebPower** (teste de normalidade multivariada de **Mardia**), **R/RStudio**, **JASP** e **SPSS**.

- **Análise Fatorial (Shrestha, 2021):** antes de rodar, checa se os dados sequer formam fatores (se há correlação suficiente entre os itens — KMO e teste de Bartlett).
- **Validade Convergente vs. Discriminante:**
  - **Convergente (AVE):** os itens do *mesmo* construto realmente convergem para a mesma ideia?
  - **Discriminante:** construtos teoricamente diferentes (ex.: *confiança* e *satisfação*) são de fato distintos nos dados, ou estão medindo a mesma coisa?
    - **Fornell & Larcker (1981):** método clássico (compara variância compartilhada interna vs. correlação com outros construtos), mas hoje considerado menos sensível.
    - **HTMT (Henseler et al., 2015; Franke & Sarstedt, 2019):** padrão atual — compara correlações *entre* construtos diferentes com correlações *dentro* do mesmo construto (e deve ser avaliado também com intervalo de confiança via bootstrap).
- **Common Method Bias (CMB — Viés do Método Comum):**
  - *O problema:* quando você coleta tudo na mesma pesquisa, com a mesma escala e o mesmo respondente ao mesmo tempo, parte da correlação pode ser **ilusão do método**, não relação real (Jordan & Troth, 2019 destacam que prevenção no desenho do questionário importa tanto quanto testes estatísticos).
  - **Teste de Fator Único de Harman (Kock, 2021):** roda uma fatorial sem rotação para ver se um único fator "engole" a maior parte da variância. É tradicional, mas pouco sensível.
  - **Colinearidade Total / Full Collinearity (Kock, 2015):** abordagem recomendada no PLS-SEM — checa se há colinearidade excessiva (VIF) entre todos os construtos ao mesmo tempo. Se o VIF total ficar baixo, não há sinal de CMB.

---

## 4. Aula 3 — Dados Sintéticos com Cópula Gaussiana

**Para que serve?** Para criar bases simuladas de escalas ordinais (Likert 1–7) que **respeitam a estrutura de correlação teórica** de um questionário — útil para aulas, testes de código e planejamento de pesquisa antes de ir a campo.

- **Por que não gerar números aleatórios independentes?** Porque em um questionário real, itens do mesmo construto andam juntos e construtos se relacionam. Números independentes destruiriam toda a estrutura multivariada.
- **Como a Cópula Gaussiana funciona (em 4 passos simples):**
  1. Você define a **matriz de correlação latente** (precisa ser matematicamente válida — *positiva semidefinida*; se não for, regulariza os autovalores).
  2. Gera $N$ vetores de uma **normal multivariada** com essas correlações (usando semente fixa, ex. `seed = 42`, para reprodutibilidade).
  3. Passa pela **função acumulada normal (CDF)** para transformar em probabilidades uniformes entre 0 e 1.
  4. Corta essas probabilidades em **7 faixas** (pontos de corte das frequências marginais) para virar categorias **Likert de 1 a 7** (tratando explicitamente **itens invertidos**).
- **Validação:** confere frequências, correlação de **Spearman** (adequada a dados ordinais), consistência interna (**Alfa de Cronbach** e **Ômega de McDonald**), AFE e **análise de sensibilidade** mudando a semente aleatória.

> **Pegadinha de Ética/Transparência Científica:** Dados simulados **não são evidência empírica**! Deve-se declarar sempre que não há respondentes reais e **nunca** manipular artificialmente os parâmetros para inflar Alfa, cargas ou significância de hipóteses.

---

## 5. Aula 4 — Efeitos no PLS-SEM e NCA (Necessary Condition Analysis)

Além de aprofundar efeitos **diretos, indiretos, totais e moderadores** no PLS-SEM, a Aula 4 introduz uma mudança radical de mentalidade: a **NCA**, criada por **Jan Dul**.

- **A virada de chave (Lógica Aditiva vs. Lógica de Gargalo):**
  - **Regressão / SEM (suficiência média / aditiva):** "em média, mais $X$ aumenta $Y$". Um valor baixo em $X_1$ pode ser *compensado* por um valor alto em $X_2$.
  - **NCA (necessária, mas não suficiente):** "sem um nível mínimo de $X$, $Y$ **não ocorre** — nada compensa a falta dele!". *Analogia:* ter gasolina é necessário para o carro andar, mas tanque cheio não garante ganhar a corrida.
- **Como o NCA enxerga isso no gráfico?**
  - Olha para o **canto superior esquerdo** do gráfico de dispersão ($X$ baixo e $Y$ alto). Se houver uma **zona vazia (*empty space*)**, significa que ninguém conseguiu $Y$ alto com $X$ baixo → logo, $X$ é condição necessária!
  - Traça uma **linha de teto (*ceiling line*)** separando a zona vazia dos dados:
    - **CE-FDH:** linha em "degraus" (não assume forma linear; ótima para dados discretos/livres).
    - **CR-FDH:** linha reta de regressão passando pelos pontos do teto (mais suave, menos sensível a um único caso extremo).
  - **Tamanho do efeito ($d$):** proporção da área total ocupada pela zona vazia. Só importa se for relevante **e** estatisticamente significativo no **teste de permutação**.
  - **Tabela de Gargalo (*Bottleneck Table*):** a joia prática do método! Diz exatamente *qual nível mínimo de cada $X$* você precisa garantir para alcançar 50%, 70%, 90% de $Y$.
- **Combinando PLS-SEM + NCA (Richter et al., 2020):**
  - *Significativo no PLS e necessário no NCA:* **prioridade máxima** — aumentar $X$ melhora $Y$ em média, e abaixo do mínimo $Y$ trava.
  - *Não significativo no PLS, mas necessário no NCA:* **fator higiênico/gargalo** — acima do mínimo não agrega mais nada, mas se faltar, derruba $Y$!
  - *Significativo no PLS, mas não necessário no NCA:* ajuda em média, mas pode ser compensado por outros fatores.

---

## 6. Aula 5 — CB-SEM + Redes Neurais Artificiais (Abordagem Híbrida SEM-RNA)

**Por que juntar estatística clássica com Inteligência Artificial?**
- **CB-SEM (ou PLS-SEM)** é ótimo para explicar o **"porquê"** (testar hipóteses teóricas), mas assume **relações lineares** e compensatórias.
- **Redes Neurais Artificiais (RNAs / MLP — *Multilayer Perceptron*)** capturam **relações não lineares e não compensatórias** e têm alto poder preditivo — mas funcionam como "caixa-preta" (não servem sozinhas para testar hipóteses causais).
- **Abordagem Híbrida em 2 Estágios (SEM-RNA):**
  1. **Estágio 1 (SEM):** testa a teoria e identifica quais preditores são estatisticamente significativos.
  2. **Estágio 2 (RNA):** coloca **apenas os preditores significativos do SEM** como neurônios de entrada da rede (que passa por camada oculta com funções de ativação como sigmoide/tangente hiperbólica até a camada de saída).
- **Como evitar que a rede "decore" os dados (*overfitting*)?** Usa-se **validação cruzada (*k-fold*, ex.: 10-fold)**, dividindo os dados em treino e teste várias vezes e medindo o erro médio (**RMSE** — quanto menor e mais parecido entre treino e teste, melhor).
- **Análise de Sensibilidade:** abre um pouco a "caixa-preta" calculando a **importância relativa normalizada (%)** de cada preditor na RNA, permitindo comparar o ranking da RNA com o ranking dos coeficientes $\beta$ do SEM (ex.: caso do artigo de *Cyberloafing* no SPSS + Excel).

---

## 7. Aula 6 — Moderação (PROCESS) e fsQCA

### 7.1 Moderação
- Enquanto a **mediação** pergunta *"como/por quê $X$ afeta $Y$?"*, a **moderação** pergunta ***"quando / sob quais condições / para quem"*** essa relação muda (fortalece, enfraquece ou inverte de sinal).
- Na prática, testa-se um termo de **interação ($X \times M$)** e olham-se as inclinações condicionais (*simple slopes*) para diferentes níveis do moderador. Ferramenta clássica da aula: **macro PROCESS (Hayes)** para SPSS, SAS e R.

### 7.2 fsQCA (*Fuzzy-Set Qualitative Comparative Analysis* — Charles Ragin)
O fsQCA rompe completamente com a lógica linear e simétrica da regressão/SEM. Ele trabalha com **teoria dos conjuntos** (o quanto cada caso pertence a um conjunto, de 0 a 1) para descobrir **configurações (receitas)** que levam a um resultado.

- **Os 3 Pilares Conceituais do fsQCA (caem MUITO!):**
  1. **Causalidade Conjuntural:** fatores raramente agem isolados; o que importa é a **combinação** de condições atuando juntas.
  2. **Equifinalidade:** existem **múltiplos caminhos (receitas) diferentes** que levam ao mesmo resultado.
  3. **Assimetria Causal:** as receitas que explicam o *sucesso* ($Y$) **não são** simplesmente o inverso das receitas que explicam o *fracasso* ($\sim Y$). Por isso, analisa-se presença e ausência separadamente!
- **O fluxo do fsQCA (em 4 passos):**
  1. **Calibração:** transforma dados brutos em graus de pertinência de 0 a 1 usando **3 âncoras** (totalmente dentro, ponto de máxima ambiguidade/cruzamento, totalmente fora).
  2. **Análise de Necessidade:** testa se alguma condição isolada está quase sempre presente quando $Y$ ocorre.
  3. **Tabela Verdade (*Truth Table*):** lista todas as combinações possíveis, descarta combinações raras ou inconsistentes e aplica minimização booleana.
  4. **Soluções:** gera soluções **Complexa**, **Parcimoniosa** e **Intermediária** — comparando a parcimoniosa com a intermediária, separam-se condições ***core*** (centrais/fortes) de ***periféricas*** (de apoio).
- **As 2 Métricas do fsQCA (entenda a analogia!):**
  - **Consistência:** quão fielmente aquela receita leva ao resultado (análogo à **significância estatística**).
  - **Cobertura (*raw*, *unique*, *solution*):** qual fatia dos casos empíricos é explicada por aquela receita (análogo ao **$R^2$**).
- **Softwares:** fsQCA 4.1 e pacote `QCA` no R.

---

## 8. Bônus Sem Decoreba: A Direção das Métricas

Se aparecer uma tabela pronta na prova, você quase nunca precisa decorar 20 números — basta lembrar **a direção certa** e **4 âncoras de bom senso**:

- **Quanto MAIOR, melhor (qualidade / explicação / aderência):**
  - Cargas fatoriais, confiabilidade ($\alpha, \rho_A, \rho_C$), AVE, $R^2$, $f^2$, CFI, TLI, KMO, tamanho do efeito $d$ (NCA), Consistência e Cobertura (fsQCA).
  - *Atenção:* confiabilidade alta demais (perto de 1,00) pode indicar perguntas repetitivas/redundantes.
- **Quanto MENOR, melhor (erro / ruído / redundância / confusão):**
  - RMSEA, SRMR, RMSE/MAE (PLSpredict e RNA), VIF (colinearidade / CMB), HTMT (confusão entre construtos), $p$-valor.
- **As únicas 4 âncoras que vale ter de cabeça (porque têm lógica intuitiva):**
  1. **Metade (0,50):** AVE $\ge 0,50$ (o construto explica pelo menos metade da variância dos seus itens) e carga $\ge 0,708$ (justamente porque $0,708^2 = 0,50$!).
  2. **Confiabilidade básica (0,70):** $\alpha, \rho_A, \rho_C \ge 0,70$.
  3. **Intervalo de confiança (Bootstrap):** se o IC 95% **não contém o zero**, o efeito é significativo.
  4. **fsQCA exige mais para necessidade do que suficiência:** necessidade é super rigorosa ($\ge 0,90$), suficiência na Tabela Verdade um pouco mais flexível ($\ge 0,80$).
