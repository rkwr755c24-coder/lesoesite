// --- DADOS DO QUIZ (100 perguntas) ---
const quizData = [
    // Perguntas 1-10: Base
    {
        id: 1,
        pergunta: "Qual é a principal causa de entorses no tornozelo?",
        opcoes: ["Rotação excessiva", "Falta de cálcio", "Má circulação", "Desidratação"],
        correta: 0,
        nivel: "facil"
    },
    {
        id: 2,
        pergunta: "Qual é o primeiro passo no tratamento de uma tendinite?",
        opcoes: ["Aquecimento intenso", "Redução da carga", "Massagem profunda", "Imobilização total"],
        correta: 1,
        nivel: "facil"
    },
    {
        id: 3,
        pergunta: "A concussão é causada por:",
        opcoes: ["Falta de oxigénio", "Impacto na cabeça", "Má alimentação", "Excesso de treino"],
        correta: 1,
        nivel: "facil"
    },
    {
        id: 4,
        pergunta: "Qual destas é uma lesão muscular?",
        opcoes: ["Distensão", "Bursite", "Tendinite", "Concussão"],
        correta: 0,
        nivel: "facil"
    },
    {
        id: 5,
        pergunta: "O que é recomendado nas primeiras 48h após uma entorse?",
        opcoes: ["Calor", "Gelo", "Massagem forte", "Corrida leve"],
        correta: 1,
        nivel: "facil"
    },
    {
        id: 6,
        pergunta: "A bursite é uma inflamação de:",
        opcoes: ["Músculo", "Ligamento", "Bursa", "Osso"],
        correta: 2,
        nivel: "facil"
    },
    {
        id: 7,
        pergunta: "A fratura de stress é causada por:",
        opcoes: ["Impacto único", "Sobrecarga repetitiva", "Má postura", "Falta de vitaminas"],
        correta: 1,
        nivel: "facil"
    },
    {
        id: 8,
        pergunta: "Qual destes sintomas é comum na concussão?",
        opcoes: ["Dor de cabeça", "Comichão", "Tosse", "Febre"],
        correta: 0,
        nivel: "facil"
    },
    {
        id: 9,
        pergunta: "A distensão muscular ocorre devido a:",
        opcoes: ["Alongamento excessivo", "Falta de água", "Sono insuficiente", "Má alimentação"],
        correta: 0,
        nivel: "facil"
    },
    {
        id: 10,
        pergunta: "Qual é o melhor método para prevenir lesões?",
        opcoes: ["Aquecimento", "Treino intenso", "Descanso total", "Evitar exercício"],
        correta: 0,
        nivel: "facil"
    },
    // Perguntas 11-30: Entorse aprofundado
    {
        id: 11,
        pergunta: "Quantos ligamentos estão afetados numa entorse de grau 1?",
        opcoes: ["Um", "Dois", "Três", "Todos"],
        correta: 0,
        nivel: "medio"
    },
    {
        id: 12,
        pergunta: "Qual é a localização mais comum de entorse?",
        opcoes: ["Cotovelo", "Tornozelo", "Joelho", "Pulso"],
        correta: 1,
        nivel: "facil"
    },
    {
        id: 13,
        pergunta: "Uma entorse de grau 3 envolve:",
        opcoes: ["Alongamento", "Rotura parcial", "Rotura completa", "Luxação"],
        correta: 2,
        nivel: "medio"
    },
    {
        id: 14,
        pergunta: "Quanto tempo leva a recuperação de uma entorse ligeira?",
        opcoes: ["3-5 dias", "1-2 semanas", "1 mês", "3 meses"],
        correta: 1,
        nivel: "facil"
    },
    {
        id: 15,
        pergunta: "Qual é o tratamento RICE?",
        opcoes: ["Repouso, Gelo, Compressão, Elevação", "Repouso, Intensidade, Corrida, Estiramento", "Repouso, Inflamação, Calor, Exercício", "Nenhuma das anteriores"],
        correta: 0,
        nivel: "medio"
    },
    {
        id: 16,
        pergunta: "A dor numa entorse melhora com:",
        opcoes: ["Movimento contínuo", "Gelo nos primeiros dias", "Aquecimento imediato", "Imobilização total"],
        correta: 1,
        nivel: "facil"
    },
    {
        id: 17,
        pergunta: "Uma entorse pode causar:",
        opcoes: ["Inchaço", "Hematoma", "Ambos", "Nenhum"],
        correta: 2,
        nivel: "facil"
    },
    {
        id: 18,
        pergunta: "Qual ligamento é mais frequentemente afetado no tornozelo?",
        opcoes: ["Ligamento deltoide", "Ligamento anterior talofibular", "Ligamento tibial", "Ligamento calcaneofibular"],
        correta: 1,
        nivel: "dificil"
    },
    {
        id: 19,
        pergunta: "O repouso numa entorse grave deve durar:",
        opcoes: ["1-2 semanas", "2-4 semanas", "1-2 meses", "Depende da gravidade"],
        correta: 3,
        nivel: "medio"
    },
    {
        id: 20,
        pergunta: "A reabilitação após entorse inclui:",
        opcoes: ["Alongamentos", "Fortalecimento", "Propriocepção", "Todas as anteriores"],
        correta: 3,
        nivel: "medio"
    },
    // Perguntas 21-40: Tendinite aprofundado
    {
        id: 21,
        pergunta: "A tendinite é causada principalmente por:",
        opcoes: ["Infeção", "Uso repetitivo", "Frio extremo", "Alergia"],
        correta: 1,
        nivel: "facil"
    },
    {
        id: 22,
        pergunta: "Qual é o tendão mais afetado em corredores?",
        opcoes: ["Tendão do bíceps", "Tendão de Aquiles", "Tendão supraespinhoso", "Tendão flexor"],
        correta: 1,
        nivel: "medio"
    },
    {
        id: 23,
        pergunta: "A tendinite pode ser tratada com:",
        opcoes: ["Repouso", "Anti-inflamatórios", "Fisioterapia", "Todas as anteriores"],
        correta: 3,
        nivel: "facil"
    },
    {
        id: 24,
        pergunta: "Quanto tempo leva para a inflamação do tendão desaparecer?",
        opcoes: ["3-5 dias", "1-2 semanas", "2-6 semanas", "3 meses"],
        correta: 2,
        nivel: "medio"
    },
    {
        id: 25,
        pergunta: "A tendinite crónica pode levar a:",
        opcoes: ["Depressão", "Fratura", "Degeneração do tendão", "Gangrena"],
        correta: 2,
        nivel: "dificil"
    },
    {
        id: 26,
        pergunta: "Um sinal clássico de tendinite é:",
        opcoes: ["Dor súbita", "Dor progressiva", "Dormência", "Formigueiro"],
        correta: 1,
        nivel: "facil"
    },
    {
        id: 27,
        pergunta: "O aquecimento antes do treino reduz o risco de tendinite em:",
        opcoes: ["10%", "30%", "50%", "Não tem efeito"],
        correta: 2,
        nivel: "medio"
    },
    {
        id: 28,
        pergunta: "A tendinite do supraespinhoso afeta qual articulação?",
        opcoes: ["Cotovelo", "Ombro", "Joelho", "Tornozelo"],
        correta: 1,
        nivel: "dificil"
    },
    {
        id: 29,
        pergunta: "Qual atividade piora habitualmente uma tendinite?",
        opcoes: ["Repouso completo", "Alongamentos suaves", "Movimento repetitivo", "Massagem"],
        correta: 2,
        nivel: "facil"
    },
    {
        id: 30,
        pergunta: "A aplicação de gelo numa tendinite deve ser feita durante:",
        opcoes: ["5 minutos", "15-20 minutos", "1 hora", "Todo o dia"],
        correta: 1,
        nivel: "facil"
    },
    // Perguntas 31-50: Distensão muscular
    {
        id: 31,
        pergunta: "Uma distensão muscular de grau 1 envolve:",
        opcoes: ["Rotura completa", "Microrroturas das fibras", "Deslocação muscular", "Necrose"],
        correta: 1,
        nivel: "medio"
    },
    {
        id: 32,
        pergunta: "O músculo mais afetado por distensões é:",
        opcoes: ["Bíceps", "Isquiotibial", "Peitoral", "Glúteo médio"],
        correta: 1,
        nivel: "medio"
    },
    {
        id: 33,
        pergunta: "Uma distensão muscular recupera em quanto tempo?",
        opcoes: ["3-5 dias", "1-2 semanas", "Varia consoante o grau", "Nunca"],
        correta: 2,
        nivel: "facil"
    },
    {
        id: 34,
        pergunta: "O sintoma inicial de uma distensão é:",
        opcoes: ["Inchaço", "Dor súbita", "Dormência", "Vermelhidão"],
        correta: 1,
        nivel: "facil"
    },
    {
        id: 35,
        pergunta: "Qual é o principal fator de risco para distensão?",
        opcoes: ["Falta de alongamento", "Falta de aquecimento", "Ambos", "Peso corporal"],
        correta: 2,
        nivel: "facil"
    },
    {
        id: 36,
        pergunta: "Uma distensão de grau 3 resulta em:",
        opcoes: ["Desconforto ligeiro", "Rotura parcial", "Rotura completa", "Paralisia"],
        correta: 2,
        nivel: "medio"
    },
    {
        id: 37,
        pergunta: "O tratamento inicial de distensão inclui:",
        opcoes: ["Movimento imediato", "Repouso e gelo", "Aquecimento", "Massagem profunda"],
        correta: 1,
        nivel: "facil"
    },
    {
        id: 38,
        pergunta: "A fisioterapia começa após quantos dias de repouso?",
        opcoes: ["Imediatamente", "3-5 dias", "1-2 semanas", "Nunca"],
        correta: 1,
        nivel: "medio"
    },
    {
        id: 39,
        pergunta: "Um alongamento estático deve durar:",
        opcoes: ["5 segundos", "15-30 segundos", "1 minuto", "3 minutos"],
        correta: 1,
        nivel: "facil"
    },
    {
        id: 40,
        pergunta: "A fraqueza muscular após distensão pode durar:",
        opcoes: ["1 dia", "1 semana", "Vários meses", "Permanentemente"],
        correta: 2,
        nivel: "medio"
    },
    // Perguntas 41-60: Fratura de stress
    {
        id: 41,
        pergunta: "Uma fratura de stress é causada por:",
        opcoes: ["Impacto único forte", "Pressão repetida", "Infeção", "Desnutrição"],
        correta: 1,
        nivel: "facil"
    },
    {
        id: 42,
        pergunta: "Qual é o osso mais frequentemente afetado por fratura de stress?",
        opcoes: ["Tíbia", "Fémur", "Úmero", "Rádio"],
        correta: 0,
        nivel: "medio"
    },
    {
        id: 43,
        pergunta: "Os sintomas iniciais de fratura de stress incluem:",
        opcoes: ["Dor intensa", "Dor ligeira que piora com o treino", "Inchaço imediato", "Deformação visível"],
        correta: 1,
        nivel: "facil"
    },
    {
        id: 44,
        pergunta: "O desporto com maior risco de fratura de stress é:",
        opcoes: ["Natação", "Ciclismo", "Corrida", "Golfe"],
        correta: 2,
        nivel: "facil"
    },
    {
        id: 45,
        pergunta: "Uma fratura de stress pode não aparecer em radiografias durante:",
        opcoes: ["1-2 semanas", "2-4 semanas", "1 mês", "Todas as anteriores"],
        correta: 3,
        nivel: "dificil"
    },
    {
        id: 46,
        pergunta: "O tratamento de fratura de stress começa com:",
        opcoes: ["Cirurgia", "Repouso imediato", "Alongamento", "Treino de força"],
        correta: 1,
        nivel: "facil"
    },
    {
        id: 47,
        pergunta: "A recuperação de fratura de stress leva geralmente:",
        opcoes: ["2-4 semanas", "6-8 semanas", "3-6 meses", "1 ano"],
        correta: 2,
        nivel: "medio"
    },
    {
        id: 48,
        pergunta: "Qual é um fator de risco importante para fratura de stress?",
        opcoes: ["Sobrepeso", "Aumento rápido da intensidade", "Ambos", "Idade avançada"],
        correta: 2,
        nivel: "medio"
    },
    {
        id: 49,
        pergunta: "A deficiência de vitamina D aumenta o risco de:",
        opcoes: ["Tendinite", "Fratura de stress", "Entorse", "Nenhuma"],
        correta: 1,
        nivel: "medio"
    },
    {
        id: 50,
        pergunta: "O repouso completo é necessário durante quanto tempo?",
        opcoes: ["3-5 dias", "1-2 semanas", "4-6 semanas", "Depende da fratura"],
        correta: 3,
        nivel: "medio"
    },
    // Perguntas 51-70: Bursite
    {
        id: 51,
        pergunta: "A bursite é a inflamação de:",
        opcoes: ["Um músculo", "Um ligamento", "Uma bolsa sinovial", "Um osso"],
        correta: 2,
        nivel: "facil"
    },
    {
        id: 52,
        pergunta: "Qual é a função da bursa?",
        opcoes: ["Produzir energia", "Amortecer e reduzir fricção", "Transportar sangue", "Armazenar minerais"],
        correta: 1,
        nivel: "facil"
    },
    {
        id: 53,
        pergunta: "A bursite subacromial afeta qual articulação?",
        opcoes: ["Cotovelo", "Ombro", "Joelho", "Tornozelo"],
        correta: 1,
        nivel: "medio"
    },
    {
        id: 54,
        pergunta: "A bursite pode ser causada por:",
        opcoes: ["Pressão contínua", "Movimento repetitivo", "Infeção", "Todas as anteriores"],
        correta: 3,
        nivel: "facil"
    },
    {
        id: 55,
        pergunta: "Um sinal clássico de bursite é:",
        opcoes: ["Dor localizada", "Inchaço", "Calor na zona", "Todas as anteriores"],
        correta: 3,
        nivel: "facil"
    },
    {
        id: 56,
        pergunta: "O primeiro tratamento para bursite é:",
        opcoes: ["Cirurgia", "Repouso e gelo", "Exercício intenso", "Imobilização eterna"],
        correta: 1,
        nivel: "facil"
    },
    {
        id: 57,
        pergunta: "A bursite infetada (séptica) requer:",
        opcoes: ["Repouso", "Antibióticos", "Alongamento", "Nada especial"],
        correta: 1,
        nivel: "dificil"
    },
    {
        id: 58,
        pergunta: "A injeção de corticosteroide é usada quando:",
        opcoes: ["Sempre", "Nunca", "Bursite crónica que não responde a tratamento", "Raramente"],
        correta: 2,
        nivel: "dificil"
    },
    {
        id: 59,
        pergunta: "Quanto tempo leva a recuperação da bursite?",
        opcoes: ["1-2 semanas", "2-6 semanas", "3 meses", "Varia muito"],
        correta: 3,
        nivel: "medio"
    },
    {
        id: 60,
        pergunta: "A bursite do cotovelo também se chama:",
        opcoes: ["Cotovelo de tenista", "Cotovelo de golfista", "Cotovelo de estudante", "Cotovelo de surfista"],
        correta: 2,
        nivel: "medio"
    },
    // Perguntas 61-80: Concussão
    {
        id: 61,
        pergunta: "A concussão é classificada como:",
        opcoes: ["Lesão muscular", "Lesão ligamentar", "Lesão cerebral traumática", "Fratura"],
        correta: 2,
        nivel: "facil"
    },
    {
        id: 62,
        pergunta: "Qual é o sintoma imediato mais comum de concussão?",
        opcoes: ["Paralisia", "Desorientação", "Dormência", "Febre"],
        correta: 1,
        nivel: "facil"
    },
    {
        id: 63,
        pergunta: "A perda de consciência numa concussão dura habitualmente:",
        opcoes: ["Poucos segundos", "Minutos", "Horas", "É raro ocorrer"],
        correta: 3,
        nivel: "medio"
    },
    {
        id: 64,
        pergunta: "Qual desporto tem maior incidência de concussões?",
        opcoes: ["Natação", "Futebol americano", "Dança", "Ioga"],
        correta: 1,
        nivel: "facil"
    },
    {
        id: 65,
        pergunta: "Sintomas tardios de concussão incluem:",
        opcoes: ["Dor de cabeça", "Dificuldade de concentração", "Insónia", "Todas as anteriores"],
        correta: 3,
        nivel: "facil"
    },
    {
        id: 66,
        pergunta: "O protocolo de regresso ao desporto após concussão dura:",
        opcoes: ["1-2 dias", "1 semana", "Gradualmente, mínimo 5-7 dias", "Nenhum tempo específico"],
        correta: 2,
        nivel: "dificil"
    },
    {
        id: 67,
        pergunta: "Uma segunda concussão durante a recuperação pode causar:",
        opcoes: ["Efeito benéfico", "Síndroma do impacto segundário", "Nenhum problema", "Melhoria da performance"],
        correta: 1,
        nivel: "dificil"
    },
    {
        id: 68,
        pergunta: "A avaliação de concussão inclui:",
        opcoes: ["Teste de equilíbrio", "Teste cognitivo", "Avaliação neurológica", "Todas as anteriores"],
        correta: 3,
        nivel: "medio"
    },
    {
        id: 69,
        pergunta: "O repouso mental após concussão significa:",
        opcoes: ["Dormir apenas", "Reduzir estímulos cognitivos", "Não fazer nada", "Meditar"],
        correta: 1,
        nivel: "medio"
    },
    {
        id: 70,
        pergunta: "A RM (ressonância magnética) é útil em concussão porque:",
        opcoes: ["Sempre é necessária", "Identifica lesões estruturais", "Diagnostica concussão", "Nunca é útil"],
        correta: 1,
        nivel: "dificil"
    },
    // Perguntas 71-90: Prevenção geral
    {
        id: 71,
        pergunta: "O alongamento dinâmico deve ser feito:",
        opcoes: ["Antes do treino", "Depois do treino", "Antes e depois", "Apenas em dias alternados"],
        correta: 0,
        nivel: "facil"
    },
    {
        id: 72,
        pergunta: "Quanto tempo deve ter um aquecimento adequado?",
        opcoes: ["2-3 minutos", "5-10 minutos", "15-20 minutos", "30 minutos"],
        correta: 2,
        nivel: "facil"
    },
    {
        id: 73,
        pergunta: "A hidratação ideal durante exercício é:",
        opcoes: ["Só depois do exercício", "Regularmente durante", "Antes apenas", "Não é importante"],
        correta: 1,
        nivel: "facil"
    },
    {
        id: 74,
        pergunta: "O aumento de intensidade deve ser feito em incrementos de:",
        opcoes: ["50% por semana", "100% por semana", "10% por semana", "Sem limite"],
        correta: 2,
        nivel: "medio"
    },
    {
        id: 75,
        pergunta: "Qual é a importância do alongamento estático pós-treino?",
        opcoes: ["Previne dor muscular", "Melhora flexibilidade", "Acelera recuperação", "Todas as anteriores"],
        correta: 3,
        nivel: "facil"
    },
    {
        id: 76,
        pergunta: "A nutrição adequada ajuda a prevenir lesões por:",
        opcoes: ["Fortalecer ossos", "Recuperar músculos", "Ambos", "Nenhum"],
        correta: 2,
        nivel: "facil"
    },
    {
        id: 77,
        pergunta: "O descanso entre treinos é necessário para:",
        opcoes: ["Economizar energia", "Regeneração muscular", "Melhorar performance", "Ambos B e C"],
        correta: 3,
        nivel: "facil"
    },
    {
        id: 78,
        pergunta: "Quanto sono é recomendado para atletas?",
        opcoes: ["4-5 horas", "6-7 horas", "7-9 horas", "10+ horas"],
        correta: 2,
        nivel: "facil"
    },
    {
        id: 79,
        pergunta: "O equilíbrio proprioceptivo melhora com:",
        opcoes: ["Exercícios de estabilidade", "Treino unilateral", "Ambos", "Corrida apenas"],
        correta: 2,
        nivel: "medio"
    },
    {
        id: 80,
        pergunta: "A importância do calçado adequado é:",
        opcoes: ["Conforto", "Suporte e amortecimento", "Estética", "Nenhuma"],
        correta: 1,
        nivel: "facil"
    },
    // Perguntas 81-100: Tópicos específicos
    {
        id: 81,
        pergunta: "O pico de crescimento adolescente aumenta risco de:",
        opcoes: ["Fraturas simples", "Fraturas de stress", "Luxações", "Nenhum risco"],
        correta: 1,
        nivel: "medio"
    },
    {
        id: 82,
        pergunta: "A síndroma da banda iliotibial afeta:",
        opcoes: ["Ombro", "Joelho", "Tornozelo", "Cotovelo"],
        correta: 1,
        nivel: "dificil"
    },
    {
        id: 83,
        pergunta: "O epicondilite lateral é conhecido como:",
        opcoes: ["Cotovelo de tenista", "Cotovelo de golfista", "Cotovelo de jogador", "Cotovelo de atleta"],
        correta: 0,
        nivel: "dificil"
    },
    {
        id: 84,
        pergunta: "A lesão do ligamento cruzado anterior (LCA) ocorre em:",
        opcoes: ["Ombro", "Tornozelo", "Joelho", "Cotovelo"],
        correta: 2,
        nivel: "facil"
    },
    {
        id: 85,
        pergunta: "A lesão do lábio glenoide afeta qual articulação?",
        opcoes: ["Joelho", "Ombro", "Tornozelo", "Pulso"],
        correta: 1,
        nivel: "dificil"
    },
    {
        id: 86,
        pergunta: "O síndroma do túnel cárpico é causado por:",
        opcoes: ["Pressão no nervo", "Inflamação muscular", "Fratura", "Luxação"],
        correta: 0,
        nivel: "medio"
    },
    {
        id: 87,
        pergunta: "A tendinopatia de Aquiles afeta:",
        opcoes: ["Quadricípite", "Tendão de Aquiles", "Plantaris", "Sóleo apenas"],
        correta: 1,
        nivel: "facil"
    },
    {
        id: 88,
        pergunta: "O síndroma do impacto subacromial afeta:",
        opcoes: ["Quadril", "Ombro", "Joelho", "Cotovelo"],
        correta: 1,
        nivel: "dificil"
    },
    {
        id: 89,
        pergunta: "A condromalácia patelar causa:",
        opcoes: ["Dor no joelho", "Dor no ombro", "Dor no tornozelo", "Dor no cotovelo"],
        correta: 0,
        nivel: "medio"
    },
    {
        id: 90,
        pergunta: "A metatarsalgia afeta:",
        opcoes: ["Mão", "Pé", "Ombro", "Coluna"],
        correta: 1,
        nivel: "facil"
    },
    {
        id: 91,
        pergunta: "A fascite plantar é tratada com:",
        opcoes: ["Imobilização", "Alongamento", "Ortóteses", "Todas as anteriores"],
        correta: 3,
        nivel: "medio"
    },
    {
        id: 92,
        pergunta: "O síndroma do piriforme causa:",
        opcoes: ["Dor no ombro", "Dor no quadril/glúteo", "Dor no joelho", "Dor no pescoço"],
        correta: 1,
        nivel: "dificil"
    },
    {
        id: 93,
        pergunta: "O alongamento de Ober é útil para:",
        opcoes: ["Ombro", "Anca", "Tornozelo", "Pulso"],
        correta: 1,
        nivel: "dificil"
    },
    {
        id: 94,
        pergunta: "A reabilitação deve incluir:",
        opcoes: ["Mobilidade", "Força", "Propriocepção", "Todas as anteriores"],
        correta: 3,
        nivel: "facil"
    },
    {
        id: 95,
        pergunta: "O crioterapia é mais eficaz nos primeiros:",
        opcoes: ["2-3 horas", "6-12 horas", "24 horas", "3 dias"],
        correta: 1,
        nivel: "medio"
    },
    {
        id: 96,
        pergunta: "O método de Kinesio Taping é usado para:",
        opcoes: ["Aumentar flexibilidade", "Suportar e propioceção", "Aumentar força", "Reduzir gordura"],
        correta: 1,
        nivel: "medio"
    },
    {
        id: 97,
        pergunta: "A terapia com ondas de choque é indicada para:",
        opcoes: ["Tendinopatia crónica", "Fratura aguda", "Entorse", "Concussão"],
        correta: 0,
        nivel: "dificil"
    },
    {
        id: 98,
        pergunta: "A electroestimulação muscular é usada para:",
        opcoes: ["Apenas conforto", "Ativação muscular", "Circulação", "Ambos B e C"],
        correta: 3,
        nivel: "dificil"
    },
    {
        id: 99,
        pergunta: "A fisioterapia precoce após lesão:",
        opcoes: ["Deve ser evitada", "Melhora recuperação", "Causa mais lesão", "É ineficaz"],
        correta: 1,
        nivel: "facil"
    },
    {
        id: 100,
        pergunta: "O fator mais importante na prevenção de lesões é:",
        opcoes: ["Treino adequado e progressivo", "Equipamento caro", "Talento natural", "Ganho muscular rápido"],
        correta: 0,
        nivel: "facil"
    }
];


// --- FUNÇÃO PARA EMBARALHAR ---
function embaralharArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// --- ELEMENTOS DO DOM ---
const perguntaEl = document.getElementById('pergunta');
const opcoesEl = document.getElementById('opcoes');
const btnNext = document.getElementById('btn-next');
const btnStart = document.getElementById('btn-start');
const btnRestart = document.getElementById('btn-restart');
const resultadoEl = document.getElementById('resultado');
const gifResultado = document.getElementById('gif-resultado');
const progressBar = document.getElementById('progress-bar');

// --- VARIÁVEIS DE ESTADO ---
let indiceAtual = 0;
let pontuacao = 0;
let bloqueado = false;
let perguntasSelecionadas = [];

// --- FUNÇÕES ---
function atualizarProgresso() {
    const progresso = (indiceAtual / perguntasSelecionadas.length) * 100;
    progressBar.style.width = progresso + "%";
}

function mostrarPergunta() {
    const perguntaAtual = perguntasSelecionadas[indiceAtual];

    perguntaEl.textContent = perguntaAtual.pergunta;
    opcoesEl.innerHTML = '';
    resultadoEl.textContent = '';
    bloqueado = false;

    atualizarProgresso();

    perguntaAtual.opcoes.forEach((opcao, index) => {
        const btn = document.createElement('button');
        btn.classList.add('opcao');
        btn.textContent = opcao;

        btn.addEventListener('click', () => {
            if (bloqueado) return;
            bloqueado = true;

            if (index === perguntaAtual.correta) {
                resultadoEl.textContent = "Resposta correta!";
                resultadoEl.style.color = "green";
                pontuacao++;
            } else {
                resultadoEl.textContent = "Resposta incorreta!";
                resultadoEl.style.color = "red";
            }

            btnNext.style.display = "block";
            // atualizar barra de progresso para mostrar pergunta concluída
            progressBar.style.width = ((indiceAtual + 1) / perguntasSelecionadas.length) * 100 + "%";
        });

        opcoesEl.appendChild(btn);
    });

    btnNext.style.display = "none";
}

// --- EVENTOS ---
btnStart.addEventListener('click', () => {
    indiceAtual = 0;
    pontuacao = 0;

    // Embaralhar todas as 100 perguntas e selecionar 10
    let perguntasEmbaralhas = embaralharArray([...quizData]);
    perguntasSelecionadas = perguntasEmbaralhas.slice(0, 10);

    btnStart.style.display = "none";
    btnRestart.style.display = "none";
    resultadoEl.textContent = "";
    gifResultado.style.display = "none";
    progressBar.style.width = "0%";

    mostrarPergunta();
});

btnNext.addEventListener('click', () => {
    indiceAtual++;

    if (indiceAtual < perguntasSelecionadas.length) {
        mostrarPergunta();
    } else {
        progressBar.style.width = "100%";
        perguntaEl.textContent = "Quiz concluído!";
        opcoesEl.innerHTML = "";
        btnNext.style.display = "none";
        btnRestart.style.display = "block";
        resultadoEl.textContent = `Pontuação final: ${pontuacao} / ${perguntasSelecionadas.length}`;
        mostrarGifResultado(pontuacao);
    }
});

btnRestart.addEventListener('click', () => {
    indiceAtual = 0;
    pontuacao = 0;
    btnRestart.style.display = "none";
    btnStart.style.display = "block";
    perguntaEl.textContent = "Clique em começar!";
    opcoesEl.innerHTML = "";
    resultadoEl.textContent = "";
    gifResultado.style.display = "none";
    progressBar.style.width = "0%";
});
