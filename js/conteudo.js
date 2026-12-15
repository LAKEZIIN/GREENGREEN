(() => {
  const pages = {
    duvidas: {
      title: "Dúvidas gerais",
      intro: "Reunimos aqui as orientações principais para navegar pela GREENGREEN.",
      sections: [
        ["Como comprar", "Escolha um produto, selecione cor e tamanho quando aplicável e adicione-o à sacola. Na sacola, confira os itens e avance para o checkout. O checkout prepara uma mensagem para o canal comercial configurado pela loja; o pedido só será recebido após o envio e a confirmação do atendimento."],
        ["Como saber se um produto está disponível?", "A disponibilidade é informada pela equipe no momento da confirmação do pedido. Os itens exibidos no catálogo devem ser mantidos atualizados pelo responsável pela loja."],
        ["Como acompanhar um pedido?", "Entre em contato pelo canal oficial da loja com seu nome e a referência do pedido, quando disponível. O site ainda não possui painel automático de rastreamento."],
        ["Como solicitar troca ou devolução?", "Consulte a política de trocas e devoluções e fale com o atendimento. Os direitos previstos no Código de Defesa do Consumidor são preservados."],
        ["Não encontrei minha resposta", "Use a página SAC para localizar o canal de atendimento. O responsável pela loja precisa cadastrar o e-mail ou WhatsApp comercial em js/config.js antes da publicação."]
      ]
    },
    "guia-medidas": {
      title: "Guia de medidas",
      intro: "As medidas podem variar conforme o corte, o tecido e a modelagem de cada peça. Sempre confira a descrição específica do produto.",
      sections: [
        ["Como tirar suas medidas", "Use uma fita métrica flexível, mantenha-a confortável junto ao corpo sem apertar e, de preferência, peça ajuda para medir. Para o busto/tórax, passe a fita pela região de maior volume; para a cintura, meça a região mais estreita; para o quadril, meça a parte mais larga."],
        ["Compare com uma peça sua", "Uma forma prática é medir uma roupa semelhante que tenha bom caimento, estendida sobre uma superfície plana, e comparar com a tabela específica do produto."],
        ["Tabela de tamanhos", "A GREENGREEN ainda precisa cadastrar as tabelas reais de cada categoria e produto. Não escolha o tamanho com base apenas em uma tabela genérica: consulte o atendimento quando a ficha do produto não trouxer medidas."],
        ["Dúvidas entre dois tamanhos", "Considere a modelagem indicada na descrição (justa, regular ou ampla) e peça orientação à loja antes de concluir o pedido."]
      ]
    },
    entrega: {
      title: "Entrega e frete",
      intro: "As condições de envio precisam ser confirmadas pela equipe antes da conclusão da compra.",
      sections: [
        ["Prazo e valor", "O site permite consultar o endereço a partir do CEP, mas ainda não está conectado a uma transportadora nem a uma tabela de frete em tempo real. Por isso, prazo, modalidade e valor serão confirmados no atendimento antes do pagamento."],
        ["Frete grátis", "Quando um produto estiver identificado como frete grátis, ou quando uma condição promocional estiver configurada e for aplicável, a equipe confirmará a cobertura e as condições para o CEP informado."],
        ["Acompanhamento", "Quando houver código de rastreio, ele será enviado pelo canal de contato informado no pedido. O rastreamento automático ainda não está integrado ao site."],
        ["Endereço incorreto ou ausência", "Confira todos os dados antes de enviar o pedido. Se perceber um erro, comunique a loja imediatamente. Alterações depois do despacho podem não ser possíveis e dependem das regras da transportadora."],
        ["Atrasos ou avarias", "Se a encomenda atrasar, chegar violada ou apresentar avaria, entre em contato com o atendimento e preserve a embalagem e os registros da entrega."]
      ]
    },
    pedidos: {
      title: "Pedidos e acompanhamento",
      intro: "A sacola deste site é salva no navegador utilizado. O envio do pedido depende da confirmação pelo canal comercial da GREENGREEN.",
      sections: [
        ["Quando meu pedido é confirmado?", "Ao enviar a mensagem preparada pelo checkout, você inicia o atendimento. A compra ainda depende da confirmação da disponibilidade, do frete, do prazo e das condições de pagamento pela loja."],
        ["Recebi uma referência de pedido", "Guarde a referência e informe-a ao atendimento sempre que pedir uma atualização."],
        ["Quero alterar ou cancelar", "Entre em contato o quanto antes. Se a compra já tiver sido concluída, serão respeitados os direitos legais de cancelamento, arrependimento e reembolso."],
        ["Não vejo meus itens em outro dispositivo", "A sacola e a lista de desejos usam armazenamento local do navegador e não são sincronizadas entre aparelhos ou contas. O site ainda não possui sistema central de pedidos."]
      ]
    },
    "trocas-e-devolucoes": {
      title: "Trocas e devoluções",
      intro: "Esta política não limita os direitos previstos no Código de Defesa do Consumidor. Em caso de divergência, prevalece a legislação aplicável.",
      sections: [
        ["Direito de arrependimento em compras online", "Em compras realizadas fora do estabelecimento comercial, inclusive pela internet, o consumidor pode desistir no prazo de 7 (sete) dias contado da assinatura do contrato ou do recebimento do produto, conforme o caso. O pedido pode ser feito pelo canal de atendimento da loja. Os valores pagos devem ser devolvidos, incluindo os custos de frete relacionados, sem cobrança pela devolução."],
        ["Como solicitar", "Envie uma mensagem ao atendimento com nome utilizado na compra, referência do pedido, produto e motivo da solicitação. A loja deve confirmar o recebimento da solicitação e orientar a logística de devolução."],
        ["Produto com defeito", "Para produtos não duráveis, o prazo legal para reclamar de vícios aparentes ou de fácil constatação é, em regra, de 30 dias. Para vício não aparente, a contagem começa quando o defeito fica evidenciado. Aplicam-se os procedimentos e prazos do art. 18 do CDC, inclusive as alternativas legais quando o vício não é sanado."],
        ["Condições de envio", "A loja informará o procedimento de logística reversa. O exercício do direito legal de arrependimento não pode ser condicionado à embalagem intacta nem gerar cobrança de frete de devolução."],
        ["Troca por tamanho, cor ou preferência", "Fora das hipóteses legais de arrependimento ou defeito, trocas por preferência comercial dependem de uma política voluntária da loja. O responsável deve definir prazos, condições e custos antes de publicar esta página. Essa regra comercial nunca reduz direitos legais do consumidor."],
        ["Base legal", "Código de Defesa do Consumidor (Lei nº 8.078/1990), especialmente arts. 18, 26 e 49, e Decreto nº 7.962/2013. Consulte os textos oficiais indicados nesta página."]
      ],
      links: [["Código de Defesa do Consumidor", "https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm"], ["Decreto do comércio eletrônico", "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/decreto/d7962.htm"]]
    },
    pagamento: {
      title: "Formas de pagamento",
      intro: "As formas de pagamento definitivas dependem da configuração comercial da GREENGREEN.",
      sections: [
        ["Situação atual do site", "Não há gateway de pagamento conectado nesta versão. O checkout prepara uma mensagem para WhatsApp ou e-mail comercial, quando o canal estiver cadastrado. O valor do frete e a forma de pagamento devem ser confirmados pela loja antes de qualquer transferência."],
        ["Segurança", "Não envie número completo de cartão, código de segurança, senha bancária ou token por WhatsApp, e-mail ou formulário aberto. Quando a loja integrar um provedor de pagamento, a transação deverá ocorrer no ambiente seguro desse provedor."],
        ["Pix e parcelamento", "Só serão anunciados desconto no Pix e parcelamento quando as condições reais estiverem cadastradas e disponíveis para a compra. Não considere essas condições garantidas apenas pela visualização de uma página antiga ou captura de tela."],
        ["Comprovantes", "Guarde o comprovante de pagamento e a confirmação emitida pela loja. Em caso de divergência, entre em contato pelo canal oficial."]
      ]
    },
    "produtos-info": {
      title: "Informações sobre produtos",
      intro: "As fichas de produto devem apresentar informações claras e atualizadas para apoiar sua decisão de compra.",
      sections: [
        ["Fotos e cores", "As imagens são ilustrativas e podem apresentar pequenas diferenças de tonalidade conforme a iluminação e a tela utilizada. A equipe deve manter fotos fiéis ao produto efetivamente vendido."],
        ["Descrição e composição", "Confira a descrição, composição, cuidados de conservação, tamanhos e cores informados na ficha. Características específicas devem ser cadastradas pelo responsável antes da publicação do item."],
        ["Preço e disponibilidade", "O preço exibido corresponde ao cadastro vigente no site. Antes de confirmar o pedido, a loja deve validar o preço, a disponibilidade e eventuais condições promocionais."],
        ["Informação incorreta", "Caso encontre divergência entre a descrição e o produto recebido, entre em contato com o atendimento para orientação e solução conforme a legislação aplicável."]
      ]
    },
    sac: {
      title: "Atendimento ao cliente (SAC)",
      intro: "A GREENGREEN deve manter um canal de atendimento claro, funcional e acessível para dúvidas, pedidos, trocas e solicitações relacionadas a dados pessoais.",
      sections: [
        ["E-mail", "O responsável pela loja deve cadastrar o e-mail comercial em js/config.js. Enquanto o campo estiver vazio, o contato por e-mail não estará habilitado."],
        ["WhatsApp", "O responsável pela loja deve cadastrar o número comercial com DDI e DDD, somente números, em js/config.js. Enquanto o campo estiver vazio, o checkout não poderá abrir uma conversa de pedido."],
        ["Ao entrar em contato", "Informe seu nome, a referência do pedido quando houver e uma descrição objetiva da solicitação. Não envie senhas, dados completos de cartão ou documentos desnecessários."],
        ["Horário de atendimento", "O horário de atendimento ainda precisa ser definido e divulgado pelo responsável pela loja."]
      ]
    },
    privacidade: {
      title: "Política de privacidade",
      intro: "Esta página descreve as funcionalidades presentes nesta versão do site. O responsável pela loja deve completar a identificação do controlador e confirmar os fornecedores efetivamente utilizados antes de publicar a operação comercial.",
      sections: [
        ["1. Quem é responsável pelos dados", "O controlador é a pessoa física ou jurídica que decide como e por que os dados pessoais são tratados. A razão social, o CNPJ, o endereço e o canal de contato do controlador devem ser informados no rodapé do site e cadastrados em js/config.js. Esses dados ainda precisam ser preenchidos pelo responsável da GREENGREEN."],
        ["2. Dados tratados e finalidades", "Conforme os recursos utilizados, podem ser tratados: dados de identificação e contato fornecidos no atendimento ou checkout (nome, e-mail, telefone e endereço); informações sobre itens da sacola e preferências; e-mail de acesso e dados técnicos necessários à autenticação. Essas informações são utilizadas para preparar e atender pedidos, responder solicitações, manter a segurança e cumprir obrigações legais."],
        ["3. Armazenamento no navegador", "A sacola, a lista de desejos e sinais básicos de navegação utilizados para ordenar recomendações são armazenados no localStorage do navegador. Nesta versão, esses dados não são sincronizados automaticamente entre dispositivos e podem ser apagados ao limpar os dados do navegador."],
        ["4. Fornecedores externos", "A autenticação está preparada para usar Supabase. A consulta de CEP utiliza o serviço ViaCEP. As fontes tipográficas são carregadas pelo Google Fonts, e a biblioteca do Supabase é distribuída pelo CDN jsDelivr. O provedor de hospedagem também recebe os dados técnicos necessários para entregar o site. Esses serviços podem receber informações técnicas de conexão, como endereço IP e dados do navegador, conforme suas próprias políticas. Não há gateway de pagamento nem integração automática de transportadora nesta versão. Antes de ativar novos serviços, a loja deve atualizar esta política com os fornecedores, finalidades e compartilhamentos reais."],
        ["5. Bases legais e compartilhamento", "O tratamento deve se apoiar em uma hipótese legal aplicável da LGPD, como execução de contrato ou procedimentos preliminares solicitados pelo titular, cumprimento de obrigação legal, exercício regular de direitos ou consentimento quando necessário. Os dados só devem ser compartilhados com fornecedores envolvidos na operação e na medida necessária, ou nas demais hipóteses legais."],
        ["6. Prazo de conservação e segurança", "Os dados devem ser mantidos apenas pelo tempo necessário às finalidades informadas ou aos prazos legais aplicáveis. A loja deve adotar medidas técnicas e administrativas adequadas para proteger as informações e restringir o acesso. O armazenamento local depende também da segurança do dispositivo e do navegador do usuário."],
        ["7. Direitos do titular", "Nos termos da LGPD, o titular pode solicitar confirmação e acesso aos dados, correção, informação sobre compartilhamento e, quando aplicável, anonimização, bloqueio, eliminação, portabilidade ou revogação do consentimento. Solicitações devem ser encaminhadas ao contato oficial do controlador, que precisa estar cadastrado no rodapé."],
        ["8. Crianças e adolescentes", "A loja não deve solicitar dados de crianças sem observar as exigências legais aplicáveis e o melhor interesse da criança. Compras e cadastros realizados por menores devem observar a representação ou assistência exigida pela legislação."],
        ["9. Alterações", "Esta política deve ser atualizada sempre que a loja alterar suas funcionalidades, fornecedores, finalidades ou práticas de tratamento. A versão vigente deve estar disponível antes da coleta dos dados."]
      ],
      links: [["Lei Geral de Proteção de Dados (LGPD)", "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm"]]
    },
    cookies: {
      title: "Política de cookies e armazenamento local",
      intro: "O site utiliza recursos de armazenamento do navegador para manter funcionalidades básicas da loja.",
      sections: [
        ["Cookies", "O código desta versão não instala cookies próprios de publicidade ou análise de comportamento. A hospedagem e serviços externos podem utilizar recursos técnicos necessários ao funcionamento de suas páginas; essas práticas devem ser conferidas nos termos dos respectivos fornecedores."],
        ["LocalStorage", "A sacola (gg_bag), a lista de desejos (gg_wish) e informações simples de navegação para recomendações (gg_prof) são armazenadas localmente no navegador. Esses dados são usados para manter sua experiência de compra e não são enviados automaticamente ao servidor por esse recurso."],
        ["Autenticação", "Quando o recurso de conta estiver habilitado, o Supabase poderá utilizar armazenamento do navegador para manter a sessão de login. Consulte também a documentação e a política de privacidade do fornecedor."],
        ["Como limpar", "Você pode remover os dados locais nas configurações de privacidade do navegador. Ao fazer isso, a sacola, os desejos e as preferências armazenadas neste dispositivo poderão ser perdidos."],
        ["Novas tecnologias", "Se a loja adicionar analytics, publicidade, pixels ou outros recursos não essenciais, deverá reavaliar a necessidade de aviso, transparência e mecanismo de escolha antes de ativá-los."]
      ],
      links: [["Supabase — Privacy", "https://supabase.com/privacy"]]
    },
    termos: {
      title: "Termos de uso",
      intro: "Ao navegar pelo site, você concorda em utilizá-lo de forma lícita e respeitar estes termos, sem prejuízo dos direitos assegurados pela legislação de consumo.",
      sections: [
        ["1. Identificação do fornecedor", "A identificação empresarial completa do responsável pela GREENGREEN (razão social, CNPJ, endereço físico e contato) deve ser preenchida no arquivo js/config.js e exibida no rodapé antes da abertura da loja. Não publique a operação comercial com esses campos incompletos."],
        ["2. Catálogo e informações", "A loja deve manter descrições, imagens, preços, tamanhos, disponibilidade e condições promocionais corretos. Imagens podem ter pequenas variações de tonalidade por configuração de tela, sem afastar a obrigação de entregar produto conforme a oferta."],
        ["3. Pedido e contratação", "Nesta versão, o checkout prepara uma mensagem para o canal comercial configurado. Abrir a conversa ou o e-mail não significa que o pedido foi recebido, aceito, pago ou despachado. A equipe deve confirmar estoque, frete, prazo, preço final e pagamento. O site não processa pagamentos nesta versão."],
        ["4. Preços e pagamentos", "As condições de pagamento, descontos e parcelamento só serão válidas quando informadas de modo claro e confirmadas pela loja. Nunca forneça dados completos de cartão ou senhas em canais de mensagem."],
        ["5. Entrega, cancelamento e devolução", "Prazos e custos de entrega serão confirmados antes da conclusão. O consumidor mantém todos os direitos previstos no CDC, inclusive o direito de arrependimento nas contratações realizadas fora do estabelecimento comercial."],
        ["6. Conta e segurança", "O usuário deve manter a confidencialidade de suas credenciais e comunicar qualquer uso não autorizado. O recurso de conta depende do serviço externo de autenticação e não representa, nesta versão, um painel de histórico de pedidos."],
        ["7. Propriedade intelectual e uso permitido", "Textos, identidade visual, fotografias e materiais do site não podem ser reproduzidos ou utilizados indevidamente sem autorização, respeitadas as exceções legais. É vedado tentar comprometer a segurança ou o funcionamento do site."],
        ["8. Atendimento e legislação", "As relações de consumo são regidas pela legislação brasileira aplicável. Estes termos não excluem nem restringem direitos indisponíveis do consumidor. Para dúvidas e solicitações, utilize o canal de atendimento cadastrado pela loja."]
      ]
    },
    reembolso: {
      title: "Política de reembolso",
      intro: "Os reembolsos serão processados respeitando a legislação aplicável e o meio de pagamento utilizado na compra.",
      sections: [
        ["Arrependimento em compras online", "Nas compras realizadas fora do estabelecimento comercial, o consumidor pode exercer o direito de arrependimento no prazo legal de 7 (sete) dias, contado conforme o art. 49 do CDC. Os valores pagos devem ser devolvidos de imediato e monetariamente atualizados, sem custo de devolução para o consumidor."],
        ["Produto com defeito", "Quando houver vício do produto, aplicam-se os direitos e prazos previstos no CDC. Para produtos não duráveis, o prazo para reclamar de vício aparente ou de fácil constatação é, em regra, de 30 dias. As alternativas de substituição, restituição ou abatimento seguem as condições do art. 18."],
        ["Como solicitar", "Entre em contato com a loja e informe a referência do pedido, o produto e o motivo. A loja deverá confirmar o recebimento e indicar o procedimento de devolução ou coleta, conforme o caso."],
        ["Forma e prazo do estorno", "O prazo operacional depende do meio de pagamento e da instituição responsável. A loja deve informar o procedimento e não pode utilizar o prazo operacional para afastar o direito à restituição previsto em lei. Como não há gateway conectado nesta versão, os detalhes de estorno devem ser confirmados antes de aceitar pagamentos."],
        ["Base legal", "Código de Defesa do Consumidor, especialmente arts. 18, 26 e 49. Consulte o texto oficial para conhecer as hipóteses e condições completas."]
      ],
      links: [["Código de Defesa do Consumidor", "https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm"]]
    },
    sobre: {
      title: "Sobre a GREENGREEN",
      intro: "A GREENGREEN é uma loja de moda com catálogo organizado em linhas feminina, masculina, infantil e unissex.",
      sections: [
        ["Nossa loja", "Este espaço apresenta a marca e seu catálogo. O responsável pela loja pode substituir este texto por sua história, localização, equipe e diferenciais reais, sem divulgar informações que não correspondam à operação."],
        ["Nosso compromisso", "Buscamos apresentar produtos com informações claras, facilitar a navegação e oferecer atendimento respeitoso em todas as etapas da compra."],
        ["Fale conosco", "Os canais oficiais de atendimento aparecem no rodapé depois de preenchidos em js/config.js."]
      ]
    },
    "missao-visao-valores": {
      title: "Missão, visão e valores",
      intro: "Uma declaração institucional inicial para a GREENGREEN, que pode ser ajustada pelos responsáveis pela marca.",
      sections: [
        ["Missão", "Oferecer uma experiência de moda simples e acessível, com informações transparentes sobre os produtos e atenção ao cliente."],
        ["Visão", "Construir uma marca reconhecida pela consistência do catálogo, pela comunicação clara e pela confiança nas relações com os consumidores."],
        ["Valores", "Transparência nas ofertas; respeito às pessoas; cuidado com a experiência de compra; responsabilidade no atendimento; e melhoria contínua dos produtos e processos."]
      ]
    }
  };
  const page = document.body.dataset.page;
  const content = pages[page];
  const target = document.getElementById("page-content");
  if (!content || !target) return;
  document.title = `${content.title} | GREENGREEN`;
  const sectionMarkup = content.sections.map(([heading, body]) => `<section><h2>${heading}</h2><p>${body}</p></section>`).join("");
  const linkMarkup = content.links?.length
    ? `<section><h2>Fontes oficiais</h2><ul>${content.links.map(([label, url]) => `<li><a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a></li>`).join("")}</ul></section>` : "";
  const legalNotice = ["privacidade", "cookies", "termos", "reembolso", "trocas-e-devolucoes", "entrega", "pagamento"].includes(page)
    ? `<p class="policy-note"><strong>Nota de publicação:</strong> este texto deve ser conferido pelo responsável da loja e ajustado aos dados cadastrais, fornecedores, prazos e procedimentos realmente adotados antes da abertura da operação.</p>` : "";
  target.innerHTML = `<p class="eyebrow">CENTRAL DE INFORMAÇÕES</p><h1>${content.title}</h1><p class="policy-intro">${content.intro}</p>${legalNotice}${sectionMarkup}${linkMarkup}<p class="policy-back"><a href="index.html">← Voltar à loja</a></p>`;
})();
