// Todo o texto institucional do site fica aqui, para facilitar ajustes.
// Fonte: perfil @gleicebatistaadvogada no Instagram (bio, destaques e legendas).
// Itens marcados com [PREENCHER] ainda precisam ser confirmados pela Dra. Gleice.
// Campos vazios ("") simplesmente não aparecem no site.

export const office = {
  name: "Gleice Batista",
  title: "Advocacia",
  tagline: "Advogada Trabalhista, do Consumidor e Previdenciária",
  oab: "OAB/RJ 215.065", // [PREENCHER] ex.: "OAB/RJ 000.000" (exigido pelo Provimento 205/2021)
  phoneDisplay: "(21) 98196-5280",
  whatsapp: import.meta.env.VITE_WHATSAPP || "5521981965280",
  email: "", // [PREENCHER]
  address: "", // [PREENCHER] se houver atendimento presencial em endereço fixo
  city: "Rio de Janeiro, RJ", // [PREENCHER] confirmar (deduzido do DDD 21)
  hours: "Segunda a sexta, das 9h às 18h", // [PREENCHER] confirmar
  instagram: "https://www.instagram.com/gleicebatistaadvogada/",
  instagramHandle: "@gleicebatistaadvogada",
  threads: "https://www.threads.com/@gleicebatistaadvogada",
  linkedin: "https://www.linkedin.com/in/gleice-batista-75801067/",
  photo: "/gleice.jpg", // coloque a foto em client/public/gleice.jpg
}

export const whatsappLink = (text = "Olá, Dra. Gleice. Gostaria de conversar sobre o meu caso.") =>
  `https://wa.me/${office.whatsapp}?text=${encodeURIComponent(text)}`

export const areas = [
  {
    id: "trabalhista",
    name: "Direito do Trabalho",
    short: "Trabalhista",
    cta: "Quero orientação trabalhista",
    trigger: "Minha questão é com o trabalho ou com a empresa",
    summary:
      "Pedido de demissão, FGTS que não foi depositado, contrato como PJ que na prática é emprego. Muita gente abre mão de direitos por não saber que eles existem. Meu papel é mostrar o que você tem a receber e como cobrar.",
    services: [
      { title: "Rescisão e verbas", text: "Conferência do que foi pago na demissão, com ou sem justa causa, e no pedido de demissão." },
      { title: "FGTS", text: "Atraso ou ausência de depósitos, multa de 40% e situações em que é possível sacar o saldo." },
      { title: "Pejotização", text: "Você virou PJ, mas continua cumprindo horário e recebendo ordens? Isso pode ser vínculo de emprego." },
      { title: "Jornada e horas extras", text: "Horas extras não pagas, intervalos suprimidos e cobranças pelo WhatsApp fora do expediente." },
      { title: "Estabilidade", text: "Gestante, acidentado, quem está em tratamento de saúde: quando a empresa não pode demitir." },
      { title: "Assédio no trabalho", text: "Pressão, humilhação e até ordens sobre em quem votar. O empregador não pode ultrapassar esses limites." },
    ],
    situations: ["Pedi demissão. Tenho direito ao FGTS?", "Meu chefe me cobra no WhatsApp depois do horário", "Sou PJ, mas trabalho como qualquer funcionário"],
  },
  {
    id: "consumidor",
    name: "Direito do Consumidor",
    short: "Consumidor",
    cta: "Quero orientação como consumidor",
    trigger: "Tive problema com uma empresa, banco, loja ou serviço",
    summary:
      "Empréstimo que você nunca contratou, produto com defeito que a loja não resolve, cobrança abusiva. O Código de Defesa do Consumidor protege você, e a empresa tem obrigação de resolver.",
    services: [
      { title: "Empréstimos não contratados", text: "Consignado ou crédito que caiu na sua conta sem pedido. Você não precisa arcar com essa dívida." },
      { title: "Produto com defeito", text: "Se o problema não é resolvido em 30 dias, você escolhe: troca, dinheiro de volta ou abatimento." },
      { title: "Bancos e cobranças", text: "Descontos indevidos, juros abusivos, negativação sem motivo e tarifas que você não autorizou." },
      { title: "Golpes e fraudes", text: "PIX, boletos e perfis falsos. O que fazer logo depois do golpe e quando o banco responde pelo prejuízo." },
      { title: "Estacionamentos", text: "Mesmo com aviso em contrário, o estacionamento responde por furtos e danos ao veículo (Súmula 130 do STJ)." },
      { title: "Preços e práticas abusivas", text: "Cobrança diferente por gênero, como a “taxa rosa” proibida no RJ, venda casada e propaganda enganosa." },
    ],
    situations: ["Caiu um empréstimo na minha conta que eu não contratei", "Arrombaram meu carro no estacionamento do mercado", "Comprei um eletrodoméstico com defeito e a loja enrola"],
  },
  {
    id: "previdenciario",
    name: "Direito Previdenciário",
    short: "Previdenciário",
    cta: "Quero orientação sobre o INSS",
    trigger: "Preciso de ajuda com o INSS ou com um benefício",
    summary:
      "O INSS negou, demorou ou você nem sabe se tem direito. Benefícios como BPC/LOAS, auxílio por incapacidade e aposentadoria têm regras próprias, e um detalhe na documentação muda tudo.",
    services: [
      { title: "BPC/LOAS", text: "Benefício para idosos a partir de 65 anos e pessoas com deficiência de baixa renda, sem precisar ter contribuído." },
      { title: "Benefício por incapacidade", text: "Auxílio-doença e aposentadoria por invalidez para quem não consegue trabalhar por motivo de saúde." },
      { title: "Aposentadorias", text: "Planejamento, cálculo do melhor momento e pedido de aposentadoria por idade ou tempo de contribuição." },
      { title: "Qualidade de segurado", text: "Parou de contribuir? Você ainda pode estar protegido pelo INSS por um período." },
      { title: "Benefício negado", text: "Recurso administrativo e ação judicial quando o INSS indefere ou corta o seu benefício." },
      { title: "Pensão por morte", text: "Orientação para a família garantir o benefício após o falecimento do segurado." },
    ],
    situations: ["Parei de contribuir para o INSS. Ainda tenho direito?", "O INSS negou o meu benefício", "Quero pedir o BPC para um familiar"],
  },
  {
    id: "civel",
    name: "Contratos e Direito Cível",
    short: "Contratos",
    cta: "Quero que analisem meu contrato",
    trigger: "Vou assinar um contrato ou o combinado não foi cumprido",
        summary:
      "Por muitos anos analisei e controlei contratos de fornecedores e de locação dentro de empresas. Sei onde costumam estar as cláusulas que pesam no bolso. Ler um contrato antes de assinar custa muito menos do que resolver um problema depois.",
    services: [
      { title: "Análise de contratos", text: "Leitura técnica antes da assinatura: aluguel, compra e venda, prestação de serviço, financiamento." },
      { title: "Elaboração e revisão", text: "Contratos escritos sob medida para proteger você e deixar claras as obrigações de cada parte." },
      { title: "Contrato descumprido", text: "Notificação, acordo ou ação para exigir o cumprimento ou a devolução do que foi pago." },
      { title: "Indenizações", text: "Reparação de danos materiais e morais causados por terceiros." },
    ],
    situations: ["Vou assinar um contrato e não entendi as cláusulas", "Paguei por um serviço que não foi entregue", "Quero sair de um contrato sem pagar multa abusiva"],
  },
]

export const areaLabel = Object.fromEntries([...areas.map((a) => [a.id, a.short]), ["outro", "Outro assunto"], ["geral", "Geral"]])

export const steps = [
  { title: "Você me chama", text: "Conte o que aconteceu pelo formulário ou pelo WhatsApp. Eu mesma leio e respondo." },
  { title: "Eu ouço a sua história", text: "Em conversa presencial ou online, entendo o caso, vejo os documentos e explico o que a lei garante a você." },
  { title: "Você recebe direção", text: "Nem todo atendimento vira processo. Às vezes a solução é uma orientação, uma notificação ou um acordo. Quando a ação é o melhor caminho, você recebe a proposta por escrito." },
  { title: "Acompanho até o fim", text: "Cada movimentação importante do seu caso é explicada a você, em linguagem simples." },
]

export const principles = [
  { title: "Atendimento direto", text: "Você fala comigo, a advogada responsável pelo seu caso, do primeiro contato ao fim." },
  { title: "Sem juridiquês", text: "Explico seus direitos com clareza, para você decidir com segurança." },
  { title: "Orientação antes do processo", text: "Nem todo atendimento vira processo. Indico o caminho mais simples que resolve." },
  { title: "Atendimento online", text: "Reuniões por vídeo e envio de documentos pelo WhatsApp, de onde você estiver." },
  { title: "Experiência dentro de empresas", text: "Mais de 30 anos em departamento pessoal, finanças e contratos antes da advocacia." },
]

export const about = {
  paragraphs: [
    "Sou Gleice Batista, advogada trabalhista, do consumidor e previdenciária, com escritório próprio no Rio de Janeiro desde 2017. Também analiso contratos para que ninguém assine o que não entendeu.",
    "Antes da advocacia, passei mais de 30 anos dentro de empresas: no departamento pessoal da Bolsa de Valores do Rio de Janeiro e na área financeira do Itaú Unibanco e da BRQ, cuidando de contas a pagar e a receber, compras e contratos. Conheço por dentro como uma empresa calcula uma rescisão, registra um pagamento e redige um contrato. Hoje uso essa experiência a favor de quem precisa defender os seus direitos.",
    "Tem dias que não são sobre leis. São sobre ouvir histórias e ver o quanto a falta de informação machuca. Por isso eu não vendo só serviço. Eu ofereço direção, com um atendimento transparente e atencioso do primeiro contato ao fim do caso.",
  ],
  credentials: [
    "Inscrita na OAB/RJ 215.065", // [PREENCHER] incluir número
    "Graduação em Direito pela Universidade Cândido Mendes", // [PREENCHER]
    "Pós-graduação em Pós Graduação em Reengenharia de Empresa e Recursos Humanos", // [PREENCHER] remover se não houver
  ],
  timeline: [
    { year: "1986", title: "Departamento Pessoal", place: "Bolsa de Valores do Rio de Janeiro", text: "Folha de pagamento, férias e rescisões vistas por dentro." },
    { year: "1992", title: "Analista Financeira", place: "Itaú Unibanco", text: "Rotina financeira de uma grande instituição bancária." },
    { year: "2001", title: "Analista Financeira", place: "BRQ", text: "17 anos em contas a pagar e a receber, compras e controle de contratos de fornecedores e de locação." },
    { year: "2016", title: "Bacharel em Direito", place: "Universidade Candido Mendes", text: "A formação jurídica somada a décadas de experiência em empresas." },
    { year: "2017", title: "Escritório próprio", place: "Rio de Janeiro", text: "Advocacia trabalhista, do consumidor e previdenciária, com atendimento direto." },
  ],
}

export const faq = [
  { q: "É caro contratar uma advogada?", a: "Caro mesmo é descobrir tarde demais que você precisava de uma. Os honorários seguem a tabela da OAB e são combinados por escrito, com total transparência, antes de qualquer trabalho começar." },
  { q: "Como sei que estou falando com a advogada de verdade?", a: "Golpistas têm se passado por advogados e pedido PIX em nome de processos. Eu nunca peço depósito para liberar valores de processo. Na dúvida, fale comigo pelo WhatsApp oficial (21) 98196-5280 ou pelo Instagram @gleicebatistaadvogada antes de pagar qualquer coisa." },
  { q: "Todo atendimento vira processo?", a: "Não. Muitas vezes uma orientação, uma notificação extrajudicial ou um acordo resolvem o problema. A ação judicial é indicada quando é de fato o melhor caminho para você." },
  { q: "Vocês atendem clientes de outras cidades?", a: "Sim. O atendimento online permite conversas por vídeo, envio de documentos pelo WhatsApp e assinatura digital. Processos eletrônicos podem ser acompanhados de qualquer lugar do país." },
  { q: "Quais documentos devo separar?", a: "Tudo o que se relaciona ao problema: carteira de trabalho, holerites e extrato do FGTS; extrato do INSS (CNIS) e laudos médicos; contratos, comprovantes, conversas e protocolos de atendimento. Na dúvida, envie o que tiver e eu oriento o que falta." },
  { q: "Existe prazo para entrar com uma ação?", a: "Sim, e ele varia conforme o assunto. Na área trabalhista, por exemplo, o prazo é de dois anos após o fim do contrato. Por isso vale buscar orientação logo que o problema aparece." },
]
