/**
 * AMBTO — Banco de Notícias
 * ============================================================
 * Para publicar uma nova notícia, adicione um objeto ao TOPO
 * deste array. O site renderizará automaticamente os cards,
 * do mais recente para o mais antigo.
 *
 * Campos:
 *   titulo   : string  — Título da notícia
 *   data     : string  — Formato AAAA-MM-DD (ex: "2026-05-01")
 *   resumo   : string  — Texto breve para o card
 *   imagem   : string  — Caminho da imagem (ou "" para placeholder)
 *   legenda  : string  — Legenda da foto exibida no destaque (opcional)
 *   link     : string  — URL completa se notícia tiver página própria; caso contrário ""
 *   destaque : boolean — true = notícia em destaque no topo da página
 */

const AMBTO_NOTICIAS = [
  {
    titulo: "Naturatins define regras para dispensa de licenciamento em intervenções de baixo impacto em APP",
    data: "2026-12-30",
    resumo: "O Naturatins publicou a Instrução Normativa nº 16/2026, que regulamenta a emissão automática, pelo SIGAM, da dispensa de licenciamento para intervenções pontuais de baixo impacto em APP. Veja o que pode ser declarado, o que fica de fora e quais documentos são exigidos.",
    imagem: "assets/images/noticias/naturatins-ddla-app.jpg",
    legenda: "Ilustração esquemática, sem escala: AMBTO",
    link: "noticias/naturatins-ddla-app-2026.html",
    destaque: true
  },
  {
    titulo: "AMBTO define conselheiros para representação junto ao Crea-TO para o triênio 2027-2029",
    data: "2026-12-17",
    resumo: "Os engenheiros ambientais Cláudio André da Costa Macedo (titular) e Itamar Xavier da Silva (suplente) foram eleitos por aclamação para representar a AMBTO no Plenário do Crea-TO no triênio 2027-2029. A Comissão Eleitoral Especial homologou a chapa, única inscrita, e o resultado em 17 de dezembro de 2026.",
    imagem: "assets/images/noticias/conselheiros-ambto-crea-to-2027-2029.jpg",
    legenda: "Conselheiros eleitos da AMBTO junto ao Crea-TO para o triênio 2027-2029",
    link: "noticias/ambto-define-conselheiros-crea-to-2027-2029.html",
    destaque: false
  },
  {
    titulo: "A fila do CAR no Tocantins: 59.796 cadastros aguardam análise, e 30.508 esperam a resposta dos proprietários",
    data: "2026-12-14",
    resumo: "O governador eleito falou em 15 mil CARs represados no Naturatins. A AMBTO foi às bases oficiais do SICAR e do Serviço Florestal Brasileiro: a fila é bem maior, a análise saltou em novembro de 2026, e 7 em cada 10 cadastros analisados voltaram ao proprietário com pendência. Veja os números mês a mês, por município e o prazo para responder.",
    imagem: "assets/images/noticias/fila-do-car-tocantins.jpg?v=2",
    legenda: "Gráfico: AMBTO, com dados do SICAR e do Painel da Regularização Ambiental (SFB)",
    link: "noticias/fila-do-car-tocantins-2026.html",
    destaque: false
  },
  {
    titulo: "Conheça Gutierres Torquato, indicado para a presidência do Naturatins a partir de 2027",
    data: "2026-12-13",
    resumo: "O deputado estadual Gutierres Torquato foi anunciado pelo governador eleito Vicentinho Júnior para presidir o Naturatins a partir de 2027. A AMBTO levantou a trajetória dele e as 446 matérias que apresentou na Assembleia Legislativa, com destaque para as propostas sobre meio ambiente e licenciamento.",
    imagem: "assets/images/noticias/gutierres-torquato-naturatins.jpg",
    legenda: "Foto: reprodução/Jornal Opção",
    posicaoImagem: "top",
    link: "noticias/gutierres-torquato-perfil-naturatins-2027.html",
    destaque: false
  },
  {
    titulo: "Atualização da Lei da Engenharia avança no Senado e aguarda votação no Plenário",
    data: "2026-12-11",
    resumo: "O PL nº 1.024/2020, que atualiza a Lei nº 5.194/1966, passou pelas comissões do Senado e aguarda votação no Plenário. O texto reduz a multa da anuidade em atraso, fixa prazos para registro no Crea e altera a composição do Confea. Senadores podem apresentar emendas até 16 de dezembro.",
    imagem: "assets/images/noticias/pl-1024-congresso.jpg",
    legenda: "Imagem ilustrativa",
    link: "noticias/pl-1024-2020-lei-engenharia-senado.html",
    destaque: false
  },
  {
    titulo: "Presidente da AMBTO apresenta Geoportal sobre Queimadas ao Conselho Municipal de Meio Ambiente de Palmas",
    data: "2026-12-10",
    resumo: "O presidente da AMBTO, eng. ambiental Tiago Sodré, apresentou nesta quinta-feira (10) o Geoportal sobre Queimadas em Palmas na reunião ordinária do Conselho Municipal de Meio Ambiente. Gratuita e aberta ao público, a ferramenta reúne 41 anos de dados de satélite (1985 a 2025) e mostra que 76,7% do território do município já queimou ao menos uma vez no período. O objetivo é contribuir com o planejamento, a prevenção e a fiscalização das queimadas na capital. <a href='https://my-project-01-465216.projects.earthengine.app/view/queimadas-palmas1985-2025' target='_blank' rel='noopener' style='color:var(--verde);font-weight:700;text-decoration:underline'>Acesse o Geoportal</a>.",
    imagem: "assets/images/noticias/apresentacao-geoportal-AMBTO_queimadas.jpg",
    legenda: "Geoportal sobre Queimadas em Palmas (1985-2025), apresentado ao Conselho Municipal de Meio Ambiente",
    link: "noticias/webgis-queimadas-palmas-1985-2025.html",
    destaque: false
  },
  {
    titulo: "Comissão Eleitoral publica normas da eleição de conselheiro da AMBTO no CREA-TO para o triênio 2027-2029",
    data: "2026-12-04",
    resumo: "A Comissão Eleitoral Especial publicou a Resolução CEE/AMBTO nº 01/2026, com as normas da eleição do conselheiro da AMBTO no CREA-TO para o triênio 2027-2029. A votação será em 18 de dezembro de 2026, das 12h às 18h, na Plêiade Agro, em Palmas. As chapas podem se inscrever até as 23h59 de 15/12, pelo e-mail cee.ambto@gmail.com.",
    imagem: "assets/images/noticias/normas-eleicao-conselheiro-crea-to-2027-2029.jpg",
    legenda: "Comissão Eleitoral publica normas para a eleição dos representantes da AMBTO no Plenário do CREA-TO — triênio 2027-2029",
    link: "noticias/resolucao-cee-normas-eleicao-conselheiro-crea-to-2027-2029.html",
    destaque: false
  },
  {
    titulo: "CEZEE aprova por unanimidade nova proposta do Zoneamento Ecológico-Econômico do Tocantins",
    data: "2026-11-23",
    resumo: "A Comissão Estadual de Zoneamento Ecológico-Econômico (CEZEE) aprovou por unanimidade a nova proposta do ZEE do Tocantins, construída em consenso entre o setor produtivo, a sociedade civil e o poder público. A AMBTO acompanhou a reunião. O texto segue agora para o Coema.",
    imagem: "assets/images/noticias/cezee-zee-tocantins-reuniao.jpg",
    legenda: "Membros da CEZEE votam a nova proposta do ZEE do Tocantins na 18ª Reunião Ordinária, na Seplan, em Palmas. Foto: Eng. Rodrigo Ribeiro.",
    link: "noticias/cezee-aprova-proposta-zee-tocantins-2026.html",
    destaque: false
  },
  {
    titulo: "AMBTO convoca Assembleia Geral Extraordinária para compor a Comissão Eleitoral e indicar representantes para o Plenário do CREA-TO",
    data: "2026-11-19",
    resumo: "A AMBTO convoca todos os seus associados para uma Assembleia Geral Extraordinária, a ser realizada em 26 de novembro de 2026, das 19h às 20h, na modalidade online, por videoconferência. A pauta será a composição da Comissão Eleitoral e a aprovação do regimento eleitoral para a eleição dos representantes da entidade junto ao plenário do CREA-TO no triênio 2027-2029. O link de acesso será divulgado no site e no Instagram da AMBTO.",
    imagem: "assets/images/noticias/edital-convocacao-ago-eleicoes-crea-to-2026.png",
    legenda: "Edital de Convocação da Assembleia Geral Extraordinária da AMBTO — 26/11/2026, das 19h às 20h, online",
    link: "noticias/convocacao-assembleia-eleicoes-crea-to-2026.html",
    destaque: false
  },
  {
    titulo: "Seca atinge 100% do território do Tocantins, segundo a ANA, e Governo do Estado reconhece impactos das adversidades climáticas por decreto",
    data: "2026-10-21",
    resumo: "O Monitor de Secas da ANA aponta seca em 100% do território do Tocantins em setembro de 2026. O Governo do Estado editou o Decreto nº 7.251/2026, que reconhece os impactos sociais e econômicos das sucessivas adversidades climáticas e define as atribuições dos órgãos de apoio às comunidades e aos setores produtivos. Em Paraíso do Tocantins, a crise de abastecimento levou o município a decretar emergência por 180 dias.",
    imagem: "assets/images/noticias/secas-tocantins.jpg",
    legenda: "Infográfico da AMBTO com dados do Monitor de Secas da ANA: seca atinge 100% do território do Tocantins",
    link: "noticias/seca-tocantins-decreto-7251-2026.html",
    destaque: false
  },
  {
    titulo: "Prefeitura apresenta à Câmara o cronograma de revisão do Plano Diretor de Palmas; projeto deve chegar ao Legislativo em agosto de 2027",
    data: "2026-10-14",
    resumo: "A Sempdu apresentou à Câmara Municipal o cronograma da Revisão Participativa do Plano Diretor de Palmas, que vai atualizar a Lei Complementar nº 400/2018. O projeto de lei deve chegar ao Legislativo em agosto de 2027. A AMBTO defende a participação ativa dos engenheiros e engenheiras ambientais no processo para corrigir problemas da lei atual, como a faixa de APP do Lago de Palmas, que não conversa com o Código Florestal, e as áreas do SISMIV sem delimitação clara.",
    imagem: "assets/images/noticias/revisao-plano-diretor-palmas-2026.jpg",
    legenda: "Apresentação do cronograma de revisão do Plano Diretor na Câmara Municipal de Palmas. Foto: Prefeitura de Palmas",
    link: "noticias/revisao-plano-diretor-palmas-cronograma-2026.html",
    destaque: false
  },
  {
    titulo: "Webgis desenvolvido mapeia 41 anos de queimadas em Palmas com dados de satélite",
    data: "2026-09-27",
    resumo: "Ferramenta gratuita, desenvolvida pelo presidente da AMBTO, eng. ambiental Tiago Sodré, reúne quatro décadas de mapeamento do fogo no município — de 1985 a 2025 — e mostra onde, quando, com que frequência e intensidade as queimadas ocorreram, e como a vegetação se recupera. Construído no Google Earth Engine, o aplicativo é uma contribuição técnica voluntária à gestão ambiental de Palmas.",
    imagem: "assets/images/noticias/webgis-queimadas-palmas-capa.png",
    legenda: "Webgis de Queimadas em Palmas (1985-2025) — quatro décadas de análise do fogo por satélite",
    link: "noticias/webgis-queimadas-palmas-1985-2025.html",
    destaque: false
  },
  {
    titulo: "Representantes da AMBTO tomam posse no Conselho Gestor da APA Serra do Lajeado",
    data: "2026-08-07",
    resumo: "Representantes da AMBTO participaram da cerimônia de posse dos membros do Conselho Gestor da Área de Proteção Ambiental (APA) Serra do Lajeado. A entidade é representada pelos engenheiros ambientais Rodrigo Martins Ribeiro (titular) e Cláudio André Costa Macedo (suplente). A participação reforça o compromisso da entidade com a gestão participativa das unidades de conservação, contribuindo tecnicamente para o fortalecimento das políticas públicas de proteção ambiental e uso sustentável dos recursos naturais no Tocantins.",
    imagem: "assets/images/noticias/posse-ambto-conselho-gestor-apa-serra-lajeado-2026.jpg",
    posicaoImagem: "top",
    legenda: "",
    link: "noticias/posse-ambto-conselho-gestor-apa-serra-lajeado-2026.html",
    destaque: false
  },
  {
    titulo: "Com R$ 56 milhões do Fundo Amazônia, contrato firmado entre o Governo do Tocantins e o BNDES promete agilizar a análise no CAR e aprimorar o monitoramento por satélite no Estado",
    data: "2026-08-05",
    resumo: "O Estado do Tocantins assinou Contrato de Colaboração Financeira Não Reembolsável com o BNDES, captando mais de R$ 56 milhões do Fundo Amazônia para o Projeto de Fortalecimento da Gestão Ambiental (SustenTO). Os recursos finançarão modernização do CAR, criação do Cigma (Centro de Inteligência Geográfica), monitoramento por satélite e equipamentos para brigadas do Naturatins no combate a incêndios florestais.",
    imagem: "assets/images/noticias/fundo-amazonia-bndes-governodotocantins-recursos.png",
    legenda: "",
    link: "noticias/tocantins-sustenTO-fundo-amazonia-56-milhoes-2026.html",
    destaque: false
  },
  {
    titulo: "845 mil proprietários rurais são notificados pelo Ministério da Gestão e da Inovação em Serviços Públicos para realizarem a validação das informações do Cadastro Ambiental Rural",
    data: "2026-08-04",
    resumo: "O Ministério da Gestão e da Inovação em Serviços Públicos (MGI) enviou mais de 845 mil notificações a proprietários rurais para completar a validação do Cadastro Ambiental Rural (CAR), com aproximadamente 500 mil precisando apenas confirmar concordância com as análises já realizadas. A conclusão é essencial para regularização ambiental e acesso a crédito agrícola.",
    imagem: "assets/images/noticias/validacao-car-mgi-notificacoes.png",
    legenda: "CAR em validação — MGI envia notificações para proprietários rurais",
    link: "noticias/mgi-validacao-car-cadastro-ambiental-rural-2026.html",
    destaque: false
  },
  {
    titulo: "IBAMA cria Sistema Prisma para consulta de indicadores ambientais de imóveis rurais",
    data: "2026-08-04",
    resumo: "O IBAMA instituiu, pela Portaria nº 151/2026, o Sistema Prisma, plataforma que consolida e cruza dados do Cadastro Ambiental Rural (CAR) com outras bases públicas para apoiar a análise de indicadores de integridade e conformidade ambiental de imóveis rurais em todo o país.",
    imagem: "assets/images/noticias/ibama-sistema-prisma-2026.png",
    legenda: "Sistema Prisma, do IBAMA — consulta de indicadores de integridade ambiental de imóveis rurais",
    link: "noticias/ibama-sistema-prisma-2026.html",
    destaque: false
  },
  {
    titulo: "Audiência pública em Araguaína abre a elaboração do Plano de Manejo da APA das Nascentes",
    data: "2026-07-31",
    resumo: "A primeira audiência pública do Plano de Manejo da APA das Nascentes de Araguaína acontece em 11 de agosto, às 8h, no auditório do Sebrae. Fruto de convênio entre Naturatins, Prefeitura de Araguaína e IAC/UFT, o processo prevê 480 dias de trabalho, três rodadas de audiências e oficinas comunitárias nos três municípios da unidade. Acesse o Plano de Trabalho e o Plano de Comunicação e conheça o site exclusivo do projeto.",
    imagem: "assets/images/noticias/apa-nascentes-araguaina-plano-manejo.jpg",
    legenda: "APA das Nascentes de Araguaína, em área de transição entre o Cerrado e a Amazônia — Foto: Benilson Sousa/Governo do Tocantins",
    link: "noticias/apa-nascentes-araguaina-plano-manejo-audiencia.html",
    destaque: false
  },
  {
    titulo: "Justiça determina recuperação de mais de 600 hectares de Cerrado desmatados irregularmente em Palmas",
    data: "2026-07-29",
    resumo: "Decisão judicial, em Ação Civil Pública movida pelo Ministério Público do Tocantins (MPTO), condena proprietário rural a recuperar integralmente mais de 600 hectares de Cerrado desmatados irregularmente na região de Palmas e a indenizar em 674 salários mínimos. O caso reforça que a compensação de Reserva Legal não pode viabilizar novos desmatamentos após o marco temporal do Código Florestal.",
    imagem: "assets/images/noticias/fazenda-desmatada-palmas-600ha.jpg",
    legenda: "Área de Cerrado desmatada irregularmente em propriedade rural de Palmas (TO)",
    link: "noticias/justica-recuperacao-600ha-cerrado-palmas.html",
    destaque: false
  },
  {
    titulo: "Palmas regulamenta Programa Bolsa Catador com incentivo de R$ 1 mil mensal",
    data: "2026-07-25",
    resumo: "A Prefeitura de Palmas publicou o Decreto nº 2.960/2026, regulamentando o Programa Bolsa Catador e abrindo caminho para seleção de até 70 catadores de materiais recicláveis. O incentivo mensal é de R$ 1.000,00, pago via cartão corporativo, destinado a profissionais em situação de vulnerabilidade social.",
    imagem: "assets/images/noticias/programa-bolsa-catador-palmas.jpg",
    legenda: "Programa Bolsa Catador — Palmas (TO)",
    link: "noticias/palmas-regulamenta-programa-bolsa-catador.html",
    destaque: false
  },
  {
    titulo: "Tocantins lidera em barragens no Norte, mas fiscalização opera com 5 de 20 técnicos recomendados",
    data: "2026-07-18",
    resumo: "O Relatório de Segurança de Barragens 2026, da ANA, revela que o Tocantins concentra 1.195 barragens cadastradas no SNISB — cerca de 39% de toda a Região Norte — mas o Naturatins conta com apenas 5 técnicos em dedicação exclusiva, quando o recomendado para esse volume é de 20.",
    imagem: "assets/images/noticias/barragens-naturatins-2026.jpeg",
    legenda: "Barragem no Tocantins — estado lidera o número de barragens cadastradas na Região Norte",
    link: "noticias/naturatins-barragens-risco-plano-inspeccoes-2026.html",
    destaque: false
  },
  {
    titulo: "Amazônia reduz desmatamento para menor nível em uma década, mas Tocantins segue como segundo maior deforestador do Cerrado no 1º semestre",
    data: "2026-07-18",
    resumo: "A Amazônia registrou a menor área com sinais de desmatamento detectados por satélite em uma década no primeiro semestre de 2026, com redução de 38% ante 2025, segundo o Inpe/Deter. Porém, o contraste se evidencia em biomas regionais: Tocantins concentra a segunda maior área sob alerta de desmatamento no Cerrado no mesmo período, com 825 km², atrás apenas de Maranhão.",
    imagem: "assets/images/noticias/area-desmatada-de-cerrado-no-tocantins.jpg",
    legenda: "Desmatamento no Cerrado: Tocantins registra alertas proporcionais durante o primeiro semestre de 2026 — Fonte: Inpe/Deter",
    link: "noticias/desmatamento-amazonia-cerrado-tocantins-1s-2026.html",
    destaque: false
  },
  {
    titulo: "Naturatins divulga entidades habilitadas para Conselho Gestor da APA Serra do Lajeado",
    data: "2026-07-10",
    resumo: "O Instituto Natureza do Tocantins (Naturatins) divulgou, no Diário Oficial do Estado, a relação final das entidades habilitadas para integrar o Conselho Gestor da Área de Proteção Ambiental (APA) Serra do Lajeado, no biênio 2026/2028. A AMBTO foi habilitada entre as entidades da sociedade civil. O conselho reunirá representantes de órgãos públicos e organizações sociais para fortalecer a gestão participativa da unidade de conservação, promovendo ações de preservação ambiental e uso sustentável dos recursos naturais na região.",
    imagem: "assets/images/noticias/apa-serra-lajeado.jpg",
    legenda: "Área de Proteção Ambiental (APA) Serra do Lajeado, no Tocantins",
    link: "",
    destaque: false
  },
  {
    titulo: "Ministério Público do Tocantins processa BRK Ambiental por poluição do ar na ETE Norte de Palmas",
    data: "2026-07-10",
    resumo: "O Ministério Público do Tocantins (MPTO) ajuizou ação judicial contra a BRK Ambiental por emissão de sulfeto de hidrogênio (H₂S) até 10 vezes acima do limite permitido na Estação de Tratamento de Esgoto (ETE) Norte em Palmas. A ação pede R$ 1 milhão de indenização por danos morais coletivos e medidas urgentes.",
    imagem: "assets/images/noticias/etenorte-brk-ambiental.jpg",
    legenda: "Estação de Tratamento de Esgoto (ETE) Norte, em Palmas - Fonte: BRK Ambiental",
    link: "noticias/acao-mpto-brk-etenorte-palmas-2026.html",
    destaque: false
  },
  {
    titulo: "Governo publica lei que atualiza o licenciamento ambiental no Tocantins",
    data: "2026-07-03",
    resumo: "O Governo do Tocantins publicou a Lei nº 5.062/2026, que moderniza o licenciamento ambiental estadual e o alinha à Lei Federal nº 15.190/2025. A nova norma cria a Licença Ambiental Única (LAU), o Licenciamento por Adesão e Compromisso (LAC) e a Licença de Operação Corretiva (LOC), simplifica procedimentos e amplia o campo de atuação dos engenheiros ambientais no Estado.",
    imagem: "assets/images/noticias/licenciamento-ambiental-to.png",
    legenda: "Nova lei moderniza o licenciamento ambiental no Tocantins — Foto: Governo do Tocantins/Naturatins",
    link: "noticias/nova-lei-licenciamento-ambiental-tocantins-2026.html",
    destaque: false
  },
  {
    titulo: "AMBTO lança guia técnico sobre o Programa Estadual de Conversão de Multas Ambientais",
    data: "2026-06-30",
    resumo: "A AMBTO disponibiliza gratuitamente o Guia Técnico do PCMA — material exclusivo que explica como funciona o Programa Estadual de Conversão de Multas Ambientais, quais os requisitos técnicos, prazos, modalidades e descontos previstos no Decreto nº 7.184/2026. Baixe o PDF e o infográfico.",
    imagem: "assets/images/noticias/guia-ambto-pcma.png",
    legenda: "Guia Técnico do PCMA produzido pela AMBTO",
    link: "noticias/guia-tecnico-pcma-ambto.html",
    destaque: false
  },
  {
    titulo: "Com apoio da AMBTO, 2º Fórum Estadual de Regularização Ambiental é realizado em Palmas",
    data: "2026-06-25",
    resumo: "A segunda edição do Fórum Estadual de Regularização Ambiental reuniu profissionais, consultores e representantes do setor produtivo no auditório do Palácio Araguaia, em Palmas. O evento, organizado pelo Naturatins, AMBTO e ASCAM-TO, debateu os desdobramentos da 1ª edição e apresentou três novas Instruções Normativas do Naturatins sobre licenciamento e autorizações ambientais.",
    imagem: "assets/images/noticias/2forum-regularizacao-ambiental.jpeg",
    legenda: "2º Fórum Estadual de Regularização Ambiental realizado no Auditório do Palácio Araguaia, em Palmas (TO)",
    link: "noticias/forum-regularizacao-ambiental-2ed-2026.html",
    destaque: false
  },
  {
    titulo: "Decreto nº 7.184/2026 institui o PCMA e abre nova frente de atuação para engenheiros ambientais no Tocantins",
    data: "2026-06-29",
    resumo: "O Governo do Tocantins publicou o Decreto nº 7.184/2026, regulamentando a Lei nº 1.325/2002 e instituindo o Programa Estadual de Conversão de Multas Ambientais (PCMA). O mecanismo permite converter multas ambientais simples em bens ou serviços para recuperação ambiental, com descontos de até 60%. A elaboração de projetos na modalidade direta exige responsável técnico com CTF e ART — abrindo importante frente de atuação para o engenheiro ambiental. A AMBTO preparou materiais exclusivos sobre o tema.",
    imagem: "assets/images/noticias/decreto-pcma-7184-2026.jpg",
    legenda: "Decreto Estadual nº 7.184/2026 regulamenta a conversão de multas ambientais no Tocantins",
    link: "noticias/decreto-pcma-7184-2026.html",
    destaque: false
  },
  {
    titulo: "AMBTO e ASCAM articulam realização da segunda edição do Fórum de Regularização Ambiental junto ao Governo do Estado",
    data: "2026-05-27",
    resumo: "A AMBTO, juntamente com a ASCAM - Associação dos Consultores Ambientais do Tocantins, está articulando junto ao Governo do Estado a realização da segunda edição do Fórum Estadual de Regularização Ambiental. O intuito da AMBTO é promover o alinhamento e a atualização técnica entre profissionais e as instituições responsáveis pela gestão ambiental do Estado, especialmente o Naturatins, diante de um cenário de constantes atualizações normativas, procedimentais e operacionais que vêm sendo implementadas, assim como promover o debate técnico regional frente às diversas discussões nacionais relacionadas às mudanças no licenciamento ambiental. A primeira edição do evento foi considerada um sucesso de público. Embora o Naturatins já tenha sinalizado interesse em colaborar com sua realização, o evento ainda não tem data definida para acontecer.",
    imagem: "assets/images/noticias/forum-regularizacao-ambiental-1ed.jpg",
    legenda: "Registro da primeira edição do evento realizado no Auditório do Palácio Araguaia em 4 de abril de 2025 - Foto: Aldemar Ribeiro/Governo do Tocantins",
    link: "",
    destaque: false
  },
  {
    titulo: "AMBTO completa 25 anos com lançamento do Programa +AMBTO",
    data: "2025-05-31",
    resumo: "No dia 31 de maio de 2025, a Associação dos Engenheiros Ambientais do Estado do Tocantins completou 25 anos de história, promovendo uma feijoada para reunir associados, amigos e demais convidados para celebrar a data. O evento foi realizado na sede da AEATO - Associação dos Engenheiros Agrônomos do Tocantins e reuniu cerca de 170 pessoas, entre associados, familiares e amigos. Durante o evento, o presidente Tiago Sodré também anunciou o lançamento oficial do Programa de Benefícios +AMBTO, que visa conceder benefícios exclusivos para os associados adimplentes nos mais diversos segmentos, reunindo 11 parceiros.",
    imagem: "assets/images/noticias/destaque-25anos-ambto.jpg",
    link: "",
    destaque: false
  },
  {
    titulo: "Novos parceiros no Programa +AMBTO",
    data: "2025-06-02",
    resumo: "O Programa +AMBTO conta agora com 11 estabelecimentos conveniados em Palmas, abrangendo categorias como alimentação, saúde, educação, automotivo, marketing digital e finanças.",
    imagem: "assets/images/noticias/destaque-programa-ambto.jpg",
    link: "programa.html",
    destaque: false
  },
];
