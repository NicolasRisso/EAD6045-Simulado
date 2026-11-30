# Guia de Estudo 80/20 — EAD6045 (Direto ao Ponto)
**Técnicas Avançadas de Modelagem e Análise Multimetodológica em Administração**  
PPGA FEA-USP | Prof. Luis Hernan Contreras Pinochet | 2026  
**A prova:** 50 questões objetivas em 2 horas (~2,4 min/questão). Este guia traduz tudo para **português claro**, mantendo **100% dos termos, autores, softwares e cutoffs** que caem na prova.

---

## 0. Mapa Mental & Tabela-Mestra 80/20 (1 Página)

### Em Português Claro: Quando Usar Cada Método?

| Método | Lógica (em 1 frase) | Analogia Rápida | Para que serve na prática |
| :--- | :--- | :--- | :--- |
| **CB-SEM** | "A teoria bate com a realidade dos dados?" (fatores comuns / covariâncias) | Testar se a **planta da casa** bate com a casa construída | Confirmar teoria e checar **ajuste global** do modelo |
| **PLS-SEM** | "Quanto eu consigo explicar ($R^2$) e prever os construtos-alvo?" (compósitos) | Focar em **acertar a previsão** de vendas, mesmo com modelo complexo | Explicar variância, prever fora da amostra, modelos complexos ou formativos |
| **PLSc** | PLS ajustado para imitar fatores comuns | Um PLS com "óculos de correção" para blocos reflexivos | Evitar viés do PLS padrão quando o modelo é de fatores comuns |
| **NCA** | **"Sem o mínimo de $X$, $Y$ não acontece"** (necessária, mas não suficiente) | **Gasolina no carro:** sem ela não anda, mas tanque cheio sozinho não garante vencer a corrida | Achar **gargalos** (condições indispensáveis) e nível mínimo de $X$ |
| **SEM-RNA (MLP)** | 2 estágios: SEM testa a teoria (linear); RNA captura curvas (não linear) | SEM diz **por que** importa; RNA (caixa-preta) mostra **quanto** prevê de verdade | Descobrir relações não lineares e checar o ranking real de importância |
| **Moderação (PROCESS)** | **"Quando / para quem"** $X \to Y$ fica mais forte, mais fraca ou inverte | **Volume do som:** o moderador aumenta, diminui ou inverte o efeito | Testar interação ($X \times M$) e condições de contorno |
| **fsQCA** | **"Quais combinações (receitas)"** levam a $Y$ (ou à ausência $\sim Y$)? | **Receitas de bolo:** existem vários jeitos diferentes de chegar no mesmo resultado | Achar múltiplos caminhos (equifinalidade) sem exigir simetria ou linearidade |
| **Cópula Gaussiana** | Gera dados falsos (Likert 1–7) mantendo as correlações que você escolheu | **Simulador de voo** para testar métodos antes de coletar dados reais | Criar bases sintéticas realistas para ensino e validação metodológica |

### Tabela Consolidada de Cutoffs (Decore Estes Números!)

| O que você está testando | Métrica | Ponto de Corte (Cutoff) | Dica de Memória |
| :--- | :--- | :--- | :--- |
| **Análise Fatorial (AFE)** | KMO | $\ge 0,60$ (ideal $\ge 0,80$) | Amostra serve para fatorial? |
| **Análise Fatorial (AFE)** | Bartlett | $p < 0,05$ | Existe correlação entre os itens? |
| **Viés do Método (Harman)** | 1º fator | $< 50\%$ | Clássico, mas fraco sozinho |
| **Viés do Método (Kock, 2015)** | VIF Colinearidade Total | $\le 3,3$ | Sem viés do método comum (CMB) |
| **PLS Reflexivo** | Carga externa ($\lambda$) | $\ge 0,708$ | $0,708^2 \approx 0,50$ (explica metade do item) |
| **PLS Reflexivo** | Confiabilidade ($\alpha, \rho_A, \rho_C$) | $\ge 0,70$ (e $< 0,95$) | Itens consistentes entre si ($>0,95$ = redundante) |
| **PLS Convergente** | AVE | $\ge 0,50$ | Construto explica $\ge 50\%$ dos seus itens |
| **PLS Discriminante** | HTMT | $< 0,85$ (rígido) ou $< 0,90$ (similares) | Checar se IC bootstrap **não** inclui 1 |
| **PLS Discriminante** | Fornell & Larcker (1981) | $\sqrt{\text{AVE}} > r$ com outros construtos | Clássico, mas menos sensível que HTMT |
| **PLS Formativo** | VIF | $< 3$ ideal \| $3\text{--}5$ investigar \| $\ge 5$ ruim | Mede colinearidade (redundância) entre itens |
| **PLS Estrutural** | Bootstrap IC 95% ($\beta$) | **Não cruza o zero** | Se não passa pelo zero, é significativo |
| **PLS Estrutural** | Tamanho do efeito ($f^2$) | $0,02$ peq. \| $0,15$ méd. \| $0,35$ grd. | Quanto o $R^2$ cai se eu tirar aquele preditor |
| **CB-SEM Ajuste Global** | CFI / TLI | $\ge 0,90$ (bom $\ge 0,95$) | Quanto mais perto de 1, melhor |
| **CB-SEM Ajuste Global** | RMSEA / SRMR | $\le 0,08$ (RMSEA bom $\le 0,06$) | Erro/resíduo: quanto menor, melhor |
| **NCA (Jan Dul)** | Tamanho do efeito ($d$) | $0\text{--}0,1$ peq. \| $0,1\text{--}0,3$ méd. \| $0,3\text{--}0,5$ grd. \| $\ge 0,5$ m. grd. | Precisa de $d \ge 0,10$ **e** permutação $p < 0,05$ |
| **RNA (SEM-ANN)** | RMSE (treino e teste) | **Quanto menor, melhor** | Erro médio em validação cruzada (ex.: 10-fold) |
| **fsQCA Calibração** | 3 Âncoras Fuzzy | $0,95$ (dentro) \| $0,50$ (meio) \| $0,05$ (fora) | $0,50$ = ponto de cruzamento / máxima dúvida |
| **fsQCA Necessidade** | Consistência | $\ge 0,90$ | Bem exigente: quase sempre presente |
| **fsQCA Suficiência** | Consistência (Truth Table) | $\ge 0,80$ (+ PRI adequado) | Consistência $\approx$ significância; Cobertura $\approx R^2$ |

---

## Aula 1 — Variáveis, Correlação, História e Base de SEM

### 1.1 Variáveis e Unidade de Análise
- **Unidade de análise:** "quem é cada linha da sua planilha" (um consumidor, uma loja, uma empresa). Misturar níveis (ex.: concluir sobre o indivíduo usando dado da cidade) gera erro.
- **Categóricas (qualitativas):**
  - **Nominal:** rótulo **sem ordem** (setor, cidade, sim/não).
  - **Ordinal:** tem **ordem**, mas a distância entre um ponto e outro não é garantidamente igual (escolaridade, **escala Likert**).
- **Quantitativas (números):**
  - **Discreta:** dá para contar nos dedos (nº de filhos, nº de compras).
  - **Contínua:** cabe número quebrado em um intervalo (receita, tempo, idade exata).

### 1.2 Covariância, Correlação e Regressão Simples
- **Covariância:** diz se $X$ e $Y$ andam juntos, mas **muda conforme a unidade** (reais vs. centavos muda o número).
- **Correlação de Pearson ($r$):**
  $$r = \frac{\text{cov}(X, Y)}{s_X \cdot s_Y}$$
  - **Sem unidade**, vai de $-1$ a $+1$. Mede relação em **linha reta** usando os **valores observados**. Outliers (extremos) e curvas bagunçam o Pearson.
- **Correlação de Spearman ($\rho$):**
  - Troca os valores por **rankings (postos)** e mede se a relação sobe ou desce de forma **monotônica** (mesmo fazendo curva suave). Boa para dados ordinais e outliers, mas **perde a distância exata** entre pontos e exige cuidado com **empates**.
- **2 Clássicos que caem muito:**
  - **Correlação zero não quer dizer "sem relação":** em uma parábola ($Y = X^2$), $r = 0$, mas a relação é perfeita!
  - **Quarteto de Anscombe (1973):** 4 gráficos completamente diferentes (reta, curva, outlier, ponto isolado) com quase o mesmo **$r \approx 0,816$**. Moral: **nunca confie só no número; olhe o gráfico**.
- **Associação $\neq$ Causalidade:** duas coisas andarem juntas não significa que uma causa a outra. Ex.: venda de sorvete e ocorrências na praia sobem juntas por causa do **calor** (causa comum); café e desempenho podem refletir **sono/carga de trabalho**.
- **Regressão Linear Simples:** $Y = b_0 + b_1 X + \varepsilon$ ($b_0$ = onde começa; $b_1$ = quanto $Y$ sobe em média quando $X$ sobe 1; $\varepsilon$ = erro/resto).

### 1.3 Quem Fez o Quê na História da SEM (Resumo Rápido)

| Ano | Nome(s) | O que lembrar na prova |
| :--- | :--- | :--- |
| **1886** | Francis Galton | Regressão à média |
| **1896** | Karl Pearson | Correlação e regressão |
| **1904** | Charles Spearman | Ideia de **fator comum** |
| **1921** | Sewall Wright | Análise de caminhos (*Path Analysis*) |
| **1969** | Karl Jöreskog | CFA por Máxima Verossimilhança (ML) |
| **Anos 70** | Jöreskog & Sörbom | **LISREL** — nascimento da **CB-SEM** |
| **Anos 70–80 (1982)** | Herman Wold | *Soft modeling* — origem do **PLS** |
| **1989** | Kenneth Bollen | Livro clássico consolidando SEM |
| **1989** | Jan-Bernd Lohmöller | Algoritmos do PLS |
| **1998** | Wynne Chin | Popularizou PLS-SEM em Administração e SI |
| **2015** | Henseler et al. / Dijkstra & Henseler | **HTMT** (discriminante) e **PLSc** (PLS consistente) |
| **2022 / 2023** | Hair et al. (2022) / Kline (2023) | Grandes manuais atuais (PLS-SEM / CB-SEM) |

### 1.4 Construtos, Reflexivo vs. Formativo e Estrutura SEM
- **Variável observada:** a pergunta do questionário. **Construto (latente):** o conceito por trás (ex.: "satisfação"). **Regra:** **validade de conteúdo** (fazer sentido na teoria) vem **antes** de olhar números.

| Na prática | Reflexivo (Espelho) | Formativo / Compósito (Tijolos) |
| :--- | :--- | :--- |
| **Seta** | Construto $\to$ Itens | Itens $\to$ Construto |
| **Analogia** | **Espelho:** os itens refletem o construto (como febre e tosse refletem gripe) | **Tijolos:** os itens somados constroem o construto (como renda + escolaridade + profissão formam status) |
| **Correlação entre itens** | **Esperada** (têm que andar juntos) | **Não obrigatória** (podem ser bem diferentes) |
| **Se eu apagar 1 item** | Pode perder precisão, mas o conceito continua lá | **Muda o significado** do construto |
| **Como avaliar** | Cargas, confiabilidade ($\alpha, \rho_A, \rho_C$), AVE, HTMT | Conteúdo, análise de redundância, colinearidade (**VIF**), pesos/cargas |

- **Modelo MIMIC:** construto "misto" — tem causas formativas entrando **e** indicadores reflexivos saindo (*Multiple Indicators, Multiple Causes*).
- **2 partes da SEM:** **Modelo de Mensuração** (construto $\leftrightarrow$ itens) + **Modelo Estrutural** (construto $\to$ construto).
- **Exógeno vs. Endógeno:**
  - **Exógeno:** nenhuma seta estrutural aponta para ele no desenho (atenção: isso **não garante** causalidade real, é só posição no diagrama).
  - **Endógeno:** recebe pelo menos 1 seta estrutural.
- **Mediação vs. Moderação:** Mediação = caminho do meio (efeito indireto $a \times b$; direto $c'$). Moderação = muda a inclinação da relação $X \to Y$.

### 1.5 CB-SEM vs. PLS-SEM vs. PLSc
- **CB-SEM:** trabalha com **fatores comuns**, compara covariâncias observadas vs. implícitas, foca em **ajuste global** e **testar teoria**. Usa ML por padrão, mas tem estimadores robustos/ordinais (ex.: **WLSMV**).
- **PLS-SEM padrão:** cria **compósitos ponderados** (escores), foca em **explicar variância ($R^2$)** e **prever alvos**.
- **PLSc (PLS consistente):** pega o PLS e ajusta blocos reflexivos para se aproximar de **fatores comuns**.

### 1.6 Como Avaliar (PLS-SEM e CB-SEM) + Softwares
- **PLS-SEM:**
  - *Reflexivo:* cargas $\approx 0,708+$; confiabilidade ($\alpha, \rho_A, \rho_C \ge 0,70$); $\text{AVE} \ge 0,50$; **HTMT** $< 0,85$ ou $< 0,90$ (olhar IC).
  - *Formativo:* conteúdo / redundância; **VIF** (perto ou acima de 3 a 5 = investigar); pesos e cargas.
  - *Estrutural:* $\beta$, **IC 95% por bootstrap** (reamostragem com reposição; se **não cruza o zero**, é significativo), $R^2$, $f^2$.
  - *Previsão fora da amostra:* **PLSpredict** (compara RMSE/MAE contra benchmarks) e **CVPAT**.
- **CB-SEM (ajuste global):** $\chi^2$ e $gl$, **CFI** e **TLI** (ajuste relativo), **RMSEA** (+ IC), **SRMR** (resíduos padronizados), além de checar parâmetros e resíduos locais. **Atenção:** bom ajuste **não prova causalidade**.
- **Softwares e `lavaan` (R):** **SmartPLS 4** (faz PLS-SEM e CB-SEM), **R + `lavaan`**, AMOS, Mplus, LISREL, WarpPLS, ADANCO, JASP, SPSS, G*Power, WebPower.
  - No `lavaan`: `=~` = mensuração ("medido por"); `~` = regressão ("explicado por"); `ordered` = dados ordinais; `estimator="WLSMV"` = estimador para ordinais/não normais.

> [!WARNING]
> **Pegadinha Clássica de Prova (As 3 Simplificações Falsas da Aula 1)**
> 1. *"CB-SEM exige dados normais"* $\to$ **FALSO!** Basta escolher um estimador robusto/ordinal (ex.: `WLSMV`).
> 2. *"PLS resolve amostra pequena"* $\to$ **FALSO!** Ainda precisa de poder estatístico. A **regra das 10x** sozinha não basta; use **G*Power**, **Kock & Hadaya (2018)** ou simulação.
> 3. *"Todo tema novo pede PLS"* $\to$ **FALSO!** Ser tema recente não define se o construto é fator/compósito nem qual é o objetivo estatístico.

> [!TIP]
> **Resumo em 30 segundos (Aula 1):** Pearson = reta; Spearman = ranking/monotônica; Anscombe = 4 gráficos com $r \approx 0,816$; Associação $\neq$ Causalidade. Reflexivo (espelho: cargas/AVE/HTMT) vs. Formativo (tijolos: conteúdo/VIF/pesos) + MIMIC. CB-SEM (fatores, ajuste global, `lavaan` `=~`, `~`, `WLSMV`) vs. PLS-SEM (compósitos, $R^2$, bootstrap, PLSpredict/CVPAT) vs. PLSc. Rejeite os 3 mitos!

---

## Aula 2 — PLS-SEM na Prática, Análise Fatorial, CMB e Discriminante

### 2.1 Estudo da Aula e Ferramentas
- **Artigo replicado:** **Contreras Pinochet et al. (2024, REGE, $n=469$)** — tecnologias inteligentes no varejo de supermercados e qualidade de vida na COVID-19.
- **Para que serve cada ferramenta:**
  - **G*Power:** calcula tamanho de amostra e poder estatístico.
  - **WebPower:** testa **normalidade multivariada de Mardia** (**assimetria** e **curtose**).
  - **JASP:** módulos *Reliability*, *SEM* e *Factor*.
  - **R/RStudio** e **SPSS:** análises e preparo dos dados.

### 2.2 Escala Likert e Análise Fatorial (AFE)
- **Escala Likert (1932):** escala ordinal clássica de concordância.
- **Checklist da AFE (Shrestha, 2021):**
  - **KMO:** checa se a amostra é adequada para análise fatorial.
  - **Esfericidade de Bartlett:** checa se os itens realmente têm correlação entre si ($p < 0,05$).
  - **Comunalidades:** quanto da variância de cada item é explicada pelos fatores.
  - **Cargas fatoriais:** força da ligação item–fator.

### 2.3 Common Method Bias (CMB — Viés do Método Comum)
Em português claro: quando você faz todas as perguntas no mesmo questionário, para a mesma pessoa, na mesma hora, as respostas podem parecer correlacionadas só por causa do **jeito de coletar** (e não porque os conceitos realmente se influenciam).

| Como testar / lidar | Autor | Regra / Cutoff | O que lembrar |
| :--- | :--- | :--- | :--- |
| **Fator Único de Harman** | **Kock (2021)** | 1º fator $< 50\%$ da variância | Famoso, mas **limitado** (pode deixar passar CMB real) |
| **Full Collinearity Assessment** | **Kock (2015)** | **VIF de colinearidade total $\le 3,3$** | Critério forte no PLS-SEM: VIF $\le 3,3$ = livre de CMB |
| **Dilema prático em organizações** | **Jordan & Troth (2019)** | **Controles procedimentais + estatísticos** | Não dependa só de teste depois: previna antes (anonimato, separar blocos, clareza) |

### 2.4 Validade Discriminante (Garantir que Construtos São Diferentes)
- **Fornell & Larcker (1981):** $\sqrt{\text{AVE}}$ de cada construto precisa ser **maior** que sua correlação com qualquer outro construto.
- **HTMT (Franke & Sarstedt, 2019):** critério moderno e mais sensível. Pode ser usado de dois jeitos:
  1. **Heurística:** comparar o número direto com $< 0,85$ ou $< 0,90$.
  2. **Teste estatístico (IC bootstrap):** checar se o intervalo de confiança fica significativamente abaixo de $1$ (ou do cutoff).

> [!WARNING]
> **Pegadinha Clássica de Prova (Aula 2)**
> - Trocar **G*Power** (amostra/poder) por **WebPower** (normalidade multivariada de Mardia: assimetria e curtose).
> - Dizer que Harman $< 50\%$ resolve tudo sozinho $\to$ **FALSO** (Kock, 2021 mostra suas limitações). Use **Full Collinearity VIF $\le 3,3$** (Kock, 2015) + prevenção procedimental (Jordan & Troth, 2019).
> - Achar que Fornell-Larcker é melhor que HTMT $\to$ **FALSO**; HTMT (com IC) é o padrão mais rigoroso.

> [!TIP]
> **Resumo em 30 segundos (Aula 2):** Contreras Pinochet et al. (2024, REGE, $n=469$). G*Power (amostra) vs. WebPower (Mardia: assimetria/curtose) vs. JASP. AFE (Shrestha, 2021): KMO, Bartlett, comunalidades, cargas. CMB: Harman ($<50\%$, limitado) vs. Kock (2015, VIF $\le 3,3$) + controles procedimentais (Jordan & Troth, 2019). Discriminante: Fornell-Larcker ($\sqrt{\text{AVE}} > r$) vs. HTMT heurística/IC (Franke & Sarstedt, 2019).

---

## Aula 3 — Simulação Psicométrica com Cópula Gaussiana

### 3.1 Como Funciona a Cópula Gaussiana (Passo a Passo Intuitivo)
Imagine que você quer fabricar uma base de respostas Likert (1 a 7) que tenha as correlações exatas de uma teoria. A receita em 4 passos é:
1. **Montar a matriz de correlação latente hipotética:** ela precisa ser **positiva semidefinida** (checar **autovalores**; se der negativo, **regularizar**).
2. **Gerar $N$ vetores da Normal Multivariada:** cria números contínuos já correlacionados entre si.
3. **Aplicar a CDF Normal:** espreme esses números para **uniformes no intervalo $[0, 1]$** (como probabilidades), sem perder a correlação.
4. **Aplicar os pontos de corte das probabilidades marginais acumuladas:** fatia o intervalo $[0, 1]$ nas categorias ordinais **Likert (1 a 7)**.

### 3.2 Cuidados, Validação e Ética
- **3 cuidados obrigatórios:**
  1. **Itens invertidos:** tratar explicitamente (inverter na matriz ou recodificar depois).
  2. **Nunca gerar respostas independentes:** se sortear cada item separado, você destrói a estrutura multivariada (os itens não formam construtos).
  3. **Semente aleatória (`seed=42`):** garante que qualquer pessoa reproduza os mesmos dados; **e** faça **análise de sensibilidade** testando outras sementes.
- **Como validar a base simulada:** descritivas/frequências, **correlação de Spearman** (porque Likert é ordinal), **Alfa de Cronbach**, **Ômega de McDonald** e **AFE**.
- **Ética / Transparência Científica (cai em prova!):**
  - Sempre **declarar claramente** que são dados simulados (sem respondentes reais).
  - **Pressupostos $\neq$ estimativa empírica** (você só está vendo o resultado do que parametrizou).
  - **Proibido** manipular dados simulados para inflar artificialmente alfa, cargas ou significância.

> [!WARNING]
> **Pegadinha Clássica de Prova (Aula 3)**
> - *"Posso simular cada pergunta Likert separadamente de forma independente"* $\to$ **FALSO!** Perde toda a estrutura multivariada.
> - Inverter a ordem das etapas: primeiro vem a **CDF Normal** (vira uniforme $[0, 1]$), depois os **pontos de corte marginais** (vira Likert 1–7).
> - Esquecer que `seed=42` dá reprodutibilidade, mas ainda pede **análise de sensibilidade** com outras sementes.

> [!TIP]
> **Resumo em 30 segundos (Aula 3):** Matriz positiva semidefinida (autovalores) $\to$ Normal Multivariada $\to$ CDF Normal (uniformes $[0,1]$) $\to$ Cortes marginais $\to$ Likert 1–7. Tratar itens invertidos, fixar `seed` + sensibilidade. Validar com descritivas, Spearman, $\alpha$, $\omega$ e AFE. Declarar que é simulado e nunca inflar resultados.

---

## Aula 4 — PLS-SEM Avançado & NCA (Necessary Condition Analysis)

### 4.1 Efeitos no PLS-SEM
- **Direto ($c'$):** $X \to Y$.
- **Indireto ($a \times b$):** $X \to M \to Y$.
- **Total:** Direto + Indireto.
- **Moderador:** muda a força ou direção de $X \to Y$.

### 4.2 NCA — Necessary Condition Analysis (Jan Dul)
- **A sacada da NCA:**
  - **SEM / Regressão (lógica aditiva / compensatória):** um fator bom compensa outro ruim ("na média, mais $X$ aumenta $Y$").
  - **NCA (lógica multiplicativa / gargalo — "necessária, mas não suficiente"):** se faltar o nível mínimo de $X$, **$Y$ não acontece**, não importa quão bons sejam os outros fatores (não é compensatório!).
- **Como ler uma NCA:**
  - **Gráfico de dispersão ($X \times Y$):** procure uma **zona vazia (*empty space*) no canto superior esquerdo** (ou seja, não existe caso com $Y$ alto e $X$ baixo).
  - **Linhas de teto (*ceiling lines*):** desenham a fronteira da zona vazia:
    - **CE-FDH:** linha em **degrau (*step function*)** — ideal para dados discretos/livres.
    - **CR-FDH:** **linha reta** de regressão sobre os pontos do teto — ideal para dados contínuos.
  - **Tamanho do efeito ($d$):** tamanho da zona vazia dividido pelo espaço total:
    - $0\text{--}0,1$: pequeno | $0,1\text{--}0,3$: médio | $0,3\text{--}0,5$: grande | $\ge 0,5$: muito grande.
  - **Teste de permutação ($p$-valor):** confirma se a zona vazia é real ou puro acaso ($p < 0,05$).
  - **Tabela de Gargalo (*Bottleneck Table*):** receita prática que mostra o **nível mínimo de $X$ necessário** para alcançar cada nível desejado de $Y$.

### 4.3 Combinando PLS-SEM + NCA (Richter et al., 2020)

| PLS-SEM ($\beta$ médio) | NCA (Condição Necessária) | O que significa na prática |
| :--- | :--- | :--- |
| **Significativo** | **Significativa** | **Fator estrela:** é gargalo mínimo **e** continua aumentando $Y$ em média |
| **Significativo** | **Não significativa** | Ajuda na média, mas **não é obrigatório** (outros fatores compensam) |
| **Não significativo** | **Significativa** | **Fator higiênico / gargalo puro:** precisa bater o mínimo para $Y$ acontecer; depois disso, mais $X$ não traz ganho médio |
| **Não significativo** | **Não significativa** | Não é necessário e não ajuda na média |

> [!WARNING]
> **Pegadinha Clássica de Prova (Aula 4)**
> - *"Se $X$ não deu significativo no PLS-SEM, não pode ser significativo na NCA"* $\to$ **FALSO!** Pode ser um gargalo puro (fator higiênico — Richter et al., 2020).
> - Trocar **CE-FDH** (degrau / *step*) por **CR-FDH** (reta / regressão).
> - Errar o canto da zona vazia: é sempre no **canto superior esquerdo** (alto $Y$, baixo $X$).

> [!TIP]
> **Resumo em 30 segundos (Aula 4):** NCA (Jan Dul) = "necessária, mas não suficiente" (gargalo). Zona vazia no canto superior esquerdo; CE-FDH (degrau) vs. CR-FDH (reta); $d$ ($0,1 / 0,3 / 0,5$); permutação; Bottleneck Table. PLS-SEM + NCA (Richter et al., 2020): 4 cenários (destaque para gargalo puro = não sig. no SEM + sig. na NCA).

---

## Aula 5 — CB-SEM & Redes Neurais Artificiais (RNAs / SEM-ANN)

### 5.1 Por que Usar SEM + RNA em Dois Estágios?
- **Estágio 1 (CB-SEM ou PLS-SEM):** testa teoria e explica o **"porquê"**, mas só enxerga relações **lineares e compensatórias**.
- **Estágio 2 (RNA — MLP / *Multilayer Perceptron*):** pega os **preditores significativos do SEM** como neurônios de entrada e aprende relações **não lineares e não compensatórias**, mostrando o **"como"** e o **"quanto"** (poder preditivo real).
- **Exemplo da aula:** artigo de **Cyberloafing e comportamento desviante**, rodando a MLP no **SPSS** e consolidando no **Excel**.

### 5.2 Arquitetura MLP, Validação Cruzada e Sensibilidade
- **Estrutura da MLP:**
  - **Camada de entrada** (preditores significativos do SEM) $\to$ **Camada(s) oculta(s)** (com **pesos sinápticos**) $\to$ **Camada de saída** (variável dependente).
  - **Funções de ativação** clássicas: **sigmoide** e **tangente hiperbólica** (são elas que permitem capturar curvas/não linearidade).
- **Validação cruzada (ex.: 10-fold cross-validation):** divide os dados em **treino** e **teste** várias vezes para evitar **overfitting** (quando a rede "decora" os dados de treino e vai mal em dados novos).
- **Métrica de desempenho:** **RMSE (*Root Mean Square Error*)** médio em treino e teste — **quanto menor, melhor** (e treino próximo do teste = sem overfitting).
- **Análise de sensibilidade:** calcula a **importância relativa normalizada (%)** de cada preditor na RNA (o maior vira $100\%$) e **compara esse ranking com os coeficientes $\beta$ do SEM**.

> [!WARNING]
> **Pegadinha Clássica de Prova (Aula 5)**
> - *"A RNA substitui o SEM para testar hipóteses causais"* $\to$ **FALSO!** RNA é caixa-preta (não dá $p$-valor de hipótese); ela **complementa** o SEM no 2º estágio.
> - *"RMSE mais alto indica rede neural melhor"* $\to$ **FALSO!** RMSE é erro: **quanto menor, melhor**.

> [!TIP]
> **Resumo em 30 segundos (Aula 5):** SEM-RNA em 2 estágios: SEM ("porquê", linear) alimenta MLP ("como/quanto", não linear). MLP: entrada, oculta(s), saída, pesos sinápticos, sigmoide / tangente hiperbólica. 10-fold CV evita overfitting; métrica = RMSE (menor = melhor). Análise de sensibilidade = importância normalizada (%) vs. ranking de $\beta$. Exemplo: Cyberloafing (SPSS + Excel).

---

## Aula 6 — Moderação (PROCESS) & fsQCA

### 6.1 Moderação e Macro PROCESS (Hayes)
- **Para nunca mais confundir:**
  - **Mediação** = **"como / por quê"** $X$ afeta $Y$ (mecanismo no meio do caminho).
  - **Moderação** = **"quando / para quem / sob quais condições"** $X \to Y$ fica mais forte, mais fraca ou inverte.
- **Como funciona:** coloca o **termo de interação ($X \times M$)** na regressão e olha o gráfico de **inclinações simples (*simple slopes*)**.
- **Ferramenta:** **Macro PROCESS de Hayes** (roda em **SPSS, SAS e R**).

### 6.2 fsQCA — Fuzzy-Set Qualitative Comparative Analysis (Charles Ragin)
- **A ideia:** em vez de procurar "a variável mais forte na média", a fsQCA usa **teoria dos conjuntos (álgebra booleana/fuzzy)** para achar **combinações (receitas)** que levam ao resultado. Rompe com **linearidade** e **simetria**.
- **3 Princípios que SEMPRE caem:**
  1. **Causalidade Conjuntural:** o resultado nasce da **combinação** de condições juntas, não de uma variável isolada.
  2. **Equifinalidade:** **vários caminhos diferentes** levam ao mesmo resultado.
  3. **Assimetria Causal:** o que causa a **presença** de $Y$ **não é o simples inverso** do que causa a **ausência** ($\sim Y$).

### 6.3 Passo a Passo e Métricas da fsQCA
1. **Calibração:** transforma os dados em notas de **$0$ a $1$** usando **3 âncoras**:
   - **$0,95$:** inclusão plena (totalmente dentro).
   - **$0,50$:** ponto de cruzamento (**máxima ambiguidade** — "em cima do muro").
   - **$0,05$:** exclusão plena (totalmente fora).
2. **Análise de Necessidade:** alguma condição precisa estar lá quase sempre? Cutoff: **Consistência $\ge 0,90$**.
3. **Tabela Verdade (*Truth Table*):** lista as combinações possíveis e filtra por **frequência mínima** + **consistência $\ge 0,80$** + índice **PRI**.
4. **Minimização Booleana:** gera **3 soluções**:
   - **Complexa:** sem simplificações extras.
   - **Parcimoniosa:** máxima simplificação — mostra as **condições *core* (centrais)**.
   - **Intermediária:** equilíbrio teórico (a mais usada) — combina **condições *core*** (que também estão na parcimoniosa) e **periféricas** (só na intermediária).
- **2 Métricas principais:**
  - **Consistência:** quão bem aquela receita leva ao resultado — **análogo à significância**.
  - **Cobertura:** quanto do resultado aquela receita explica — **análogo ao $R^2$**. Tipos: **raw** (bruta), **unique** (exclusiva daquela receita) e **solution** (total do conjunto).
- **Softwares:** **fsQCA 4.1** e pacote **`QCA`** no **R**.

> [!WARNING]
> **Pegadinha Clássica de Prova (Aula 6)**
> - Trocar **Mediação** ("como/por quê") por **Moderação** ("quando/para quem").
> - Achar que na fsQCA basta inverter a fórmula de $Y$ para explicar $\sim Y$ $\to$ **FALSO!** Viola a **Assimetria Causal**.
> - Inverter **Consistência** ($\approx$ significância) com **Cobertura** ($\approx R^2$), ou misturar os cutoffs (**Necessidade $\ge 0,90$** vs. **Truth Table $\ge 0,80$**).

> [!TIP]
> **Resumo em 30 segundos (Aula 6):** Moderação = "quando/para quem" ($X \times M$, simple slopes, PROCESS de Hayes). fsQCA (Charles Ragin) = teoria dos conjuntos. 3 princípios: Conjunturalidade, Equifinalidade, Assimetria Causal. Fluxo: Calibração ($0,95 / 0,50 / 0,05$) $\to$ Necessidade ($\ge 0,90$) $\to$ Truth Table (frequência + consistência $\ge 0,80$ + PRI) $\to$ Minimização (Complexa, Parcimoniosa = *core*, Intermediária = *core* + periférica). Consistência $\approx$ significância; Cobertura (raw/unique/solution) $\approx R^2$. Softwares: fsQCA 4.1 e `QCA` (R).

---

## Checklist Final de Véspera — Top 20 Conceitos que Mais Caem

1. [ ] **Pearson vs. Spearman:** reta/valores observados vs. monotônica/rankings; covariância depende da unidade, correlação não.
2. [ ] **Quarteto de Anscombe (1973) & $Y=X^2$:** 4 gráficos bem diferentes com $r \approx 0,816$; $r = 0$ pode esconder curva.
3. [ ] **Reflexivo vs. Formativo:** espelho (seta sai do construto, itens correlacionados, AVE/HTMT) vs. tijolos (seta entra, VIF/conteúdo/pesos, tirar item muda o conceito) + **MIMIC**.
4. [ ] **CB-SEM vs. PLS-SEM vs. PLSc:** fatores/covariâncias/ajuste global vs. compósitos/$R^2$/predição vs. PLS consistente (Dijkstra & Henseler, 2015).
5. [ ] **Os 3 Mitos da Aula 1:** CB-SEM não exige normalidade (`WLSMV`); PLS não resolve amostra pequena (regra 10x não basta); tema novo não obriga usar PLS.
6. [ ] **Sintaxe `lavaan` (R):** `=~` (mensuração), `~` (regressão), `ordered`, `estimator="WLSMV"`.
7. [ ] **Cutoffs PLS-SEM Reflexivo:** carga $\ge 0,708$; $\alpha, \rho_A, \rho_C \ge 0,70$; $\text{AVE} \ge 0,50$; HTMT $< 0,85 / 0,90$ (checar IC).
8. [ ] **Predição PLS-SEM:** **PLSpredict** (RMSE/MAE vs. benchmarks) e **CVPAT**; bootstrap IC 95% não cruza zero.
9. [ ] **Ajuste Global CB-SEM:** $\chi^2/gl$, CFI, TLI, RMSEA (+ IC), SRMR + resíduos locais; **bom ajuste $\neq$ causalidade**.
10. [ ] **Ferramentas da Aula 2:** **G*Power** (amostra/poder), **WebPower** (Mardia: assimetria e curtose), **JASP**, **SmartPLS 4**.
11. [ ] **Common Method Bias (CMB):** Harman ($<50\%$, limitado — Kock, 2021) vs. **Full Collinearity VIF $\le 3,3$** (Kock, 2015) + prevenção procedimental (Jordan & Troth, 2019).
12. [ ] **Validade Discriminante:** Fornell & Larcker (1981: $\sqrt{\text{AVE}} > r$) vs. **HTMT** (Henseler et al., 2015; Franke & Sarstedt, 2019: heurística vs. IC).
13. [ ] **Cópula Gaussiana (ordem exata):** Matriz positiva semidefinida (autovalores) $\to$ Normal Multivariada $\to$ CDF Normal (uniformes $[0,1]$) $\to$ Cortes marginais $\to$ Likert 1–7.
14. [ ] **Ética em Simulação:** declarar dados simulados; `seed=42` + análise de sensibilidade; pressuposto $\neq$ dado empírico; proibido inflar $\alpha$/cargas.
15. [ ] **NCA (Jan Dul):** "necessária, mas não suficiente" (gargalo); zona vazia no **canto superior esquerdo**; **CE-FDH** (degrau) vs. **CR-FDH** (reta); $d$ ($0,1 / 0,3 / 0,5$); permutação; *Bottleneck Table*.
16. [ ] **PLS-SEM + NCA (Richter et al., 2020):** 4 cenários — lembre do gargalo puro (não sig. no SEM + sig. na NCA).
17. [ ] **SEM-RNA (2 estágios):** SEM (linear, "porquê") alimenta MLP (não linear, "como/quanto"); **10-fold CV**; **RMSE** (menor = melhor); análise de sensibilidade (% normalizada).
18. [ ] **Mediação vs. Moderação:** Mediação = "como/por quê" ($a \times b$); Moderação = "quando/para quem" ($X \times M$, *simple slopes*, **PROCESS de Hayes**).
19. [ ] **3 Princípios da fsQCA (Charles Ragin):** Causalidade Conjuntural, Equifinalidade e Assimetria Causal.
20. [ ] **Etapas e Métricas fsQCA:** Calibração ($0,95 / 0,50 / 0,05$), Necessidade ($\ge 0,90$), Truth Table (consistência $\ge 0,80$ + PRI), Soluções (Complexa, Parcimoniosa = *core*, Intermediária = *core* + periférica), Consistência ($\approx$ significância) vs. Cobertura ($\approx R^2$).
