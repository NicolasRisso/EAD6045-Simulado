window.EAD6045_QUESTIONS = [
  // ================= AULA 1: FUNDAMENTOS & SEM (20 questões: 1..20) =================
  {
    id: 1,
    aula: "Aula 1: Fundamentos & SEM",
    tema: "Unidade de análise e variáveis",
    enunciado: "Em uma pesquisa sobre adoção de IA em empresas, cada linha da planilha representa um departamento, com colunas para 'setor' (RH, Finanças, Marketing) e 'nível de adoção' (baixo, médio, alto). A unidade de análise e os tipos dessas duas variáveis são, respectivamente:",
    opcoes: [
      "Departamento; nominal e ordinal.",
      "Empresa; ordinal e discreta.",
      "Departamento; ordinal e contínua.",
      "Funcionário; nominal e contínua.",
      "Setor; discreta e nominal."
    ],
    correta: 0,
    explicacao: "A unidade de análise é a entidade de cada linha (departamento). 'Setor' tem categorias sem ordem (nominal) e 'nível de adoção' tem categorias ordenadas sem distância garantidamente igual (ordinal).",
    dica: "Unidade de análise = quem é cada linha; nominal não tem ordem, ordinal tem ordem."
  },
  {
    id: 2,
    aula: "Aula 1: Fundamentos & SEM",
    tema: "Covariância vs. Correlação",
    enunciado: "Um pesquisador mede o tempo de estudo em horas e calcula a covariância e a correlação de Pearson com a nota da prova. Se ele converter o tempo de estudo de horas para minutos, o que acontece?",
    opcoes: [
      "Ambas aumentam 60 vezes.",
      "A covariância aumenta 60 vezes, mas a correlação de Pearson permanece idêntica.",
      "A correlação aumenta 60 vezes, mas a covariância não muda.",
      "Ambas permanecem idênticas porque medem a mesma relação.",
      "A correlação muda de sinal por causa da mudança de escala."
    ],
    correta: 1,
    explicacao: "A covariância depende das unidades de medida (ao multiplicar X por 60, a covariância multiplica por 60). Já a correlação de Pearson divide pelo produto dos desvios-padrão, removendo as unidades.",
    dica: "Covariância depende da unidade; correlação é padronizada (sem unidade)."
  },
  {
    id: 3,
    aula: "Aula 1: Fundamentos & SEM",
    tema: "Pearson vs. Spearman",
    enunciado: "Quando uma relação entre duas variáveis é sempre crescente, mas forma uma curva (não linear) e contém alguns valores extremos (outliers), por que a correlação de Spearman costuma ser mais adequada que a de Pearson?",
    opcoes: [
      "Porque Spearman elimina automaticamente a necessidade de teoria.",
      "Porque Spearman testa causalidade direta entre variáveis ordinais.",
      "Porque Spearman trabalha com os postos (rankings), capturando associações monotônicas com menos sensibilidade a extremos.",
      "Porque Spearman preserva exatamente a distância métrica entre cada observação.",
      "Porque Pearson não pode ser calculada quando existem empates."
    ],
    correta: 2,
    explicacao: "Pearson mede associação estritamente linear sobre os valores brutos (sofrendo com curvas e outliers). Spearman converte em postos (rankings) e capta relações monotônicas — embora perca a informação de distância e exija cuidado com empates.",
    dica: "Pearson = linha reta nos valores; Spearman = monotônica nos rankings."
  },
  {
    id: 4,
    aula: "Aula 1: Fundamentos & SEM",
    tema: "Quarteto de Anscombe e não linearidade",
    enunciado: "Qual é a principal lição metodológica do Quarteto de Anscombe (1973) e do exemplo da parábola (Y = X² com r = 0)?",
    opcoes: [
      "Que toda correlação acima de 0,80 garante relação linear saudável.",
      "Que correlação zero prova independência total entre duas variáveis.",
      "Que devemos substituir gráficos de dispersão por índices numéricos mais complexos.",
      "Que resumos numéricos idênticos podem esconder padrões muito diferentes (curvas, outliers), exigindo inspeção visual dos dados.",
      "Que o coeficiente de Pearson só deve ser usado em amostras acima de 500 casos."
    ],
    correta: 3,
    explicacao: "No Quarteto de Anscombe, 4 gráficos totalmente distintos apresentam quase o mesmo r ≈ 0,816; e na parábola Y = X², r = 0 esconde uma relação perfeita não linear. Sempre visualize os dados!",
    dica: "Nunca confie só no r: olhe o gráfico antes de concluir."
  },
  {
    id: 5,
    aula: "Aula 1: Fundamentos & SEM",
    tema: "Associação vs. Causalidade",
    enunciado: "Em uma base observacional, consumo de café e produtividade apresentam r = 0,72 (p < 0,001). Por que NÃO podemos concluir automaticamente que beber mais café causa maior produtividade?",
    opcoes: [
      "Porque r = 0,72 ainda é baixo demais para indicar qualquer padrão.",
      "Porque correlação de Pearson só funciona para variáveis categóricas.",
      "Porque seria obrigatório rodar o modelo no SmartPLS para provar causalidade.",
      "Porque modelos de regressão nunca podem ter erro residual diferente de zero.",
      "Porque pode haver variáveis confundidoras (como carga de trabalho ou sono) ou causalidade reversa; inferência causal depende do desenho de pesquisa."
    ],
    correta: 4,
    explicacao: "Associação estatística (mesmo forte) não prova causalidade: causas comuns (confundimento) ou direção inversa podem gerar a mesma correlação. O que sustenta interpretação causal é o desenho de pesquisa e hipóteses de identificação.",
    dica: "Software e r alto não provam causalidade — quem prova é o desenho de pesquisa."
  },
  {
    id: 6,
    aula: "Aula 1: Fundamentos & SEM",
    tema: "Validade de conteúdo e operacionalização",
    enunciado: "Um aluno monta 4 perguntas para medir 'Confiança em IA', mas duas delas na verdade perguntam se o usuário 'gosta do layout' e se 'recomenda o app'. Antes mesmo de rodar o software, qual problema já está evidente?",
    opcoes: [
      "Falta de validade de conteúdo, pois os itens misturam conceitos diferentes em vez de delimitar bem o domínio do construto.",
      "Violação de normalidade multivariada de Mardia.",
      "Erro de convergência do algoritmo de máxima verossimilhança.",
      "Falta de poder estatístico por causa da regra das 10 vezes.",
      "Excesso de multicolinearidade estrutural entre variáveis exógenas."
    ],
    correta: 0,
    explicacao: "A validade de conteúdo vem ANTES dos coeficientes estatísticos: se os itens misturam confiança, estética e recomendação, o instrumento já nasceu conceitualmente confuso.",
    dica: "Validade de conteúdo vem antes de qualquer número no software."
  },
  {
    id: 7,
    aula: "Aula 1: Fundamentos & SEM",
    tema: "Mensuração reflexiva vs. formativa",
    enunciado: "Um índice de 'Recursos Digitais' de uma empresa é composto por três dimensões: infraestrutura de TI, capacitação da equipe e governança de dados. Essas dimensões podem variar de forma independente, e retirar uma delas mudaria o próprio conceito do índice. Como esse construto deve ser especificado?",
    opcoes: [
      "Reflexivo, pois a remoção de um item nunca altera o domínio do construto.",
      "Formativo (ou compósito), pois os indicadores formam/definem o construto e não precisam covariar entre si.",
      "Exógeno puro, pois não possui relação com indicadores observados.",
      "Mediador total, pois conecta infraestrutura à governança.",
      "Fator comum restrito, avaliado exclusivamente por Alfa de Cronbach."
    ],
    correta: 1,
    explicacao: "Em construtos formativos/compósitos ('tijolos'), os indicadores constroem o conceito, não precisam ter alta correlação entre si e remover um deles altera o significado do construto.",
    dica: "Formativo = tijolos (tirar 1 muda o conceito); Reflexivo = espelho (itens andam juntos)."
  },
  {
    id: 8,
    aula: "Aula 1: Fundamentos & SEM",
    tema: "Avaliação de construtos reflexivos vs. formativos",
    enunciado: "Por que NÃO faz sentido exigir alto Alfa de Cronbach e alta correlação entre os indicadores de um construto formativo?",
    opcoes: [
      "Porque o Alfa de Cronbach só pode ser calculado em softwares pagos.",
      "Porque construtos formativos nunca podem ter mais de dois indicadores.",
      "Porque, em um construto formativo, os indicadores representam facetas distintas que formam o índice e podem variar de forma independente; o foco é cobertura de conteúdo, colinearidade (VIF) e contribuição dos pesos.",
      "Porque construtos formativos não passam por nenhuma etapa de avaliação.",
      "Porque indicadores formativos são sempre variáveis binárias (0 e 1)."
    ],
    correta: 2,
    explicacao: "No modelo reflexivo espera-se alta covariação entre itens (avaliando confiabilidade e validade). No formativo, covariação alta demais é até problema (colinearidade/VIF); avaliam-se conteúdo, redundância, VIF e pesos.",
    dica: "Formativo não busca consistência interna — busca conteúdo, baixo VIF e relevância dos pesos."
  },
  {
    id: 9,
    aula: "Aula 1: Fundamentos & SEM",
    tema: "Modelo MIMIC",
    enunciado: "No diagrama de uma pesquisa, 'Treinamento' e 'Experiência' apontam setas PARA o construto 'Competência Percebida', enquanto do construto saem três setas para os itens reflexivos Item 1, Item 2 e Item 3. Essa estrutura é um exemplo clássico de:",
    opcoes: [
      "Análise de caminhos simples sem variáveis latentes.",
      "Modelo puramente formativo sem indicadores reflexivos.",
      "Moderação multigrupo com variável binária.",
      "Modelo MIMIC (múltiplas causas e múltiplos indicadores), no qual antecedentes e indicadores reflexivos cumprem papéis distintos.",
      "Teste de fator único de Harman."
    ],
    correta: 3,
    explicacao: "MIMIC (Multiple Indicators, Multiple Causes) combina variáveis antecedentes que influenciam o construto com múltiplos indicadores reflexivos que o medem.",
    dica: "MIMIC = múltiplas causas entrando + múltiplos indicadores saindo."
  },
  {
    id: 10,
    aula: "Aula 1: Fundamentos & SEM",
    tema: "Modelo de mensuração vs. estrutural",
    enunciado: "Ao analisar um modelo SEM (seja CB-SEM ou PLS-SEM), qual é a sequência lógica correta de avaliação e por quê?",
    opcoes: [
      "Avaliar primeiro as hipóteses estruturais (setas) e, se derem significativas, dispensar a avaliação dos itens.",
      "Avaliar apenas o R² da variável final, pois ele resume todo o modelo.",
      "Avaliar primeiro a predição fora da amostra e depois decidir quais itens pertencem a cada construto.",
      "Rodar bootstrap antes de definir o modelo de mensuração.",
      "Avaliar primeiro o modelo de mensuração (se os construtos estão bem medidos) e só depois o modelo estrutural (relações entre construtos) e a predição."
    ],
    correta: 4,
    explicacao: "Não faz sentido interpretar setas entre construtos se as medidas (questionário) não são confiáveis nem válidas. Mensuração sempre vem antes da estrutura.",
    dica: "Ordem de ouro no SEM: Mensuração → Estrutural → Predição."
  },
  {
    id: 11,
    aula: "Aula 1: Fundamentos & SEM",
    tema: "Exógeno vs. Endógeno",
    enunciado: "No modelo 'Facilidade → Utilidade → Intenção' (com 'Confiança → Intenção'), qual afirmação está correta sobre os papéis dos construtos?",
    opcoes: [
      "Facilidade e Confiança são exógenos no modelo; Utilidade e Intenção são endógenos (recebem ao menos uma seta estrutural).",
      "Apenas Intenção é endógena, porque Utilidade também envia uma seta para Intenção.",
      "Ser exógeno no diagrama garante que Facilidade não sofre influência de nenhuma causa externa no mundo real.",
      "Confiança é endógena porque é medida por três indicadores reflexivos.",
      "Todos os construtos são simultaneamente exógenos e endógenos."
    ],
    correta: 0,
    explicacao: "Exógeno no modelo = não recebe seta estrutural de outra variável representada (Facilidade e Confiança). Endógeno = recebe ≥ 1 seta (Utilidade e Intenção). E lembre: exógeno no desenho não garante exogeneidade causal real!",
    dica: "Recebe seta estrutural = endógeno (mesmo que também envie seta depois)."
  },
  {
    id: 12,
    aula: "Aula 1: Fundamentos & SEM",
    tema: "Mediação vs. Moderação",
    enunciado: "Em um estudo sobre adoção de IA, a hipótese diz que a 'Facilidade de Uso' aumenta a 'Intenção de Uso' PORQUE torna o sistema mais 'Útil' para o usuário. Que papel 'Utilidade' desempenha nessa relação?",
    opcoes: [
      "Variável moderadora, pois altera a inclinação entre Facilidade e Intenção.",
      "Variável mediadora, pois representa o mecanismo intermediário (caminho indireto a × b) pelo qual Facilidade afeta Intenção.",
      "Variável de controle demográfico sem efeito indireto.",
      "Indicador formativo de Facilidade de Uso.",
      "Causa comum espúria entre Facilidade e Intenção."
    ],
    correta: 1,
    explicacao: "Mediação responde 'como/por quê' (mecanismo no meio do caminho: Facilidade → Utilidade → Intenção, com efeito indireto a × b). Moderação responde 'quando/para quem'.",
    dica: "Mediação = mecanismo no meio ('porque'); Moderação = contexto ('quando')."
  },
  {
    id: 13,
    aula: "Aula 1: Fundamentos & SEM",
    tema: "CB-SEM vs. PLS-SEM (diferença central)",
    enunciado: "Qual alternativa resume corretamente a diferença central entre CB-SEM e PLS-SEM padrão?",
    opcoes: [
      "CB-SEM só funciona para regressão simples; PLS-SEM só funciona para análise fatorial.",
      "CB-SEM não permite variáveis latentes; PLS-SEM usa apenas fatores comuns.",
      "CB-SEM trabalha tipicamente com fatores comuns comparando covariâncias implícitas e observadas (foco em testar teoria e ajuste global); PLS-SEM usa compósitos ponderados (foco em variância explicada e predição).",
      "CB-SEM dispensa teoria prévia; PLS-SEM só pode ser usado com teorias antigas.",
      "Ambos produzem sempre exatamente os mesmos coeficientes padronizados."
    ],
    correta: 2,
    explicacao: "CB-SEM busca reproduzir a matriz de covariâncias usando fatores comuns (confirmação teórica e ajuste global). PLS-SEM cria escores/compósitos ponderados para maximizar explicação (R²) e poder preditivo.",
    dica: "CB-SEM = fatores comuns + covariâncias + ajuste global; PLS-SEM = compósitos + escores + predição."
  },
  {
    id: 14,
    aula: "Aula 1: Fundamentos & SEM",
    tema: "Os 3 mitos sobre CB-SEM e PLS-SEM",
    enunciado: "Um colega diz: 'Meus dados Likert não são normais e minha amostra tem só 45 pessoas, então sou obrigado a usar PLS-SEM porque CB-SEM exige normalidade e o PLS resolve amostra pequena.' De acordo com a Aula 1, essa justificativa está:",
    opcoes: [
      "Totalmente correta, pois essas são as duas regras oficiais de escolha de método.",
      "Parcialmente correta apenas porque CB-SEM realmente não possui estimadores para dados não normais.",
      "Correta apenas se o tema da pesquisa for recente, como Inteligência Artificial.",
      "Incorreta nos dois pontos: CB-SEM possui estimadores robustos/ordinais (como WLSMV) para lidar com não normalidade, e PLS-SEM não faz milagre com amostra sem poder estatístico.",
      "Incorreta apenas porque a regra das 10 vezes garante poder suficiente com 45 casos."
    ],
    correta: 3,
    explicacao: "Esses são exatamente dois dos três mitos desmontados na Aula 1: CB-SEM pode usar estimadores robustos/ordinais, e nenhuma técnica (nem PLS) dispensa planejamento de poder amostral (regra das 10x é insuficiente sozinha).",
    dica: "Fuja dos 3 mitos: CB-SEM trata não normalidade; PLS não salva amostra sem poder; tema novo não escolhe método."
  },
  {
    id: 15,
    aula: "Aula 1: Fundamentos & SEM",
    tema: "PLSc (PLS consistente)",
    enunciado: "Para que serve o PLS consistente (PLSc), proposto por Dijkstra & Henseler (2015)?",
    opcoes: [
      "Para eliminar a necessidade de bootstrap na estimação dos caminhos.",
      "Para transformar variáveis nominais em variáveis contínuas.",
      "Para substituir o teste de normalidade multivariada de Mardia.",
      "Para permitir estimar modelos sem nenhum indicador observado.",
      "Para ajustar as estimativas de blocos reflexivos no PLS de modo a aproximar os resultados de modelos de fator comum."
    ],
    correta: 4,
    explicacao: "O PLS padrão estima compósitos, o que pode gerar viés se o modelo verdadeiro for de fatores comuns reflexivos. O PLSc corrige essas estimativas para aproximar modelos de fator comum.",
    dica: "PLSc = PLS com 'correção' para aproximar fator comum em blocos reflexivos."
  },
  {
    id: 16,
    aula: "Aula 1: Fundamentos & SEM",
    tema: "História dos métodos",
    enunciado: "Assinale a associação CORRETA entre autor histórico e sua contribuição central para a evolução da SEM:",
    opcoes: [
      "Sewall Wright (1921) — análise de caminhos (Path Analysis); Jöreskog & Sörbom — LISREL / CB-SEM; Herman Wold — soft modeling / origem do PLS.",
      "Herman Wold — LISREL e máxima verossimilhança; Karl Jöreskog — soft modeling.",
      "Francis Galton — HTMT; Charles Spearman — PLS consistente.",
      "Wynne Chin (1998) — criação da regressão à média; Kenneth Bollen — Quarteto de Anscombe.",
      "Karl Pearson — Necessary Condition Analysis; Sewall Wright — fsQCA."
    ],
    correta: 0,
    explicacao: "Linha do tempo essencial: Galton (regressão à média) → Pearson (correlação) → Spearman (fator comum) → Wright (path analysis) → Jöreskog & Sörbom (LISREL / CB-SEM) → Wold (soft modeling / PLS) → Chin (difusão PLS).",
    dica: "Wright = caminhos; Jöreskog/Sörbom = CB-SEM/LISREL; Wold = PLS (soft modeling)."
  },
  {
    id: 17,
    aula: "Aula 1: Fundamentos & SEM",
    tema: "Leitura de resultado Bootstrap (IC 95%)",
    enunciado: "Em um modelo PLS-SEM, dois caminhos estruturais apresentaram os seguintes resultados via bootstrap: (1) Confiança → Intenção: β = 0,32, IC 95% [0,12; 0,49]; (2) Facilidade → Intenção: β = 0,08, IC 95% [-0,06; 0,21]. O que podemos concluir?",
    opcoes: [
      "Ambos os caminhos são estatisticamente significativos porque os dois β são positivos.",
      "Apenas Confiança → Intenção é estatisticamente significativa (o IC 95% não inclui o zero); Facilidade → Intenção cruza o zero e não é significativa.",
      "Apenas Facilidade → Intenção é significativa porque seu intervalo inclui valores negativos.",
      "Nenhum dos dois é significativo porque β precisa ser maior que 0,50.",
      "O bootstrap não serve para avaliar incerteza de coeficientes de caminho."
    ],
    correta: 1,
    explicacao: "No intervalo de confiança bootstrap, se o intervalo NÃO cruza o zero (ex.: [0,12; 0,49]), há evidência de efeito diferente de zero. Se cruza o zero (ex.: [-0,06; 0,21]), o efeito não é estatisticamente significativo.",
    dica: "IC 95% não cruza o zero = significativo; cruzou o zero = não significativo."
  },
  {
    id: 18,
    aula: "Aula 1: Fundamentos & SEM",
    tema: "Explicação (R²) vs. Predição fora da amostra",
    enunciado: "Um pesquisador obteve um R² alto no PLS-SEM e concluiu que seu modelo tem excelente capacidade de prever novos clientes fora da amostra. Qual é a limitação desse raciocínio?",
    opcoes: [
      "R² só mede a confiabilidade dos itens do questionário.",
      "R² não existe em modelos PLS-SEM.",
      "R² mede apenas o ajuste explicativo dentro da amostra usada na estimação; para avaliar predição fora da amostra são necessários procedimentos como PLSpredict (RMSE/MAE) e CVPAT.",
      "Predição fora da amostra só pode ser avaliada pelo Qui-quadrado do CB-SEM.",
      "Um R² alto garante automaticamente erro zero em novos casos."
    ],
    correta: 2,
    explicacao: "Explicar os dados usados no ajuste (R², in-sample) é diferente de prever casos novos (out-of-sample). Por isso existem técnicas de validação preditiva como PLSpredict e CVPAT.",
    dica: "R² = dentro da amostra (explicação); PLSpredict/CVPAT = fora da amostra (predição)."
  },
  {
    id: 19,
    aula: "Aula 1: Fundamentos & SEM",
    tema: "Ajuste global no CB-SEM",
    enunciado: "No CB-SEM, um modelo apresentou excelentes índices de ajuste global (CFI e TLI altos, RMSEA e SRMR baixos). O que isso autoriza o pesquisador a afirmar?",
    opcoes: [
      "Que a causalidade entre todas as variáveis foi definitivamente provada.",
      "Que não existe nenhum outro modelo alternativo com ajuste igualmente bom.",
      "Que os dados seguem obrigatoriamente distribuição normal perfeita.",
      "Que a estrutura teórica especificada é compatível com as covariâncias observadas nos dados, mas bom ajuste não demonstra causalidade nem dispensa checar parâmetros e resíduos locais.",
      "Que o modelo tem maior poder preditivo fora da amostra do que qualquer rede neural."
    ],
    correta: 3,
    explicacao: "Como reforçado na Aula 1, bom ajuste global mostra consistência entre modelo e covariâncias observadas, mas NÃO prova causalidade e não substitui a inspeção de parâmetros e resíduos locais.",
    dica: "Bom ajuste global no CB-SEM = modelo compatível com os dados (nunca prova causalidade)."
  },
  {
    id: 20,
    aula: "Aula 1: Fundamentos & SEM",
    tema: "Sintaxe básica do lavaan (R)",
    enunciado: "No pacote `lavaan` do R, o código abaixo especifica um modelo SEM:\n`utilidade =~ u1 + u2 + u3`\n`intencao ~ utilidade + confianca`\n`sem(modelo, data = dados, ordered = names(dados), estimator = 'WLSMV')`\nO que significam, respectivamente, os operadores `=~`, `~` e o estimador `WLSMV`?",
    opcoes: [
      "Regressão estrutural; correlação; máxima verossimilhança para dados contínuos.",
      "Interação moderadora; covariância; método de bootstrap não paramétrico.",
      "Variável formativa; efeito indireto; algoritmo iterativo do PLS-SEM.",
      "Teste de normalidade; validação cruzada; mínimos quadrados ordinários.",
      "Definição de variável latente (mensuração reflexiva); relação de regressão (estrutural); estimador adequado para variáveis ordinais."
    ],
    correta: 4,
    explicacao: "No lavaan, `=~` significa 'é medido por' (modelo de mensuração), `~` significa 'é regredido em' (modelo estrutural), e `WLSMV` com `ordered = ...` é o estimador apropriado para indicadores ordinais (como Likert).",
    dica: "lavaan: `=~` = mensuração; `~` = regressão; `WLSMV` = dados ordinais."
  },

  // ================= AULA 2: PLS-SEM PRÁTICO & CMB (12 questões: 21..32) =================
  {
    id: 21,
    aula: "Aula 2: PLS-SEM Prático & CMB",
    tema: "Planejamento de amostra (G*Power)",
    enunciado: "Na preparação de um estudo empírico com PLS-SEM, para que serve o software G*Power?",
    opcoes: [
      "Calcular o tamanho mínimo da amostra com base em poder estatístico, nível de significância e tamanho de efeito esperado.",
      "Estimar diretamente os coeficientes de caminho e o HTMT do modelo.",
      "Gerar dados sintéticos por Cópula Gaussiana.",
      "Rodar a minimização booleana da Tabela Verdade no fsQCA.",
      "Testar a normalidade multivariada de Mardia."
    ],
    correta: 0,
    explicacao: "O G*Power realiza análise de poder estatístico para definir o tamanho amostral adequado antes (ou na avaliação) da coleta, superando a simplificação da 'regra das 10 vezes'.",
    dica: "G*Power = tamanho da amostra / poder estatístico."
  },
  {
    id: 22,
    aula: "Aula 2: PLS-SEM Prático & CMB",
    tema: "Normalidade multivariada (WebPower / Mardia)",
    enunciado: "Na Aula 2, o WebPower é utilizado para calcular os coeficientes de Mardia. O que exatamente esse diagnóstico verifica?",
    opcoes: [
      "Se há viés do método comum entre respondentes de setores diferentes.",
      "Se o conjunto de variáveis segue normalidade multivariada, avaliando assimetria e curtose conjuntas.",
      "Se os construtos têm validade discriminante pelo critério HTMT.",
      "Se o modelo estrutural apresenta mediação total ou parcial.",
      "Se a rede neural sofreu overfitting na validação cruzada."
    ],
    correta: 1,
    explicacao: "O teste de Mardia (no WebPower) avalia assimetria e curtose multivariadas para diagnosticar se os dados se afastam da normalidade multivariada — informação útil para escolher/justificar o método e o estimador.",
    dica: "WebPower + Mardia = diagnóstico de normalidade multivariada."
  },
  {
    id: 23,
    aula: "Aula 2: PLS-SEM Prático & CMB",
    tema: "Escalas Likert e Análise Fatorial",
    enunciado: "Antes de avançar para a interpretação dos fatores em uma Análise Fatorial (Shrestha, 2021), o pesquisador verifica o índice KMO e o teste de esfericidade de Bartlett. Qual é a lógica intuitiva dessas duas checagens?",
    opcoes: [
      "Verificar se o questionário foi respondido por executivos de alto escalão.",
      "Testar se as hipóteses estruturais do modelo são causais.",
      "Avaliar se a amostra é adequada e se existe correlação suficiente entre os itens para justificar agrupá-los em fatores.",
      "Medir o erro de predição fora da amostra em partições k-fold.",
      "Decidir se o construto é reflexivo ou formativo."
    ],
    correta: 2,
    explicacao: "Se os itens não tiverem correlação entre si (Bartlett não significativo) ou a adequação amostral for ruim (KMO baixo), não faz sentido tentar extrair fatores comuns daqueles dados.",
    dica: "KMO + Bartlett = 'os dados têm correlação suficiente para formar fatores?'"
  },
  {
    id: 24,
    aula: "Aula 2: PLS-SEM Prático & CMB",
    tema: "O que é Common Method Bias (CMB)",
    enunciado: "Em pesquisas organizacionais com questionários (surveys), o que caracteriza o Viés do Método Comum (Common Method Bias — CMB)?",
    opcoes: [
      "Erro de digitação ao importar o arquivo CSV para o RStudio.",
      "Diferença natural de opinião entre respondentes de empresas distintas.",
      "Uso de menos de três indicadores em um construto formativo.",
      "Parte da variância compartilhada entre variáveis decorrer do próprio método de coleta (ex.: mesma fonte, mesmo momento, mesma escala), e não dos construtos reais.",
      "Falta de aleatorização na divisão treino/teste de uma rede neural."
    ],
    correta: 3,
    explicacao: "O CMB ocorre quando a forma de medir (ex.: mesma pessoa respondendo tudo de uma vez na mesma escala) infla ou distorce artificialmente as correlações entre os construtos.",
    dica: "CMB = correlação artificial causada pelo método de coleta, não pela realidade."
  },
  {
    id: 25,
    aula: "Aula 2: PLS-SEM Prático & CMB",
    tema: "Prevenção de CMB (Jordan & Troth, 2019)",
    enunciado: "Segundo Jordan & Troth (2019), ao lidar com o dilema do Common Method Bias em pesquisas aplicadas nas organizações, qual postura é mais recomendada?",
    opcoes: [
      "Ignorar o problema, pois softwares modernos eliminam o CMB automaticamente.",
      "Confiar exclusivamente em um único teste estatístico pós-coleta e nunca mudar o questionário.",
      "Eliminar todos os questionários autoaplicados e usar apenas dados financeiros.",
      "Usar sempre escalas de 100 pontos para zerar qualquer viés de resposta.",
      "Combinar cuidados procedimentais no desenho da pesquisa (ex.: clareza dos itens, garantia de anonimato, separação temporal/de fontes quando viável) com diagnósticos estatísticos."
    ],
    correta: 4,
    explicacao: "Jordan & Troth (2019) enfatizam que não basta rodar um teste estatístico no final; prevenir o CMB no desenho do instrumento e da coleta é fundamental, complementado por verificações estatísticas.",
    dica: "CMB se combate primeiro no desenho da pesquisa (procedimental) e depois nos testes estatísticos."
  },
  {
    id: 26,
    aula: "Aula 2: PLS-SEM Prático & CMB",
    tema: "Harman vs. Full Collinearity (Kock, 2015 / 2021)",
    enunciado: "Por que a abordagem de Colinearidade Total (Full Collinearity Assessment — Kock, 2015) costuma ser recomendada como complemento ou alternativa mais rigorosa ao Teste de Fator Único de Harman no PLS-SEM?",
    opcoes: [
      "Porque o teste de Harman é pouco sensível para detectar CMB moderado, enquanto a colinearidade total avalia simultaneamente colinearidade vertical e lateral entre todos os construtos via VIF.",
      "Porque o teste de Harman não pode ser feito em escalas Likert.",
      "Porque a colinearidade total garante que o R² do modelo sempre aumente.",
      "Porque o teste de Harman só funciona em modelos com mais de 20 construtos.",
      "Porque a colinearidade total substitui a análise de validade convergente (AVE)."
    ],
    correta: 0,
    explicacao: "O teste de Harman verifica se um único fator domina a variância total, mas costuma deixar passar vieses relevantes. Kock (2015) propõe checar os VIFs de colinearidade total (vertical e lateral) — valores baixos (tipicamente ≤ 3,3) indicam ausência de CMB severo.",
    dica: "Harman = tradicional mas menos sensível; Full Collinearity (Kock) = checa VIF total entre todos os construtos."
  },
  {
    id: 27,
    aula: "Aula 2: PLS-SEM Prático & CMB",
    tema: "Interpretação intuitiva de VIF alto",
    enunciado: "Ao rodar o diagnóstico de colinearidade total (Kock, 2015) em um modelo PLS-SEM, um pesquisador encontra VIF = 8,4 entre dois construtos. Intuitivamente, o que esse valor alto sinaliza?",
    opcoes: [
      "Excelente validade discriminante entre os construtos.",
      "Forte redundância / sobreposição (colinearidade excessiva), que pode sinalizar contaminação por viés do método comum ou construtos medindo praticamente a mesma coisa.",
      "Que o modelo possui altíssimo poder preditivo fora da amostra.",
      "Que a amostra é grande demais e precisa ser reduzida.",
      "Que o modelo deve ser convertido imediatamente em regressão simples."
    ],
    correta: 1,
    explicacao: "VIF mede inflação da variância por colinearidade: quanto menor, melhor. Um VIF de 8,4 é muito elevado e acende alerta de redundância grave ou CMB.",
    dica: "VIF = redundância/colinearidade → quanto MENOR, melhor."
  },
  {
    id: 28,
    aula: "Aula 2: PLS-SEM Prático & CMB",
    tema: "Validade Convergente (AVE)",
    enunciado: "O que significa, em linguagem simples, dizer que um construto reflexivo atingiu boa validade convergente (AVE satisfatória)?",
    opcoes: [
      "Que o construto não se correlaciona com nenhum outro construto do modelo.",
      "Que o construto tem efeito estatisticamente significativo sobre a variável dependente.",
      "Que os indicadores daquele construto convergem bem, ou seja, o construto explica a maior parte (pelo menos metade) da variância dos seus próprios itens.",
      "Que todos os respondentes marcaram exatamente a mesma nota no questionário.",
      "Que o modelo passou no teste de normalidade de Mardia."
    ],
    correta: 2,
    explicacao: "AVE (Average Variance Extracted) mede a fração média da variância dos itens explicada pelo construto. Se AVE ≥ 0,50, o construto explica mais sinal comum do que erro/especificidade dos itens.",
    dica: "Validade convergente (AVE ≥ 0,50) = os itens do mesmo construto 'puxam juntos' (mais sinal que ruído)."
  },
  {
    id: 29,
    aula: "Aula 2: PLS-SEM Prático & CMB",
    tema: "Por que carga ≈ 0,708?",
    enunciado: "Em modelos reflexivos, frequentemente cita-se a referência de carga externa próxima de 0,708. Qual é a razão lógica por trás desse número específico?",
    opcoes: [
      "É uma constante arbitrária escolhida pelo criador do SmartPLS.",
      "É o valor mínimo para o teste de esfericidade de Bartlett dar significativo.",
      "Corresponde ao ponto de corte de 5% da distribuição normal padrão.",
      "Porque 0,708² ≈ 0,50, ou seja, a partir dessa carga o construto passa a explicar pelo menos metade da variância daquele indicador.",
      "Porque abaixo de 0,708 o software não consegue inverter a matriz de covariâncias."
    ],
    correta: 3,
    explicacao: "A comunalidade (variância explicada do item pelo construto) é o quadrado da carga externa. Como 0,708² = 0,50, essa é a lógica intuitiva por trás do número!",
    dica: "0,708 não é mágica: 0,708² = 0,50 (o construto explica metade do item)."
  },
  {
    id: 30,
    aula: "Aula 2: PLS-SEM Prático & CMB",
    tema: "Validade Discriminante: Fornell-Larcker vs. HTMT",
    enunciado: "Dois construtos teóricos ('Confiança' e 'Satisfação') apresentaram validade discriminante aprovada no critério clássico de Fornell & Larcker (1981), mas falharam no critério HTMT (Franke & Sarstedt, 2019). Como interpretar esse cenário?",
    opcoes: [
      "Devemos ignorar o HTMT porque Fornell & Larcker é mais antigo e sempre mais rigoroso.",
      "Não há problema algum, pois validade discriminante é opcional em modelos reflexivos.",
      "Basta aumentar o número de reamostras do bootstrap para 100.000 que o problema desaparece.",
      "Isso indica que os dois construtos devem ser transformados em indicadores formativos imediatamente.",
      "Há forte alerta de falta de validade discriminante (os construtos podem estar sobrepostos empiricamente), pois o HTMT é mais sensível que Fornell-Larcker para detectar essa falha."
    ],
    correta: 4,
    explicacao: "A literatura recente (Henseler et al., 2015; Franke & Sarstedt, 2019) mostra que Fornell-Larcker muitas vezes falha em detectar falta de validade discriminante, enquanto o HTMT (junto com seu IC bootstrap) é muito mais confiável.",
    dica: "Fornell-Larcker pode 'deixar passar'; HTMT é o detector mais sensível de construtos misturados."
  },
  {
    id: 31,
    aula: "Aula 2: PLS-SEM Prático & CMB",
    tema: "Intuição do HTMT",
    enunciado: "Sem precisar de fórmula: qual é a ideia intuitiva que o índice HTMT (Heterotrait-Monotrait Ratio) compara?",
    opcoes: [
      "Compara as correlações ENTRE itens de construtos diferentes com as correlações DENTRO dos itens do mesmo construto (se 'entre' for quase tão alto quanto 'dentro', os construtos estão misturados).",
      "Compara o R² do modelo com o R² de uma regressão aleatória.",
      "Compara o erro RMSE de treino com o erro RMSE de teste.",
      "Compara a média das respostas masculinas com a média das respostas femininas.",
      "Compara a confiabilidade de Cronbach com o Ômega de McDonald."
    ],
    correta: 0,
    explicacao: "HTMT coloca no numerador as correlações entre itens de construtos diferentes (heterotrait) e no denominador as correlações dentro do mesmo construto (monotrait). Quanto menor o HTMT, mais distintos são os construtos.",
    dica: "HTMT = correlação ENTRE construtos ÷ correlação DENTRO do construto → quanto MENOR, melhor."
  },
  {
    id: 32,
    aula: "Aula 2: PLS-SEM Prático & CMB",
    tema: "Confiabilidade excessivamente alta",
    enunciado: "Em um questionário reflexivo, um construto obteve confiabilidade composta (ρC) = 0,98 com 5 perguntas. Por que a literatura de PLS-SEM (ex.: Hair et al.) recomenda atenção mesmo com um valor tão alto?",
    opcoes: [
      "Porque confiabilidade acima de 0,90 significa que os itens não têm correlação entre si.",
      "Porque valores próximos de 1 (acima de ~0,95) costumam indicar itens excessivamente redundantes (perguntas quase repetidas), prejudicando a amplitude de conteúdo do construto.",
      "Porque o algoritmo PLS-SEM não converge quando a confiabilidade passa de 0,95.",
      "Porque isso prova automaticamente a existência de mediação total.",
      "Porque confiabilidade só pode variar entre -1 e +1."
    ],
    correta: 1,
    explicacao: "Confiabilidade muito baixa indica ruído; mas confiabilidade perto de 1,00 indica que você provavelmente fez a mesma pergunta 5 vezes com sinônimos, perdendo riqueza conceitual.",
    dica: "Confiabilidade boa é alta (≥ 0,70), mas perto demais de 1,00 (> 0,95) = perguntas repetitivas."
  },

  // ================= AULA 3: CÓPULA GAUSSIANA (10 questões: 33..42) =================
  {
    id: 33,
    aula: "Aula 3: Cópula Gaussiana",
    tema: "Objetivo da Cópula Gaussiana",
    enunciado: "Ao criar uma base sintética de questionário Likert (1 a 7) para replicar didaticamente um modelo PLS-SEM, por que usamos Cópula Gaussiana em vez de sortear notas de 1 a 7 de forma independente para cada pergunta?",
    opcoes: [
      "Porque sortear independentemente exige muito mais memória do computador.",
      "Porque o RStudio não possui função para gerar números aleatórios independentes.",
      "Porque respostas independentes destruiriam a estrutura multivariada de correlações entre itens do mesmo construto e entre construtos teóricos.",
      "Porque a Cópula Gaussiana garante que todas as hipóteses do artigo original serão confirmadas.",
      "Porque a Cópula Gaussiana transforma dados simulados em evidência empírica real."
    ],
    correta: 2,
    explicacao: "Em dados psicométricos reais, itens de um mesmo construto e construtos relacionados são correlacionados. A Cópula Gaussiana permite simular dados ordinais (1–7) preservando essa estrutura de dependência multivariada.",
    dica: "Sem cópula (sorteio independente) = ruído puro sem correlação; Cópula = preserva estrutura teórica."
  },
  {
    id: 34,
    aula: "Aula 3: Cópula Gaussiana",
    tema: "Fluxo do algoritmo de Cópula Gaussiana",
    enunciado: "Qual sequência descreve corretamente a lógica de geração de dados Likert via Cópula Gaussiana?",
    opcoes: [
      "Sortear categorias de 1 a 7 → somar tudo → aplicar logaritmo → gerar a matriz de correlação.",
      "Rodar PLS-SEM nos dados vazios → copiar os betas → transformar em respostas de 1 a 7.",
      "Aplicar Alfa de Cronbach → gerar distribuição binomial → remover outliers.",
      "Definir matriz de correlação latente válida → gerar vetores normais multivariados → aplicar CDF normal (uniformes 0–1) → discretizar em categorias Likert pelos pontos de corte marginais.",
      "Pedir para uma IA inventar 500 linhas de texto no Excel e converter palavras em notas."
    ],
    correta: 3,
    explicacao: "A Cópula Gaussiana gera variáveis latentes normais correlacionadas, mapeia cada uma para [0,1] via CDF normal e converte essas probabilidades em categorias ordinais (1 a 7) usando os pontos de corte acumulados das distribuições marginais.",
    dica: "Fluxo: Matriz latente → Normal multivariada → CDF (0 a 1) → Cortes marginais (Likert 1–7)."
  },
  {
    id: 35,
    aula: "Aula 3: Cópula Gaussiana",
    tema: "Matriz positiva semidefinida",
    enunciado: "Por que o algoritmo verifica os autovalores (e regulariza, se necessário) da matriz de correlação latente proposta antes de gerar os vetores normais multivariados?",
    opcoes: [
      "Para garantir que o Alfa de Cronbach fique acima de 0,90.",
      "Para eliminar automaticamente itens invertidos do questionário.",
      "Para converter a escala de 7 pontos em uma escala de 5 pontos.",
      "Para aumentar o tamanho amostral N sem precisar gerar mais linhas.",
      "Porque uma matriz de correlação precisa ser positiva semidefinida (autovalores ≥ 0) para ser matematicamente coerente e permitir gerar a distribuição normal multivariada."
    ],
    correta: 4,
    explicacao: "Se você inventar correlações incompatíveis entre si (ex.: A e B muito positivos, B e C muito positivos, mas A e C muito negativos), a matriz não é positiva semidefinida (tem autovalor negativo) e não gera uma normal multivariada válida.",
    dica: "Matriz positiva semidefinida = correlações matematicamente compatíveis entre si."
  },
  {
    id: 36,
    aula: "Aula 3: Cópula Gaussiana",
    tema: "Correlação latente vs. correlação simulada",
    enunciado: "Após simular as respostas Likert (1 a 7) com Cópula Gaussiana, o estudante compara a matriz de correlação de Spearman observada nos dados simulados com a matriz de correlação latente definida nos parâmetros e nota pequenas diferenças. Isso indica erro no código?",
    opcoes: [
      "Não necessariamente: além da variação amostral, a discretização em 7 categorias ordinais e a diferença de escala entre correlação latente contínua e Spearman ordinal geram desvios naturais.",
      "Sim, os dois valores deveriam ser idênticos até a quarta casa decimal.",
      "Sim, porque a correlação de Spearman só funciona para variáveis contínuas.",
      "Sim, e o aluno deve alterar manualmente as células do Excel até os números baterem.",
      "Não, mas apenas se a semente aleatória usada tiver sido igual a zero."
    ],
    correta: 0,
    explicacao: "A correlação latente está na escala contínua normal, enquanto os dados simulados são discretizados em 7 categorias ordinais e sujeitos a flutuação amostral — logo, espera-se proximidade, não igualdade exata.",
    dica: "Latente (contínua) vs. Simulada (ordinal discretizada + amostra finita) = próximas, não idênticas."
  },
  {
    id: 37,
    aula: "Aula 3: Cópula Gaussiana",
    tema: "Itens invertidos na simulação",
    enunciado: "Um construto tem 4 assertivas positivas e 1 assertiva formulada em sentido inverso (ex.: 'Sinto dificuldade para usar o sistema'). Como a simulação deve tratar esse item invertido?",
    opcoes: [
      "Excluir o item do questionário sem avisar para facilitar a conta.",
      "Modelá-lo explicitamente com correlação negativa (ou inverter a codificação após gerar) e documentá-lo no dicionário da base.",
      "Tratá-lo exatamente igual aos itens positivos para aumentar o Alfa de Cronbach.",
      "Substituir todas as respostas desse item pelo valor neutro 4.",
      "Transformá-lo em variável nominal binária."
    ],
    correta: 1,
    explicacao: "Itens invertidos devem ser preservados (sem excluir assertivas sem autorização), tratados explicitamente na estrutura de dependência/codificação e sinalizados no dicionário de variáveis.",
    dica: "Item invertido não se apaga: se modela com sinal coerente e se documenta no dicionário."
  },
  {
    id: 38,
    aula: "Aula 3: Cópula Gaussiana",
    tema: "Semente aleatória e análise de sensibilidade",
    enunciado: "Qual é a função de fixar uma semente aleatória (ex.: `seed = 42`) e, em seguida, realizar uma análise de sensibilidade com outras sementes?",
    opcoes: [
      "A semente 42 é a única que gera dados com distribuição normal perfeita.",
      "A semente serve para esconder que os dados são simulados.",
      "A semente fixa garante reprodutibilidade exata da base; testar outras sementes verifica se os diagnósticos psicométricos são estáveis e não fruto de 'sorte' de uma única rodada.",
      "Testar várias sementes serve para escolher a que der o maior p-valor.",
      "A análise de sensibilidade substitui a necessidade de validar cargas fatoriais."
    ],
    correta: 2,
    explicacao: "Fixar a semente permite que qualquer pessoa reproduza exatamente os mesmos números. Rodar com outras sementes testa a estabilidade da simulação (sem escolher a 'melhor' semente por conveniência!).",
    dica: "Seed fixa = reprodutibilidade; outras seeds = checar estabilidade (sensibilidade)."
  },
  {
    id: 39,
    aula: "Aula 3: Cópula Gaussiana",
    tema: "Validação psicométrica da base simulada",
    enunciado: "Na etapa de validação da base Likert simulada, por que se utilizam correlação de Spearman, Alfa de Cronbach, Ômega de McDonald e Análise Fatorial Exploratória (AFE)?",
    opcoes: [
      "Para provar que os respondentes reais concordam com a teoria do artigo.",
      "Para corrigir automaticamente erros na matriz de correlação original.",
      "Para substituir o uso do método PLS-SEM na etapa seguinte.",
      "Para checar se a base simulada exibe propriedades psicométricas coerentes (dependência ordinal, consistência interna e estrutura fatorial) e relatar honestamente até mesmo eventuais falhas.",
      "Para aumentar o tamanho da amostra sem alterar a variância."
    ],
    correta: 3,
    explicacao: "Esses diagnósticos auditam se a simulação produziu a estrutura esperada de forma transparente — relatando os resultados reais observados, mesmo quando algum indicador ficar abaixo do ideal.",
    dica: "Validar a base simulada = auditar se a estrutura psicométrica saiu coerente, sem maquiar resultados."
  },
  {
    id: 40,
    aula: "Aula 3: Cópula Gaussiana",
    tema: "Transparência científica",
    enunciado: "Um estudante gerou 2.000 respostas sintéticas por Cópula Gaussiana e escreveu no relatório que 'a ampla amostra de 2.000 casos reforça a evidência empírica da teoria'. Qual erro grave ele cometeu?",
    opcoes: [
      "Deveria ter gerado 10.000 casos para ter validade empírica.",
      "Esqueceu de usar o software G*Power para validar os 2.000 casos.",
      "Deveria ter usado escala Likert de 5 pontos em vez de 7 pontos.",
      "Usou Python em vez de RStudio para gerar a base.",
      "Confundiu dados simulados com evidência empírica: as correlações vieram de pressupostos da simulação, não de respondentes reais, e aumentar N simulado não amplia evidência empírica."
    ],
    correta: 4,
    explicacao: "Regra central de transparência científica: dados simulados NÃO representam pesquisa de campo nem ampliam evidência empírica — eles apenas refletem os pressupostos programados na simulação.",
    dica: "Dados simulados = pressupostos programados (nunca evidência empírica, por maior que seja N)."
  },
  {
    id: 41,
    aula: "Aula 3: Cópula Gaussiana",
    tema: "Integridade na simulação (não manipular dados)",
    enunciado: "Ao validar a base simulada, o estudante percebe que um construto ficou com confiabilidade mais baixa do que esperava e uma hipótese não deu significativa. Qual é a conduta metodologicamente correta?",
    opcoes: [
      "Relatar os resultados efetivamente observados e discutir as limitações/parâmetros da simulação, sem alterar artificialmente os dados para inflar alfa ou forçar significância.",
      "Editar manualmente as respostas que puxaram o alfa para baixo no Excel.",
      "Pedir para uma IA inventar respostas mais consistentes sem rodar algoritmo estatístico.",
      "Excluir os respondentes simulados que discordaram da hipótese.",
      "Omitir esse construto da tabela de confiabilidade."
    ],
    correta: 0,
    explicacao: "Manipular dados para confirmar hipóteses ou inflar indicadores viola a integridade científica — mesmo em simulações didáticas, os resultados reais observados devem ser relatados com transparência.",
    dica: "Nunca maquie dados (nem simulados!) para forçar alfa alto ou hipótese significativa."
  },
  {
    id: 42,
    aula: "Aula 3: Cópula Gaussiana",
    tema: "Papel da IA na simulação",
    enunciado: "Na atividade da Aula 3, qual é o papel correto de uma IA ao gerar uma base sintética por Cópula Gaussiana?",
    opcoes: [
      "Inventar diretamente as respostas linha por linha como se fosse pessoas reais.",
      "Especificar os parâmetros e executar efetivamente o algoritmo estatístico em código reproduzível (Python/R), entregando código, dicionário e diagnósticos.",
      "Substituir a coleta de dados de qualquer dissertação de mestrado.",
      "Aprovar automaticamente a validade de conteúdo sem revisão humana.",
      "Remover o erro aleatório para que todas as correlações fiquem iguais a 1."
    ],
    correta: 1,
    explicacao: "Não se deve substituir a simulação computacional por respostas inventadas por IA; a IA deve programar e executar o algoritmo de Cópula Gaussiana de forma transparente e reproduzível.",
    dica: "IA roda o algoritmo estatístico reproduzível — nunca 'inventa' linhas da cabeça."
  },

  // ================= AULA 4: PLS-SEM AVANÇADO & NCA (13 questões: 43..55) =================
  {
    id: 43,
    aula: "Aula 4: PLS-SEM Avançado & NCA",
    tema: "Lógica do NCA vs. SEM/Regressão",
    enunciado: "Qual é a diferença fundamental entre a lógica causal da regressão/SEM e a lógica da Necessary Condition Analysis (NCA), criada por Jan Dul?",
    opcoes: [
      "SEM analisa variáveis qualitativas; NCA analisa apenas variáveis financeiras.",
      "SEM exige amostras grandes; NCA só funciona com menos de 30 casos.",
      "SEM segue lógica aditiva/compensatória ('em média, mais X aumenta Y'); NCA segue lógica de condição necessária ('sem um mínimo de X, Y não ocorre, e nada compensa a falta dele').",
      "SEM testa condições necessárias; NCA testa apenas efeitos moderadores.",
      "NCA substitui o SEM porque também calcula mediações múltiplas."
    ],
    correta: 2,
    explicacao: "No SEM (lógica aditiva), falta de X1 pode ser compensada por excesso de X2. No NCA ('necessária, mas não suficiente'), se X não atingir o nível mínimo (gargalo), Y não acontece — mas ter muito X sozinho não garante Y.",
    dica: "SEM = média compensatória ('mais X aumenta Y'); NCA = gargalo ('sem mínimo de X, Y trava')."
  },
  {
    id: 44,
    aula: "Aula 4: PLS-SEM Avançado & NCA",
    tema: "Analogia 'necessária, mas não suficiente'",
    enunciado: "Qual exemplo do dia a dia ilustra melhor o conceito de condição 'necessária, mas não suficiente' analisado no NCA?",
    opcoes: [
      "Quanto mais café você toma, maior é exatamente a sua nota na prova.",
      "Ter dois computadores diferentes que entregam o mesmo resultado final.",
      "Uma variável que muda a direção da relação entre duas outras.",
      "Ter gasolina no tanque para o carro andar: sem gasolina ele não sai do lugar, mas encher o tanque sozinho não garante vencer a corrida.",
      "Duas vendas que sobem juntas no verão por causa do calor."
    ],
    correta: 3,
    explicacao: "Gasolina é indispensável (sem ela, Y = 0), mas não suficiente (você ainda precisa de motorista, motor, pneu etc. para vencer). Essa é a essência exata do NCA.",
    dica: "Necessária = sem ela não vai; Não suficiente = só ela não garante."
  },
  {
    id: 45,
    aula: "Aula 4: PLS-SEM Avançado & NCA",
    tema: "Zona vazia (Empty Space) no gráfico NCA",
    enunciado: "Ao olhar o gráfico de dispersão (X no eixo horizontal, Y no eixo vertical) em uma análise NCA, qual padrão visual indica que X é uma condição necessária para Y?",
    opcoes: [
      "Todos os pontos concentrados no canto superior esquerdo.",
      "Uma nuvem totalmente circular no centro do gráfico.",
      "Uma zona vazia no canto inferior direito (X alto e Y baixo).",
      "Pontos formando uma parábola simétrica com correlação zero.",
      "Uma zona vazia (empty space) no canto superior esquerdo (ausência de casos com X baixo e Y alto)."
    ],
    correta: 4,
    explicacao: "Se não existe nenhum caso com X baixo e Y alto (canto superior esquerdo vazio), significa que níveis altos de Y exigem um nível mínimo de X!",
    dica: "NCA = olho no canto superior esquerdo: se estiver vazio, X é gargalo para Y."
  },
  {
    id: 46,
    aula: "Aula 4: PLS-SEM Avançado & NCA",
    tema: "Linhas de teto: CE-FDH vs. CR-FDH",
    enunciado: "No NCA, qual é a diferença prática entre as duas principais linhas de teto (ceiling lines): CE-FDH e CR-FDH?",
    opcoes: [
      "CE-FDH é uma função em degraus (step function) que não assume linearidade (ótima para dados discretos); CR-FDH traça uma linha reta de regressão sobre os pontos do teto (mais suave e menos sensível a um único caso extremo).",
      "CE-FDH é usada apenas para variáveis dependentes binárias; CR-FDH só funciona no SPSS.",
      "CE-FDH mede efeito médio; CR-FDH mede efeito indireto.",
      "CE-FDH sempre produz tamanho de efeito d menor que zero.",
      "Não há diferença conceitual; são apenas nomes diferentes para o mesmo cálculo."
    ],
    correta: 0,
    explicacao: "CE-FDH (Ceiling Envelopment - Free Disposal Hull) desenha degraus colados nos pontos mais altos; CR-FDH (Ceiling Regression - Free Disposal Hull) passa uma reta pelos pontos de teto, suavizando desvios.",
    dica: "CE-FDH = degrau (livre/discreto); CR-FDH = reta (suaviza extremos)."
  },
  {
    id: 47,
    aula: "Aula 4: PLS-SEM Avançado & NCA",
    tema: "Tamanho do efeito (d) e teste de permutação",
    enunciado: "Um pesquisador obteve um tamanho de efeito NCA d = 0,22, porém o teste de permutação retornou p = 0,38. O que ele deve concluir?",
    opcoes: [
      "Que X é uma condição necessária média e altamente confiável.",
      "Que não há evidência estatística suficiente para afirmar que a zona vazia não ocorreu por acaso (o efeito precisa ser relevante E significativo na permutação).",
      "Que X é suficiente, mas não necessária.",
      "Que o modelo PLS-SEM inteiro precisa ser descartado.",
      "Que o p-valor não é usado na análise NCA."
    ],
    correta: 1,
    explicacao: "No NCA, um efeito só é considerado condição necessária quando combina relevância prática (tamanho do efeito d) E significância estatística no teste de permutação (p < 0,05).",
    dica: "NCA precisa dos dois: efeito d relevante + permutação significativa (p < 0,05)."
  },
  {
    id: 48,
    aula: "Aula 4: PLS-SEM Avançado & NCA",
    tema: "Tabela de Gargalo (Bottleneck Table)",
    enunciado: "Para um gestor que quer saber 'qual é o nível mínimo de Confiança e de Infraestrutura necessário para alcançar 80% de Satisfação dos clientes?', qual saída do NCA responde diretamente a essa pergunta?",
    opcoes: [
      "A matriz HTMT de validade discriminante.",
      "O coeficiente de Mardia de curtose multivariada.",
      "A Tabela de Gargalo (Bottleneck Table), que mostra o patamar mínimo exigido de cada condição X para cada nível desejado de Y.",
      "O gráfico de inclinações simples (simple slopes).",
      "O índice RMSEA de ajuste global."
    ],
    correta: 2,
    explicacao: "A Bottleneck Table (tabela de gargalo) traduz a linha de teto em níveis mínimos práticos de cada preditor X necessários para atingir cada faixa de Y (ex.: 50%, 70%, 80%, 90%).",
    dica: "Bottleneck Table = 'quanto preciso no mínimo de X para chegar em tal nível de Y?'"
  },
  {
    id: 49,
    aula: "Aula 4: PLS-SEM Avançado & NCA",
    tema: "Uso combinado PLS-SEM + NCA (Cenário 1)",
    enunciado: "Seguindo as diretrizes de Richter et al. (2020) para combinar PLS-SEM e NCA: o que significa quando um preditor X é significativo no PLS-SEM E também condição necessária significativa no NCA?",
    opcoes: [
      "Há contradição matemática entre os dois métodos e o resultado é inválido.",
      "X só importa em amostras simuladas, não em dados reais.",
      "X é redundante e deve ser removido do modelo.",
      "É prioridade máxima de gestão: aumentar X melhora Y em média, e se X ficar abaixo de um nível mínimo, Y simplesmente não ocorre.",
      "Significa que X modera a si mesmo."
    ],
    correta: 3,
    explicacao: "Quando X aparece nos dois (efeito médio significativo + condição necessária), ele atua tanto como alavanca média quanto como gargalo crítico — máxima relevância prática.",
    dica: "Significativo no PLS + Necessário no NCA = prioridade máxima (alavanca + gargalo)."
  },
  {
    id: 50,
    aula: "Aula 4: PLS-SEM Avançado & NCA",
    tema: "Uso combinado PLS-SEM + NCA (Cenário 'fator higiênico')",
    enunciado: "Em um estudo combinado de PLS-SEM + NCA, o construto 'Segurança Básica do App' NÃO teve efeito significativo na média pelo PLS-SEM, mas apareceu como condição necessária significativa no NCA. Qual é a interpretação prática mais inteligente?",
    opcoes: [
      "Segurança não tem importância nenhuma para os usuários.",
      "O NCA está errado porque o PLS-SEM tem sempre prioridade.",
      "Segurança é uma variável mediadora perfeita.",
      "Os dados têm Common Method Bias.",
      "Segurança funciona como fator higiênico/gargalo: abaixo de um mínimo ela bloqueia o sucesso, mas acima desse patamar mínimo investir mais nela não gera ganho médio adicional."
    ],
    correta: 4,
    explicacao: "Esse é um dos achados mais valiosos de combinar PLS-SEM + NCA: fatores que não aumentam Y continuamente na média, mas que travam Y se estiverem abaixo do patamar mínimo (gargalo/higiênico).",
    dica: "Não significativo no PLS + Necessário no NCA = fator higiênico (não faz ganhar, mas faz perder se faltar)."
  },
  {
    id: 51,
    aula: "Aula 4: PLS-SEM Avançado & NCA",
    tema: "Uso combinado PLS-SEM + NCA (Cenário compensatório)",
    enunciado: "Se um preditor X é significativo no PLS-SEM, mas NÃO é condição necessária no NCA, como interpretar?",
    opcoes: [
      "Em média, aumentar X ajuda a aumentar Y, mas X não é um gargalo obrigatório — sua falta pode ser compensada por outros fatores.",
      "X bloqueia completamente Y se ficar abaixo da média.",
      "A relação entre X e Y é necessariamente negativa.",
      "O modelo estrutural não possui validade convergente.",
      "X deve ser excluído do modelo estrutural."
    ],
    correta: 0,
    explicacao: "No PLS-SEM, X contribui na média (efeito suficiente/aditivo), mas como não há zona vazia relevante no NCA, um caso ainda pode alcançar Y alto mesmo com X baixo (outros fatores compensam).",
    dica: "Significativo no PLS + Não necessário no NCA = ajuda na média, mas é compensável."
  },
  {
    id: 52,
    aula: "Aula 4: PLS-SEM Avançado & NCA",
    tema: "Efeitos diretos, indiretos e totais no PLS-SEM",
    enunciado: "No PLS-SEM, se X influencia Y tanto diretamente (c' = 0,25) quanto indiretamente passando por M (a = 0,50 e b = 0,40), qual é a relação conceitual entre efeito direto, indireto e total?",
    opcoes: [
      "O efeito total é apenas o efeito direto (0,25), ignorando M.",
      "O efeito indireto é a × b (0,20) e o efeito total é a soma do direto com o indireto (0,25 + 0,20 = 0,45).",
      "O efeito total é o produto c' × a × b.",
      "O efeito indireto é a soma a + b (0,90).",
      "Não existe efeito total quando há mediação."
    ],
    correta: 1,
    explicacao: "O efeito indireto de uma mediação simples é o produto dos caminhos (a × b = 0,50 × 0,40 = 0,20). O efeito total soma o efeito direto com o(s) indireto(s): 0,25 + 0,20 = 0,45.",
    dica: "Indireto = a × b; Total = Direto + Indireto."
  },
  {
    id: 53,
    aula: "Aula 4: PLS-SEM Avançado & NCA",
    tema: "Mediação complementar vs. apenas indireta",
    enunciado: "Em um modelo com mediação (X → M → Y e X → Y), o efeito indireto (a × b) é estatisticamente significativo, mas o efeito direto (c') NÃO é significativo. O que isso indica?",
    opcoes: [
      "Que não existe mediação nenhuma.",
      "Que M é uma variável moderadora, e não mediadora.",
      "Que o efeito de X sobre Y ocorre integralmente por meio do mecanismo M (mediação apenas indireta / total).",
      "Que a amostra é insuficiente para rodar o PLS-SEM.",
      "Que X e Y são o mesmo construto (falta de validade discriminante)."
    ],
    correta: 2,
    explicacao: "Quando o efeito indireto (a × b) é significativo e o direto (c') deixa de ser significativo, tem-se mediação apenas indireta (tradicionalmente chamada de mediação total): X chega a Y via M.",
    dica: "Indireto significativo + Direto não significativo = mediação apenas indireta (total)."
  },
  {
    id: 54,
    aula: "Aula 4: PLS-SEM Avançado & NCA",
    tema: "Entrada de dados do PLS-SEM para o NCA",
    enunciado: "Na prática da abordagem combinada PLS-SEM + NCA (usando R ou SmartPLS), quais valores costumam ser levados do PLS-SEM para rodar o NCA?",
    opcoes: [
      "Apenas os valores de VIF de cada indicador.",
      "Os resíduos do teste de normalidade de Mardia.",
      "Somente os coeficientes de caminho β.",
      "Os escores das variáveis latentes (latent variable scores) estimados no PLS-SEM.",
      "As médias dos erros padrão do bootstrap."
    ],
    correta: 3,
    explicacao: "Como o PLS-SEM estima escores para cada construto (variável latente), esses escores são exportados e usados como X e Y na análise NCA (ex.: pacote `NCA` no R).",
    dica: "Ponte PLS-SEM → NCA: você exporta os escores das variáveis latentes."
  },
  {
    id: 55,
    aula: "Aula 4: PLS-SEM Avançado & NCA",
    tema: "Intuição de 'necessária' em decisões gerenciais",
    enunciado: "Por que a NCA é frequentemente descrita como altamente acionável para gestores?",
    opcoes: [
      "Porque elimina a necessidade de coletar dados com clientes.",
      "Porque garante 100% de lucro se o gestor maximizar todas as variáveis.",
      "Porque substitui o planejamento estratégico por uma única equação linear.",
      "Porque só exige que o gestor olhe o R² da regressão.",
      "Porque identifica exatamente onde estão os gargalos mínimos que, se não forem atendidos primeiro, tornam inútil investir nos demais fatores."
    ],
    correta: 4,
    explicacao: "Saber o que é gargalo evita desperdício de recursos: não adianta investir pesado em outros fatores se uma condição necessária estiver abaixo do nível mínimo exigido.",
    dica: "NCA para gestão = 'resolva primeiro o gargalo, senão o resto não destrava Y'."
  },

  // ================= AULA 5: CB-SEM & RNAs (SEM-ANN) (12 questões: 56..67) =================
  {
    id: 56,
    aula: "Aula 5: CB-SEM & RNAs (SEM-ANN)",
    tema: "Por que combinar SEM + RNA?",
    enunciado: "Na abordagem híbrida em dois estágios (SEM-RNA) apresentada na Aula 5, qual é a complementaridade central entre as duas técnicas?",
    opcoes: [
      "O SEM explica o 'porquê' (testa hipóteses teóricas em relações lineares) e a RNA revela o 'como' e o 'quanto' (captura relações não lineares e não compensatórias com foco preditivo).",
      "O SEM serve para limpar dados faltantes e a RNA serve para calcular o Alfa de Cronbach.",
      "A RNA testa hipóteses causais e o SEM faz apenas visualização gráfica.",
      "O SEM captura curvas não lineares e a RNA testa o ajuste global do modelo.",
      "As duas técnicas fazem exatamente a mesma conta, mudando apenas o software."
    ],
    correta: 0,
    explicacao: "O SEM (CB ou PLS) é ótimo para testar teoria e explicar o 'porquê', mas assume linearidade/compensação. A RNA captura padrões complexos e não lineares, reforçando a predição e o ranking de importância.",
    dica: "SEM = 'por quê' (teoria/linear); RNA = 'como/quanto' (não linear/predição)."
  },
  {
    id: 57,
    aula: "Aula 5: CB-SEM & RNAs (SEM-ANN)",
    tema: "Fluxo dos 2 estágios (SEM-RNA)",
    enunciado: "Na modelagem híbrida em dois estágios (SEM-RNA), quais variáveis entram como neurônios da camada de entrada da Rede Neural Artificial?",
    opcoes: [
      "Todas as perguntas brutas do questionário, inclusive as eliminadas por baixa carga.",
      "Os preditores que se mostraram estatisticamente significativos no primeiro estágio (SEM).",
      "Apenas os preditores que NÃO deram significativos no SEM.",
      "Somente variáveis demográficas como idade e gênero.",
      "Os índices de ajuste global (CFI, TLI e RMSEA)."
    ],
    correta: 1,
    explicacao: "Como a RNA é 'caixa-preta' e não testa hipóteses teóricas, primeiro o SEM filtra quais preditores são teoricamente e estatisticamente significativos; depois esses preditores entram como inputs da RNA.",
    dica: "Estágio 1 (SEM) filtra os significativos → Estágio 2 (RNA) usa esses significativos como entrada."
  },
  {
    id: 58,
    aula: "Aula 5: CB-SEM & RNAs (SEM-ANN)",
    tema: "Limitação da RNA isolada ('caixa-preta')",
    enunciado: "Por que uma Rede Neural Artificial (MLP) normalmente NÃO é usada sozinha para testar hipóteses causais em pesquisas de Administração?",
    opcoes: [
      "Porque RNAs não conseguem lidar com variáveis numéricas.",
      "Porque RNAs exigem que todas as variáveis sigam distribuição normal perfeita.",
      "Porque ela opera como 'caixa-preta' (sem p-valores nem teste direto de hipóteses causais/teóricas estruturais), exigindo o SEM no 1º estágio para fundamentação teórica.",
      "Porque RNAs só funcionam quando a relação entre variáveis é perfeitamente linear.",
      "Porque RNAs não permitem avaliar erro de predição."
    ],
    correta: 2,
    explicacao: "RNAs aprendem padrões complexos e preveem muito bem, mas não oferecem testes de hipóteses causais nem ajuste teórico global — por isso são acopladas ao SEM.",
    dica: "RNA sozinha = caixa-preta (ótima para prever, ruim para testar hipóteses teóricas)."
  },
  {
    id: 59,
    aula: "Aula 5: CB-SEM & RNAs (SEM-ANN)",
    tema: "Arquitetura MLP (Multilayer Perceptron)",
    enunciado: "Na arquitetura clássica de uma Rede Neural MLP (Multilayer Perceptron) usada na Aula 5, qual é o papel da(s) camada(s) oculta(s) e das funções de ativação (como sigmoide ou tangente hiperbólica)?",
    opcoes: [
      "Substituir a variável dependente por um construto formativo.",
      "Calcular o teste de esfericidade de Bartlett antes da regressão.",
      "Garantir que todos os pesos sinápticos fiquem iguais a zero.",
      "Combinar os sinais de entrada com pesos sinápticos e introduzir não linearidade para capturar padrões complexos entre preditores e saída.",
      "Transformar dados simulados em dados empíricos."
    ],
    correta: 3,
    explicacao: "A camada oculta + funções de ativação não lineares (sigmoide, tangente hiperbólica) são o que permite à MLP aprender relações não lineares e não compensatórias que modelos lineares não enxergam.",
    dica: "Camada oculta + função de ativação = motor que permite à RNA capturar curvas (não linearidade)."
  },
  {
    id: 60,
    aula: "Aula 5: CB-SEM & RNAs (SEM-ANN)",
    tema: "Overfitting e validação cruzada (k-fold)",
    enunciado: "Por que a aplicação de RNAs na Aula 5 utiliza validação cruzada (ex.: 10-fold cross-validation, separando dados em treino e teste)?",
    opcoes: [
      "Para aumentar artificialmente o tamanho da amostra multiplicando os casos por 10.",
      "Para testar a validade discriminante HTMT entre os neurônios.",
      "Para eliminar a necessidade de função de ativação na camada de saída.",
      "Para garantir que o R² do CB-SEM fique acima de 0,80.",
      "Para evitar overfitting (sobreajuste), verificando se a rede realmente generaliza bem para dados novos que não viu durante o treinamento."
    ],
    correta: 4,
    explicacao: "Sem validação cruzada (treino vs. teste), a rede neural pode simplesmente 'decorar' o ruído da amostra (overfitting). Avaliar em 10 partições garante que o desempenho preditivo é consistente.",
    dica: "Validação cruzada (k-fold) = antídoto contra overfitting ('decorar' os dados)."
  },
  {
    id: 61,
    aula: "Aula 5: CB-SEM & RNAs (SEM-ANN)",
    tema: "Interpretação do RMSE na RNA",
    enunciado: "Após rodar 10 rodadas de validação cruzada na RNA, um estudo obtém RMSE médio de treino = 0,11 e RMSE médio de teste = 0,12 (em escala padronizada). Como interpretar esse resultado?",
    opcoes: [
      "Bom desempenho preditivo e boa generalização: o erro médio é baixo e muito próximo entre treino e teste (sem sinal de overfitting severo).",
      "Resultado péssimo, pois o RMSE deveria estar acima de 0,70.",
      "Indica overfitting grave porque o erro de teste foi 0,01 maior que o de treino.",
      "Indica que o modelo sofre de Common Method Bias.",
      "Significa que a rede neural não conseguiu convergir."
    ],
    correta: 0,
    explicacao: "RMSE (Root Mean Square Error) mede erro de predição — portanto, quanto MENOR, melhor. Valores baixos e próximos entre treino e teste indicam alta precisão preditiva sem sobreajuste.",
    dica: "RMSE = erro → quanto MENOR (e mais parecido entre treino e teste), melhor."
  },
  {
    id: 62,
    aula: "Aula 5: CB-SEM & RNAs (SEM-ANN)",
    tema: "Análise de sensibilidade na RNA",
    enunciado: "Para que serve a Análise de Sensibilidade feita no final do estágio de Rede Neural (frequentemente consolidada no Excel após o SPSS)?",
    opcoes: [
      "Para testar se o questionário tem itens invertidos.",
      "Para calcular a importância relativa normalizada (%) de cada preditor na RNA e comparar esse ranking com a ordem de força dos coeficientes β do SEM.",
      "Para substituir o teste de permutação do NCA.",
      "Para calibrar conjuntos fuzzy entre 0 e 1.",
      "Para verificar a normalidade multivariada de Mardia."
    ],
    correta: 1,
    explicacao: "A análise de sensibilidade mede o quanto a saída da rede varia com cada entrada, gerando um ranking em % (com o preditor mais importante em 100%) que permite confrontar SEM vs. RNA.",
    dica: "Análise de sensibilidade = abre a 'caixa-preta' mostrando o ranking (%) de importância dos preditores."
  },
  {
    id: 63,
    aula: "Aula 5: CB-SEM & RNAs (SEM-ANN)",
    tema: "Divergência de ranking entre SEM e RNA",
    enunciado: "No estudo híbrido SEM-RNA (como no artigo de Cyberloafing), o preditor A era o 1º colocado no ranking dos coeficientes β do CB-SEM, mas na Análise de Sensibilidade da RNA o preditor B ficou em 1º lugar. Qual explicação metodológica faz mais sentido?",
    opcoes: [
      "Um dos dois softwares cometeu erro de cálculo aritmético.",
      "O preditor B deveria ter sido excluído antes do estágio 1.",
      "O preditor B provavelmente possui relação não linear ou não compensatória com a variável dependente, algo que a RNA conseguiu capturar melhor do que o modelo linear do SEM.",
      "Isso prova que o CB-SEM nunca deve ser usado em Administração.",
      "Significa que a RNA só funciona quando todos os preditores têm importância igual."
    ],
    correta: 2,
    explicacao: "Essa é justamente a riqueza do método híbrido: quando o ranking muda na RNA, revela-se que efeitos não lineares/não compensatórios dão mais peso prático a determinado preditor do que a aproximação linear do SEM captava.",
    dica: "Ranking mudou na RNA? Sinal de não linearidade que o SEM linear não enxergou sozinho."
  },
  {
    id: 64,
    aula: "Aula 5: CB-SEM & RNAs (SEM-ANN)",
    tema: "Relações compensatórias vs. não compensatórias",
    enunciado: "Por que se diz que modelos lineares tradicionais (como regressão e SEM padrão) são 'compensatórios', ao contrário das RNAs?",
    opcoes: [
      "Porque o SEM sempre paga bolsas de pesquisa aos participantes.",
      "Porque o SEM só funciona com variáveis negativas.",
      "Porque na RNA todos os pesos são obrigados a somar exatamente 1.",
      "Porque na equação linear aditiva, uma queda em um preditor pode ser compensada linearmente pelo aumento em outro; já a RNA modela interações e curvas não compensatórias.",
      "Porque modelos lineares não possuem termo de erro."
    ],
    correta: 3,
    explicacao: "Em uma soma linear (β1X1 + β2X2), baixar X1 é compensado subindo X2. Redes neurais (com camadas ocultas e ativações não lineares) não ficam presas a essa regra aditiva simples.",
    dica: "Linear = compensatório (soma); RNA = captura curvas e efeitos não compensatórios."
  },
  {
    id: 65,
    aula: "Aula 5: CB-SEM & RNAs (SEM-ANN)",
    tema: "Estudo de caso da Aula 5 (Cyberloafing)",
    enunciado: "No estudo aplicado de Cyberloafing discutido na disciplina, por que combinar CB-SEM e RNA enriquece a compreensão do comportamento desviante no trabalho?",
    opcoes: [
      "Porque dispensa a formulação de hipóteses baseadas na literatura.",
      "Porque transforma dados transversais em um experimento laboratorial.",
      "Porque elimina completamente a variância não explicada do comportamento humano.",
      "Porque permite usar apenas 10 respondentes na amostra final.",
      "Porque valida teoricamente os antecedentes do cyberloafing via CB-SEM e, em seguida, hierarquiza seu poder preditivo real (incluindo não linearidades) via RNA."
    ],
    correta: 4,
    explicacao: "Unir CB-SEM (explicação teórica + ajuste global) com RNA (predição não linear + ranking de sensibilidade) entrega tanto explicação quanto poder preditivo para decisões organizacionais.",
    dica: "Cyberloafing SEM-RNA = valida teoria (CB-SEM) + ranqueia poder preditivo real (RNA)."
  },
  {
    id: 66,
    aula: "Aula 5: CB-SEM & RNAs (SEM-ANN)",
    tema: "Escolha de ferramenta (CB-SEM vs. PLS-SEM + RNA)",
    enunciado: "Quando um pesquisador já tem uma teoria consolidada com escalas reflexivas validadas e quer tanto testar o ajuste global dessa teoria quanto explorar predição não linear dos antecedentes significativos, qual combinação da Aula 5 melhor atende esse objetivo?",
    opcoes: [
      "CB-SEM no 1º estágio (confirmação teórica e ajuste global) seguido de RNA/MLP no 2º estágio (predição não linear e análise de sensibilidade).",
      "Apenas correlação de Spearman seguida de Cópula Gaussiana.",
      "Apenas teste de fator único de Harman.",
      "Tabela Verdade do fsQCA seguida de teste de Mardia.",
      "Regressão linear simples sem variáveis latentes."
    ],
    correta: 0,
    explicacao: "Essa é a arquitetura exata da Aula 5: CB-SEM confirma a teoria e testa o ajuste global; a RNA/MLP recebe os preditores significativos para capturar não linearidades e ranquear importância.",
    dica: "Teoria consolidada + ajuste global + predição não linear = CB-SEM → RNA."
  },
  {
    id: 67,
    aula: "Aula 5: CB-SEM & RNAs (SEM-ANN)",
    tema: "Sinais de overfitting na RNA",
    enunciado: "Imagine que uma rede neural treinada com muitos neurônios ocultos atingiu RMSE de treino = 0,02, mas no conjunto de teste o RMSE disparou para 0,48. O que está acontecendo?",
    opcoes: [
      "A rede teve desempenho excelente porque o treino ficou quase zero.",
      "Overfitting (sobreajuste): a rede decorou o ruído dos dados de treino e perdeu capacidade de generalizar para casos novos.",
      "Underfitting: a rede está simples demais para aprender o padrão de treino.",
      "Validade convergente perfeita.",
      "Ausência de relações não lineares nos dados."
    ],
    correta: 1,
    explicacao: "Erro minúsculo no treino combinado com erro gigante no teste é a assinatura clássica de overfitting: o modelo memorizou a amostra de treino em vez de aprender o padrão geral.",
    dica: "Treino ótimo + Teste ruim = Overfitting (decorou os dados)."
  },

  // ================= AULA 6: MODERAÇÃO & fsQCA (13 questões: 68..80) =================
  {
    id: 68,
    aula: "Aula 6: Moderação & fsQCA",
    tema: "Conceito central de Moderação",
    enunciado: "O que significa dizer que a variável 'Familiaridade com IA' MODERA a relação entre 'Utilidade Percebida' e 'Intenção de Uso'?",
    opcoes: [
      "Que a Utilidade Percebida causa a Familiaridade com IA.",
      "Que Familiaridade é um erro de medida que deve ser removido.",
      "Que a força (ou até a direção) do efeito de Utilidade sobre Intenção muda dependendo do nível de Familiaridade do usuário.",
      "Que Utilidade e Familiaridade são exatamente o mesmo construto.",
      "Que todos os usuários respondem de forma idêntica, independentemente da familiaridade."
    ],
    correta: 2,
    explicacao: "Moderação mostra que o efeito não é universal: a inclinação da relação X → Y se fortalece, enfraquece ou inverte conforme o valor da variável moderadora (como no gráfico de duas retas com inclinações diferentes).",
    dica: "Moderação = a inclinação de X → Y muda conforme o nível do moderador ('quando / para quem')."
  },
  {
    id: 69,
    aula: "Aula 6: Moderação & fsQCA",
    tema: "Leitura de gráfico de interação (Simple Slopes)",
    enunciado: "Em um gráfico de interação (moderação), a linha de 'Familiaridade Alta' sobe de forma bem íngreme conforme a Utilidade aumenta, enquanto a linha de 'Familiaridade Baixa' sobe bem devagar (quase reta horizontal). O que isso indica?",
    opcoes: [
      "Que não existe moderação, pois ambas as linhas estão subindo.",
      "Que a Familiaridade anula completamente a Utilidade em ambos os grupos.",
      "Que a relação só existe para quem tem Familiaridade Baixa.",
      "Que a Familiaridade fortalece (amplifica) o efeito positivo da Utilidade sobre a Intenção de Uso.",
      "Que há mediação total entre Familiaridade e Intenção."
    ],
    correta: 3,
    explicacao: "Retas com inclinações diferentes indicam interação/moderação. Como a inclinação é muito mais íngreme na Familiaridade Alta, o moderador fortalece (amplifica) o impacto positivo de X em Y.",
    dica: "Retas paralelas = sem moderação; inclinações diferentes = há moderação."
  },
  {
    id: 70,
    aula: "Aula 6: Moderação & fsQCA",
    tema: "Macro PROCESS (Hayes)",
    enunciado: "Na prática da Aula 6, para que é amplamente utilizada a macro PROCESS (de Andrew Hayes), disponível para SPSS, SAS e R?",
    opcoes: [
      "Para calibrar conjuntos fuzzy e gerar a Tabela Verdade do fsQCA.",
      "Para estimar redes neurais artificiais com 10 camadas ocultas.",
      "Para calcular o tamanho de efeito d e a tabela de gargalo do NCA.",
      "Para gerar dados sintéticos por Cópula Gaussiana.",
      "Para testar modelos de moderação, mediação e mediação moderada usando variáveis observadas/escores e bootstrap, facilitando a análise de efeitos condicionais."
    ],
    correta: 4,
    explicacao: "A macro PROCESS (Hayes) é a ferramenta clássica para rodar rapidamente modelos de moderação (ex.: Modelo 1), mediação (ex.: Modelo 4) e combinações (mediação moderada) em SPSS, SAS e R.",
    dica: "PROCESS (Hayes) = ferramenta prática para moderação, mediação e efeitos condicionais."
  },
  {
    id: 71,
    aula: "Aula 6: Moderação & fsQCA",
    tema: "Mediação vs. Moderação (cenário aplicado)",
    enunciado: "Considere duas perguntas de pesquisa: (P1) 'O estresse reduz o desempenho PORQUE aumenta a ansiedade?'; (P2) 'O estresse reduz mais o desempenho em funcionários com POUCO apoio social do que nos com MUITO apoio social?'. Elas correspondem, respectivamente, a:",
    opcoes: [
      "P1 = Mediação (mecanismo); P2 = Moderação (condição de contorno/contexto).",
      "P1 = Moderação; P2 = Mediação.",
      "Ambas são Moderação.",
      "Ambas são Mediação.",
      "P1 = fsQCA; P2 = NCA."
    ],
    correta: 0,
    explicacao: "P1 investiga o caminho/mecanismo explicativo ('porque aumenta a ansiedade' → Mediação). P2 investiga para qual perfil/contexto o efeito muda de intensidade ('pouco vs. muito apoio' → Moderação).",
    dica: "'Por quê / mecanismo' = Mediação; 'Para quem / em qual contexto' = Moderação."
  },
  {
    id: 72,
    aula: "Aula 6: Moderação & fsQCA",
    tema: "Lógica configuracional do fsQCA",
    enunciado: "De que maneira o fsQCA (Fuzzy-Set Qualitative Comparative Analysis, criado por Charles Ragin) rompe com a lógica tradicional da regressão e do SEM?",
    opcoes: [
      "Ele elimina completamente o uso de dados numéricos e usa apenas entrevistas abertas.",
      "Em vez de isolar o efeito líquido linear de cada variável sozinha, ele busca combinações de condições (configurações/receitas) que levam a um resultado.",
      "Ele exige que todas as variáveis sigam distribuição normal perfeita.",
      "Ele assume que existe sempre um único caminho ótimo para explicar o fenômeno.",
      "Ele só funciona quando o número de respondentes é superior a 5.000."
    ],
    correta: 1,
    explicacao: "O fsQCA usa teoria dos conjuntos (álgebra booleana/fuzzy) para identificar receitas causais (combinações de fatores que atuam juntos), em vez do efeito médio isolado de cada variável.",
    dica: "Regressão/SEM = efeito líquido isolado; fsQCA = receitas/combinações de condições."
  },
  {
    id: 73,
    aula: "Aula 6: Moderação & fsQCA",
    tema: "Os 3 pilares do fsQCA: Equifinalidade",
    enunciado: "Em um estudo com fsQCA sobre alto engajamento digital, surgem três receitas diferentes que levam igualmente a alto engajamento: (1) Alta Confiança + Alta Utilidade; (2) Alta Facilidade + Alto Suporte Social; (3) Alto Hábito + Baixo Custo. Que princípio do fsQCA isso ilustra?",
    opcoes: [
      "Colinearidade total.",
      "Regressão à média.",
      "Equifinalidade (múltiplos caminhos causais distintos podem conduzir ao mesmo resultado).",
      "Validade convergente.",
      "Unidimensionalidade reflexiva."
    ],
    correta: 2,
    explicacao: "Equifinalidade é um dos 3 pilares do fsQCA: não existe apenas um caminho único — diferentes combinações de condições podem levar ao mesmo desfecho.",
    dica: "Equifinalidade = 'vários caminhos/receitas diferentes levam ao mesmo resultado'."
  },
  {
    id: 74,
    aula: "Aula 6: Moderação & fsQCA",
    tema: "Os 3 pilares do fsQCA: Assimetria Causal",
    enunciado: "No fsQCA, um pesquisador encontrou as combinações que levam à 'Alta Satisfação' (Y) e concluiu que basta inverter todos os sinais dessas receitas para saber o que causa a 'Baixa Satisfação' (~Y). Por que esse raciocínio está ERRADO no fsQCA?",
    opcoes: [
      "Porque o fsQCA não permite analisar a ausência de um resultado.",
      "Porque o software fsQCA 4.1 só aceita valores positivos.",
      "Porque o correto seria usar o inverso da matriz de covariâncias.",
      "Porque o fsQCA assume Assimetria Causal: as combinações que explicam a presença do resultado não são necessariamente o oposto das que explicam sua ausência, devendo-se rodar análises separadas para Y e ~Y.",
      "Porque a ausência de satisfação só pode ser estudada por Cópula Gaussiana."
    ],
    correta: 3,
    explicacao: "Na regressão linear há simetria (se +X sobe Y, -X desce Y). No fsQCA há Assimetria Causal: o que gera sucesso pode ser totalmente diferente do mero oposto do que gera fracasso.",
    dica: "Assimetria causal = receita do sucesso ≠ inverso da receita do fracasso (rode Y e ~Y separados!)."
  },
  {
    id: 75,
    aula: "Aula 6: Moderação & fsQCA",
    tema: "Os 3 pilares do fsQCA: Causalidade Conjuntural",
    enunciado: "No fsQCA, uma condição (ex.: 'Preço Baixo') aparece como PRESENTE em uma receita de sucesso, AUSENTE em outra receita de sucesso e irrelevante em uma terceira. Qual pilar do fsQCA explica como o mesmo fator pode ter papéis diferentes dependendo do contexto?",
    opcoes: [
      "Erro de calibração da amostra.",
      "Falta de validade discriminante (HTMT alto).",
      "Overfitting da Tabela Verdade.",
      "Viés do método comum (Harman).",
      "Causalidade conjuntural: o efeito de uma condição depende de como ela se combina com as outras condições daquela configuração."
    ],
    correta: 4,
    explicacao: "Na causalidade conjuntural, fatores agem em conjunto (receitas). Preço baixo pode ajudar combinado com loja popular, mas atrapalhar combinado com marca de luxo — tudo depende do pacote completo!",
    dica: "Causalidade conjuntural = uma condição não age sozinha; seu efeito depende do 'pacote' em que está."
  },
  {
    id: 76,
    aula: "Aula 6: Moderação & fsQCA",
    tema: "Calibração Fuzzy",
    enunciado: "Qual é o objetivo da etapa de Calibração no fsQCA?",
    opcoes: [
      "Transformar dados brutos (como escalas Likert ou valores numéricos) em graus de pertinência a um conjunto fuzzy entre 0 e 1, usando três âncoras qualitativas (inclusão plena, ponto de cruzamento/máxima ambiguidade e exclusão plena).",
      "Padronizar todas as variáveis para média 0 e desvio-padrão 1 para rodar regressão linear.",
      "Remover casos extremos que atrapalham o coeficiente de Pearson.",
      "Calcular o erro médio quadrático (RMSE) da validação cruzada.",
      "Dividir a amostra em grupo controle e grupo experimental."
    ],
    correta: 0,
    explicacao: "Calibrar não é apenas padronizar matematicamente: é atribuir significado teórico/qualitativo definindo quem está totalmente dentro (~0,95), no ponto de máxima ambiguidade (0,50) e totalmente fora (~0,05) do conjunto.",
    dica: "Calibração = transformar dado bruto em grau de pertinência (0 a 1) com 3 âncoras."
  },
  {
    id: 77,
    aula: "Aula 6: Moderação & fsQCA",
    tema: "Consistência vs. Cobertura no fsQCA",
    enunciado: "Qual analogia ajuda a diferenciar corretamente as duas principais métricas de qualidade do fsQCA: Consistência e Cobertura?",
    opcoes: [
      "Consistência é análoga ao R²; Cobertura é análoga ao p-valor.",
      "Consistência é análoga à significância (quão fielmente a receita leva ao resultado); Cobertura é análoga ao R² (qual proporção dos casos empíricos é explicada pela receita).",
      "Ambas medem apenas o tamanho da amostra.",
      "Consistência mede colinearidade (VIF); Cobertura mede normalidade (Mardia).",
      "Consistência só existe na solução complexa; Cobertura só existe na parcimoniosa."
    ],
    correta: 1,
    explicacao: "Consistência indica o grau em que os casos que seguem aquela receita realmente atingem o resultado (análogo à significância). Cobertura (raw, unique, solution) indica o quanto dos casos do resultado aquela receita explica (análogo ao R²).",
    dica: "fsQCA: Consistência ≈ significância; Cobertura ≈ R²."
  },
  {
    id: 78,
    aula: "Aula 6: Moderação & fsQCA",
    tema: "Soluções e condições Core vs. Periféricas",
    enunciado: "Na etapa final do fsQCA, o software gera três soluções (Complexa, Parcimoniosa e Intermediária). Como os pesquisadores identificam quais condições são centrais (core) e quais são periféricas (de apoio)?",
    opcoes: [
      "Condições core são as que têm maior média aritmética na amostra.",
      "Condições core são escolhidas arbitrariamente pelo pesquisador antes da análise.",
      "Condições que aparecem tanto na solução Parcimoniosa quanto na Intermediária são consideradas centrais (core); as que aparecem apenas na Intermediária são periféricas.",
      "Condições periféricas são aquelas que deram p > 0,05 no CB-SEM.",
      "A solução Complexa mostra apenas condições core e a Parcimoniosa apenas periféricas."
    ],
    correta: 2,
    explicacao: "Seguindo a convenção padrão (Fiss / Ragin), compara-se a solução Parcimoniosa com a Intermediária: o que sobrevive nas duas é evidência forte (condição core); o que aparece só na Intermediária é condição periférica.",
    dica: "Core = está na Parcimoniosa E na Intermediária; Periférica = só na Intermediária."
  },
  {
    id: 79,
    aula: "Aula 6: Moderação & fsQCA",
    tema: "Tabela Verdade (Truth Table) e Análise de Necessidade",
    enunciado: "No fluxo do fsQCA, por que a Análise de Condições Necessárias costuma ser feita ANTES da Tabela Verdade (análise de suficiência) e exige um critério de consistência ainda mais rigoroso?",
    opcoes: [
      "Porque a Tabela Verdade apaga as variáveis originais do arquivo.",
      "Porque condições necessárias nunca podem aparecer em receitas de suficiência.",
      "Porque a consistência de suficiência precisa ser sempre maior que 1,0.",
      "Porque afirmar que uma condição é indispensável (necessária) para quase todos os casos de Y exige consistência muito alta (em geral ≥ 0,90), antes de explorar quais combinações são suficientes na Tabela Verdade (em geral ≥ 0,80).",
      "Porque a Análise de Necessidade substitui a etapa de calibração."
    ],
    correta: 3,
    explicacao: "Dizer que uma condição é necessária é uma afirmação muito forte (quase todo caso com Y precisa dela → consistência tipicamente ≥ 0,90). Só depois checa-se suficiência na Tabela Verdade (tipicamente ≥ 0,80 + PRI).",
    dica: "Necessidade vem antes e é mais exigente (≥ 0,90) que suficiência na Truth Table (≥ 0,80)."
  },
  {
    id: 80,
    aula: "Aula 6: Moderação & fsQCA",
    tema: "Visão multimetodológica integradora (EAD6045)",
    enunciado: "Um pesquisador quer investigar um fenômeno complexo de adoção de IA nas empresas respondendo a três perguntas: (1) Quais antecedentes explicam a intenção em média? (2) Existe algum gargalo mínimo sem o qual a adoção trava? (3) Quais combinações diferentes de fatores levam à alta adoção? Qual combinação multimetodológica da disciplina responde exatamente a essas três perguntas?",
    opcoes: [
      "Apenas correlação de Pearson para as três perguntas.",
      "Teste de Harman (1), Mardia (2) e Cópula Gaussiana (3).",
      "CB-SEM (1), Teste de Bartlett (2) e PROCESS (3).",
      "RNA (1), KMO (2) e Alfa de Cronbach (3).",
      "SEM (PLS-SEM ou CB-SEM) para efeito médio (1), NCA para gargalos necessários (2) e fsQCA para receitas/equifinalidade (3)."
    ],
    correta: 4,
    explicacao: "Essa é a essência da análise multimetodológica da EAD6045: SEM testa relações médias/teóricas, NCA identifica gargalos indispensáveis e fsQCA revela múltiplas configurações/receitas causais!",
    dica: "Trio multimetodológico: SEM (média) + NCA (gargalo) + fsQCA (receitas)."
  }
];
