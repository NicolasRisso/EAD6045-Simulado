window.EAD6045_CHEATSHEET = [
  {
    aula: "Tabela-Mestra: Escolha de Método & Intuição",
    titulo: "Mapa Rápido: Qual Ferramenta Usar?",
    resumo: "A pergunta de pesquisa define o método. Entenda o papel único de cada técnica em vez de decorar tabelas.",
    itens: [
      { termo: "CB-SEM", valor: "Confirmar teoria", detalhe: "Trata construtos como fatores comuns e testa se o modelo teórico reproduz as covariâncias dos dados (ajuste global)." },
      { termo: "PLS-SEM", valor: "Explicar (R²) e prever", detalhe: "Cria compósitos ponderados para maximizar variância explicada e predição fora da amostra; ótimo para modelos complexos ou formativos." },
      { termo: "PLSc (PLS consistente)", valor: "PLS corrigido para fator comum", detalhe: "Ajusta estimativas de blocos reflexivos no PLS para aproximar resultados de modelos de fator comum." },
      { termo: "NCA (Jan Dul)", valor: "Condição necessária (gargalo)", detalhe: "Responde 'sem um mínimo de X, Y não acontece?' — lógica de gargalo, não de média aditiva." },
      { termo: "SEM + RNA (2 estágios)", valor: "Teoria + Não linearidade", detalhe: "Estágio 1 (SEM) testa hipóteses lineares ('por quê'); Estágio 2 (RNA/MLP) captura curvas e rankeia importância ('quanto')." },
      { termo: "Moderação (PROCESS)", valor: "Quando / Para quem", detalhe: "Testa se um moderador fortalece, enfraquece ou inverte a relação X → Y (interação X×M)." },
      { termo: "fsQCA (Charles Ragin)", valor: "Receitas / Equifinalidade", detalhe: "Descobre combinações de condições que levam a Y (ou ~Y), aceitando múltiplos caminhos e assimetria causal." },
      { termo: "Cópula Gaussiana", valor: "Simulação ordinal fiel", detalhe: "Gera dados sintéticos Likert preservando correlações teóricas entre itens e construtos." }
    ]
  },
  {
    aula: "Aula 1: Fundamentos & SEM",
    titulo: "Correlação, Mensuração e Mitos de SEM",
    resumo: "Olhe o gráfico antes do número, valide o conteúdo antes dos coeficientes e fuja dos 3 mitos clássicos de CB vs. PLS.",
    itens: [
      { termo: "Pearson vs. Spearman", valor: "Reta vs. Ranking (monotônica)", detalhe: "Pearson usa valores observados (sensível a curvas e outliers); Spearman usa postos/rankings (bom para ordinais, mas perde distância)." },
      { termo: "Quarteto de Anscombe", valor: "4 gráficos, mesmo r ≈ 0,816", detalhe: "Prova que números iguais escondem padrões totalmente diferentes; correlação zero também pode esconder uma curva (Y = X²)." },
      { termo: "Associação ≠ Causalidade", valor: "Desenho > Estatística", detalhe: "Causa comum (calor → sorvete e praia) gera associação sem causalidade; bom ajuste do modelo não prova causalidade." },
      { termo: "Reflexivo vs. Formativo", valor: "Espelho vs. Tijolos", detalhe: "Reflexivo: construto explica itens (andam juntos). Formativo: itens constroem o construto (tirar 1 item muda o conceito)." },
      { termo: "Mediação vs. Moderação", valor: "Como vs. Quando", detalhe: "Mediação = mecanismo no meio (a×b). Moderação = condição que altera a inclinação de X → Y." },
      { termo: "Os 3 Mitos da Aula 1", valor: "Normalidade, n pequeno, tema novo", detalhe: "CB-SEM trata não normalidade via estimador (ex.: WLSMV); PLS precisa de poder estatístico (regra 10x não basta); tema novo não escolhe método." },
      { termo: "Ordem de avaliação SEM", valor: "Mensuração → Estrutural → Predição", detalhe: "Primeiro garante que os construtos estão bem medidos; só depois interpreta setas/hipóteses e predição (PLSpredict/CVPAT)." }
    ]
  },
  {
    aula: "Aula 2: PLS-SEM Prático & CMB",
    titulo: "Qualidade dos Dados, Validade e CMB",
    resumo: "Antes de celebrar um R² alto, cheque poder da amostra, validade discriminante e se a relação não é ilusão do mesmo questionário (CMB).",
    itens: [
      { termo: "G*Power e WebPower", valor: "Poder amostral e Mardia", detalhe: "G*Power calcula tamanho mínimo da amostra pelo poder; WebPower testa normalidade multivariada (assimetria/curtose de Mardia)." },
      { termo: "Validade Convergente", valor: "Itens unidos (AVE)", detalhe: "Verifica se os indicadores de um mesmo construto realmente convergem para representar o mesmo conceito." },
      { termo: "Fornell-Larcker vs. HTMT", valor: "Clássico vs. Padrão atual", detalhe: "Ambos testam validade discriminante (construtos distintos de verdade), mas HTMT + IC bootstrap é mais sensível para detectar sobreposição." },
      { termo: "Common Method Bias (CMB)", valor: "Viés da fonte única", detalhe: "Correlação artificial gerada pelo método de coleta (mesma pessoa/escala/momento), não pela realidade." },
      { termo: "Harman vs. Full Collinearity", valor: "1º fator vs. VIF total (Kock)", detalhe: "Harman é tradicional mas fraco; Kock (2015) usa colinearidade total (VIF baixo em todos os construtos) para detectar CMB no PLS-SEM." }
    ]
  },
  {
    aula: "Aula 3: Cópula Gaussiana",
    titulo: "Simulação Psicométrica Honesta",
    resumo: "Simular dados Likert exige preservar correlações multivariadas e manter transparência científica total.",
    itens: [
      { termo: "Por que Cópula Gaussiana?", valor: "Mantém estrutura multivariada", detalhe: "Gerar números aleatórios independentes destruiria as correlações entre itens do mesmo construto e entre construtos." },
      { termo: "Pipeline da simulação", valor: "Matriz → Normal → CDF → Cortes", detalhe: "Matriz positiva semidefinida → normal multivariada → CDF (uniforme 0–1) → pontos de corte marginais → Likert 1 a 7." },
      { termo: "Validação psicométrica", valor: "Spearman, α, Ômega, AFE", detalhe: "Usa Spearman (ordinal), Cronbach e McDonald para confiabilidade, checa itens invertidos e testa outras sementes (sensibilidade)." },
      { termo: "Transparência científica", valor: "Não é dado empírico", detalhe: "Nunca apresentar dados simulados como pesquisa de campo nem manipular parâmetros para forçar hipóteses significativas." }
    ]
  },
  {
    aula: "Aula 4: PLS-SEM Avançado & NCA",
    titulo: "Lógica de Gargalo (Necessary Condition Analysis)",
    resumo: "SEM olha efeito médio compensatório; NCA identifica o mínimo indispensável sem o qual o resultado trava.",
    itens: [
      { termo: "Lógica do NCA (Jan Dul)", valor: "Necessária, mas não suficiente", detalhe: "Sem X mínimo, Y não ocorre — nenhum outro fator compensa. Mas ter muito X sozinho não garante Y." },
      { termo: "Zona Vazia (Empty Space)", valor: "Canto superior esquerdo", detalhe: "Falta de pontos com X baixo e Y alto indica que X é condição necessária; quanto maior a área vazia, maior o efeito d." },
      { termo: "CE-FDH vs. CR-FDH", valor: "Degrau vs. Reta de teto", detalhe: "CE-FDH forma escada sem assumir linearidade (bom para dados discretos); CR-FDH passa uma reta suavizando extremos." },
      { termo: "Tabela de Gargalo (Bottleneck)", valor: "Mínimo de X por nível de Y", detalhe: "Traduz o NCA para gestão: mostra o patamar mínimo de cada condição para atingir níveis desejados de Y." },
      { termo: "PLS-SEM + NCA juntos", valor: "Média + Gargalo", detalhe: "Um fator pode ser 'higiênico' (não significativo na média do PLS, mas gargalo no NCA) ou prioritário nos dois." }
    ]
  },
  {
    aula: "Aula 5: CB-SEM & RNAs (SEM-ANN)",
    titulo: "Híbrido em 2 Estágios: Explicar + Prever",
    resumo: "SEM testa a teoria linear; a Rede Neural (MLP) captura padrões não lineares e valida o ranking real de importância.",
    itens: [
      { termo: "Complementaridade SEM-RNA", valor: "Por quê (SEM) + Como/Quanto (RNA)", detalhe: "SEM explica causalidade teórica (linear); RNA captura não linearidades e relações não compensatórias, mas é caixa-preta." },
      { termo: "Fluxo dos 2 estágios", valor: "Significativos do SEM → Entrada RNA", detalhe: "Apenas os preditores estatisticamente significativos no SEM entram como neurônios de entrada da MLP." },
      { termo: "Validação cruzada (k-fold)", valor: "Evita overfitting", detalhe: "Treina e testa em várias partições (ex.: 10-fold) e avalia erro médio (RMSE) para garantir generalização." },
      { termo: "Análise de sensibilidade", valor: "Ranking de importância (%)", detalhe: "Ordena a importância relativa normalizada dos preditores na RNA para comparar com os pesos β do SEM." }
    ]
  },
  {
    aula: "Aula 6: Moderação & fsQCA",
    titulo: "Contexto (Moderação) e Receitas (fsQCA)",
    resumo: "Efeitos nem sempre são universais nem lineares: moderação mostra o contexto, fsQCA revela múltiplos caminhos.",
    itens: [
      { termo: "Moderação (PROCESS)", valor: "Muda força ou sinal de X → Y", detalhe: "Analisa interação X×M e inclinações simples (simple slopes); diferente de mediação, que é mecanismo intermediário." },
      { termo: "3 Pilares do fsQCA", valor: "Conjuntural, Equifinalidade, Assimetria", detalhe: "Combinações de causas, vários caminhos para o mesmo Y, e causas da presença de Y ≠ inverso das causas da ausência (~Y)." },
      { termo: "Calibração Fuzzy", valor: "Transforma em 0 a 1 (3 âncoras)", detalhe: "Define quem está totalmente dentro, no ponto de máxima ambiguidade (cruzamento) e totalmente fora do conjunto." },
      { termo: "Consistência vs. Cobertura", valor: "Significância vs. R²", detalhe: "Consistência mede o grau de subconjunto da receita; Cobertura (raw/unique/solution) mede quantos casos ela explica." },
      { termo: "Core vs. Periféricas", valor: "Parcimoniosa + Intermediária", detalhe: "Condições que aparecem na solução parcimoniosa e na intermediária são centrais (core); só na intermediária são periféricas." }
    ]
  }
];
