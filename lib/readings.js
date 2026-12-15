export const topics = ['Food', 'Shopping'];
export const levels = ['A1', 'A2', 'B1'];

const colour = ['Colour', 'azul', 'verde', 'rosa'];
const fruit = [['Fruit', 'maçã', 'pera', 'laranja'], ['Drink', 'leite', 'chá', 'café']];
const picnic = [['Filling', 'queijo', 'fiambre', 'tomate'], ['Drink', 'água', 'sumo', 'limonada']];
const clothes = [['Clothing', 'camisa', 'saia', 'camisola'], colour];
const paper = [['School supplies', 'livro', 'caderno', 'estojo'], colour];

export const stories = [
  { topic: 'Food', level: 'A1', icon: '🍞', title: 'O pequeno-almoço', choices: fruit,
    text: `É de manhã. A Rita tem fome. Na cozinha há pão, queijo e uma @.
A Rita corta o pão e põe o queijo no pão. Depois, bebe #.
E a @? Vai na mochila da Rita. É para o lanche!` },
  { topic: 'Food', level: 'A1', icon: '🥪', title: 'Um almoço no jardim', choices: picnic,
    text: `O Rui está no jardim. Tem uma sandes de @ e uma garrafa de #.
Um pássaro pequeno está no banco. Olha para o pão. O Rui olha para o pássaro.
Agora são dois para o almoço!` },
  { topic: 'Food', level: 'A1', icon: '🍓', title: 'A salada de fruta', choices: fruit,
    text: `A Ana lava uma @. Corta a fruta e põe tudo numa taça. A irmã junta morangos e uma banana.
— Queres #?
— Não, obrigada. Quero mais salada de fruta!` },
  { topic: 'Food', level: 'A2', icon: '🎂', title: 'Um bolo para dois', choices: fruit,
    text: `Ontem, o Rui quis fazer um bolo de @. Tinha farinha, ovos e açúcar, mas só tinha uma @.
Cortou a fruta em pedaços pequenos e fez um bolo pequeno. Enquanto o bolo estava no forno, preparou #.
Às cinco, a irmã chegou com outro bolo. Agora tinham dois bolos e só duas pessoas para os comer!` },
  { topic: 'Food', level: 'A2', icon: '🍕', title: 'A última fatia', choices: picnic,
    text: `Na sexta-feira, a Rita e o Rui fizeram uma pizza com @. Para beber, escolheram #.
Depois do jantar, ficou uma fatia no prato. A Rita guardou a fatia no frigorífico para o almoço do Rui.
De manhã, encontrou uma caixa na mochila. Dentro da caixa estava a última fatia, com um bilhete do Rui. «Para o teu almoço!»` },
  { topic: 'Food', level: 'A2', icon: '🧺', title: 'Chuva no parque', choices: fruit,
    text: `No sábado, preparei um piquenique para a minha avó. Levei pão, queijo, uma @ e uma garrafa térmica com #.
Quando chegámos ao parque, começou a chover. Voltámos para casa e a avó pôs uma manta no chão da sala.
Abrimos a janela para ouvir a chuva. Foi o nosso primeiro piquenique dentro de casa.` },
  { topic: 'Food', level: 'B1', icon: '🍚', title: 'A receita da avó', choices: fruit,
    text: `Sempre que a avó fazia arroz doce, a cozinha ficava com um cheiro a canela e a @. Na receita, porém, não havia fruta nenhuma.
No domingo, tentei fazer a sobremesa pela primeira vez. Segui as instruções, mas faltava qualquer coisa. Enquanto bebia #, lembrei-me de uma panela pequena que a avó costumava deixar ao lume.
Descasquei uma @ e pus a casca a ferver em água nessa panela. De repente, a cozinha cheirava à minha infância. O segredo da avó nunca tinha estado no arroz.` },
  { topic: 'Food', level: 'B1', icon: '🍲', title: 'A sopa do dia', choices: picnic,
    text: `Na pequena loja da minha rua, a sopa do dia nunca tinha nome. Quem pedia uma taça recebia também pão com @ e um copo de #.
Um dia, perguntei à dona da loja por que razão não escrevia o nome da sopa no quadro. Em vez de responder, deu-me uma colher e pediu-me para provar.
— Cenoura e batata?
Ela sorriu e escreveu a minha resposta no quadro. Só depois percebi que o primeiro cliente do dia escolhia sempre o nome.` },
  { topic: 'Food', level: 'B1', icon: '🥐', title: 'Uma mesa à janela', choices: fruit,
    text: `Durante anos, o meu avô ia à mesma pastelaria todos os domingos. Pedia um bolo de @ e #, sentava-se junto à janela e abria o jornal.
Um domingo, fui com ele. Reparei que, sempre que passava um elétrico, o avô levantava a mão. Perguntei se conhecia o motorista.
— Ainda não — respondeu.
Nesse momento, o elétrico parou e o motorista entrou na pastelaria. Trazia dois jornais e queria saber se o lugar ao lado do meu avô estava livre.` },
  { topic: 'Shopping', level: 'A1', icon: '👕', title: 'Na loja', choices: clothes,
    text: `A Ana entra na loja. Quer uma @ #. A loja tem uma @ # na montra.
— Quanto custa esta @?
— Custa dez euros.
A Ana tem vinte euros. Compra a @ e paga em dinheiro. Recebe dez euros de troco.` },
  { topic: 'Shopping', level: 'A1', icon: '📚', title: 'Na papelaria', choices: paper,
    text: `O Rui vai à papelaria. Quer um @ # para a escola.
— Quanto custa?
— São quatro euros.
O Rui tem cinco euros. Compra o @ e um lápis. O lápis custa um euro.` },
  { topic: 'Shopping', level: 'A1', icon: '🎁', title: 'Um presente', choices: clothes,
    text: `Hoje é o aniversário da Rita. A Ana e o Rui vão ao centro comercial. A Rita gosta de roupa.
A Ana escolhe uma @ #. O Rui compra uma caixa grande.
A @ é pequena. A caixa é enorme!` },
  { topic: 'Shopping', level: 'A2', icon: '🪞', title: 'O tamanho certo', choices: clothes,
    text: `Ontem comprei uma @ # para a minha irmã. Em casa, ela experimentou a @, mas era demasiado grande.
Hoje voltei à loja com o talão. Pedi um tamanho mais pequeno. A empregada procurou no armazém e voltou com duas cores.
Escolhi a mesma cor. Desta vez, a @ serviu perfeitamente!` },
  { topic: 'Shopping', level: 'A2', icon: '🛍️', title: 'O saco errado', choices: paper,
    text: `Comprei um @ # e saí da loja com um saco de papel. No autocarro, abri o saco e encontrei três pares de meias.
Voltei à loja. Um senhor estava ao balcão com o meu @ na mão.
— São estas as suas meias?
O senhor sorriu. Trocámos os sacos e fomos juntos para a paragem.` },
  { topic: 'Shopping', level: 'A2', icon: '🏷️', title: 'O dia dos saldos', choices: clothes,
    text: `Na segunda-feira, vi uma @ # na montra. Custava trinta euros. A empregada disse que os saldos começavam na sexta-feira.
Esperei quatro dias. Quando voltei, a @ custava quinze euros, mas já não havia o meu tamanho.
Antes de sair, vi a mesma @ na mão da minha irmã. Era o meu presente de aniversário!` },
  { topic: 'Shopping', level: 'B1', icon: '🧥', title: 'Um negócio na feira', choices: clothes,
    text: `No sábado, vi uma @ # numa banca da feira. Parecia nova, embora lhe faltasse um botão. O vendedor pediu quinze euros, mas eu só tinha dez.
Quando me preparava para ir embora, reparei numa caixa cheia de botões. Perguntei se podia levar a @ por dez euros se eu própria resolvesse o problema.
O vendedor sorriu e aceitou a proposta. Antes de sair, escolhi um botão da caixa. Foi então que ele disse, muito sério, que os botões custavam cinco euros cada um.` },
  { topic: 'Shopping', level: 'B1', icon: '✏️', title: 'O preço de uma história', choices: paper,
    text: `Na feira do bairro, um rapaz vendia material escolar usado. Escolhi um @ # e perguntei quanto custava.
— Depende — respondeu. — Se me contar uma história, custa metade do preço.
Contei como tinha perdido a mochila no primeiro dia de escola e como a minha mãe a tinha encontrado em casa, atrás da porta.
O rapaz ouviu tudo e escreveu duas linhas num caderno. Quando paguei, percebi que o caderno já estava quase cheio. Na capa, podia ler «Histórias do bairro».` },
  { topic: 'Shopping', level: 'B1', icon: '🧵', title: 'Uma segunda vida', choices: clothes,
    text: `Ia comprar uma @ # para uma festa quando vi um aviso na porta da loja. «Traga uma peça de roupa que já não usa e leve outra.»
Voltei a casa para procurar uma @ que tinha comprado há três anos e nunca tinha usado. Na loja, uma senhora experimentou a minha @ e ficou com ela.
Em troca, escolhi um casaco que a senhora tinha trazido. Na noite da festa, encontrei a mesma senhora. Reconheci a minha @ antes de reconhecer a cara dela.` },
];

export function passage(story, choices = story.choices.map(options => options[1])) {
  return story.text.replaceAll('@', choices[0]).replaceAll('#', choices[1]);
}

export function wordCount(text) {
  return text.match(/[\p{L}-]+/gu).length;
}

const glossary=`está is|jardim garden|sandes sandwich|garrafa bottle|pássaro bird|banco bench|olha looks|são are|almoço lunch|fiambre ham|tomate tomato|sumo juice|limonada lemonade
lava washes|tudo everything|taça bowl|junta adds|morangos strawberries|banana banana|queres do you want|obrigada thank you|quero I want|salada salad
sexta-feira Friday|fizeram made|pizza pizza|beber drink|escolheram chose|do of the|jantar dinner|ficou stayed / was left|fatia slice|prato plate|guardou saved|frigorífico fridge|encontrou found|dentro inside|última last|bilhete note|teu your
preparei I prepared|piquenique picnic|levei I took|térmica insulated|chegámos we arrived|parque park|começou started|chover rain|voltámos we returned|pôs put|manta blanket|chão floor|sala living room|abrimos we opened|janela window|ouvir listen to|chuva rain|nosso our|primeiro first
rua street|sopa soup|dia day|nome name|quem whoever|pedia ordered|recebia received|também also|copo glass|dona owner|razão reason|escrevia wrote|quadro board|responder answer|deu-me gave me|colher spoon|pediu-me asked me|provar taste|cenoura carrot|batata potato|escreveu wrote|resposta answer|percebi I realised|cliente customer|escolhia chose
durante during|anos years|meu my|avô grandfather|ia used to go / was going|pastelaria pastry shop|todos all|domingos Sundays|sentava-se sat down|junto near|abria opened|jornal newspaper|fui I went|passava passed by|elétrico tram|levantava raised|mão hand|conhecia knew|motorista driver|ainda yet|respondeu replied|nesse at that|momento moment|parou stopped|entrou entered|trazia was carrying|jornais newspapers|queria wanted|saber know|lugar seat|lado side|livre free
papelaria stationery shop|livro book|escola school|quatro four|lápis pencil|euro euro|caderno notebook|estojo pencil case|aniversário birthday|vão go|centro centre|comercial commercial (centro comercial · shopping centre)|gosta likes|roupa clothes|escolhe chooses|enorme enormous
saí I left|saco bag|papel paper|autocarro bus|abri I opened|encontrei I found / met|três three|pares pairs|meias socks|senhor gentleman|balcão counter|estas these|suas your|trocámos we swapped|sacos bags|fomos we went|juntos together|paragem bus stop
segunda-feira Monday|custava cost|trinta thirty|saldos sales|começavam started|esperei I waited|dias days|já already|presente gift|bairro neighbourhood|rapaz boy|vendia was selling|material supplies|escolar school|usado used|depende it depends|contar tell|história story|metade half|preço price|contei I told|como how|perdido lost|mãe mother|encontrado found|atrás behind|porta door|ouviu listened to|linhas lines|num in a|paguei I paid|quase almost|cheio full|capa cover|ler read|histórias stories
comprar buy|festa party|aviso notice|traga bring|peça item|usa wear|leve take|outra another|procurar look for|comprado bought|senhora lady|troca exchange|casaco jacket|trazido brought|noite night|reconheci I recognised|reconhecer recognise|cara face|dela her
maçã apple|pera pear|laranja orange|leite milk|chá tea|café coffee|é is|de of|manhã morning|a the / to|rita Rita (name)|tem has|fome hunger|na in the|cozinha kitchen|há there is|pão bread|queijo cheese|e and|uma a|corta cuts|o the|põe puts|no in the / on the|depois then|bebe drinks|um a / one|vai goes|mochila backpack|da of the|para for / to|lanche snack
ontem yesterday|rui Rui (name)|quis wanted|fazer make|bolo cake|tinha had|farinha flour|ovos eggs|açúcar sugar|mas but|só only|cortou cut|fruta fruit|em in / into|pedaços pieces|pequenos small|fez made|pequeno small|enquanto while|estava was|forno oven|preparou prepared|às at|cinco five|irmã sister|chegou arrived|com with|outro another|agora now|tinham they had|dois two|bolos cakes|duas two|pessoas people|os them|comer eat
sempre always|que that / when|avó grandmother|fazia made|arroz rice|doce sweet|ficava would get|cheiro smell|canela cinnamon|receita recipe|porém however|não not|havia there was|nenhuma none|domingo Sunday|tentei I tried|sobremesa dessert|pela for the|primeira first|vez time|segui I followed|as the|instruções instructions|faltava was missing|qualquer some|coisa thing|bebia I was drinking|lembrei-me I remembered|panela pot|pequena small|costumava used to|deixar leave|ao on the|lume heat|descasquei I peeled|pus I put|casca peel|ferver boil|água water|nessa in that|repente suddenly (de repente)|cheirava smelled|à to the / of|minha my|infância childhood|segredo secret|nunca never|estado been
camisa shirt|saia skirt|camisola sweater|azul blue|verde green|rosa pink|ana Ana (name)|entra enters|loja shop|quer wants|montra shop window|quanto how much|custa costs|esta this|dez ten|euros euros|vinte twenty|compra buys|paga pays|dinheiro cash|recebe receives|troco change
comprei I bought|casa home|ela she|experimentou tried on|era was|demasiado too|grande big|hoje today|voltei I returned|talão receipt|pedi I asked for|tamanho size|mais more|empregada shop assistant|procurou searched|armazém stockroom|voltou came back|cores colours|escolhi I chose|mesma same|cor colour|desta this|serviu fit|perfeitamente perfectly
sábado Saturday|vi I saw|numa at a|banca stall|feira market|parecia looked|nova new|embora although / away|lhe to it|faltasse was missing|botão button|vendedor seller|pediu asked for|quinze fifteen|eu I|quando when|me myself|preparava was getting ready|ir go|reparei I noticed|caixa box|cheia full|botões buttons|perguntei I asked|se if|podia could|levar take|por for|própria myself|resolvesse solved|problema problem|sorriu smiled|aceitou accepted|proposta offer|antes before|sair leave|foi it was|então then|ele he|disse said|muito very|sério serious|custavam cost|cada each`
export const meanings = Object.fromEntries(glossary.trim().split(/[|\n]/).map(pair=>[pair.split(" ")[0],pair.slice(pair.indexOf(" ")+1)]))

// Prefer the precise form when available, otherwise offer its dictionary entry.
const baseForms = {
  está:'estar', olha:'olhar', são:'ser', lava:'lavar', junta:'juntar', morangos:'morango',
  queres:'querer', quero:'querer', fizeram:'fazer', escolheram:'escolher', ficou:'ficar',
  guardou:'guardar', encontrou:'encontrar', preparei:'preparar', levei:'levar', chegámos:'chegar',
  começou:'começar', voltámos:'voltar', pôs:'pôr', abrimos:'abrir', pedia:'pedir', recebia:'receber',
  escrevia:'escrever', 'deu-me':'dar', 'pediu-me':'pedir', escreveu:'escrever', percebi:'perceber',
  escolhia:'escolher', anos:'ano', ia:'ir', domingos:'domingo', 'sentava-se':'sentar-se',
  abria:'abrir', fui:'ir', passava:'passar', levantava:'levantar', conhecia:'conhecer',
  respondeu:'responder', parou:'parar', entrou:'entrar', trazia:'trazer', jornais:'jornal',
  queria:'querer', vão:'ir', gosta:'gostar', escolhe:'escolher', saí:'sair', abri:'abrir',
  encontrei:'encontrar', pares:'par', trocámos:'trocar', sacos:'saco', fomos:'ir', custava:'custar',
  começavam:'começar', esperei:'esperar', dias:'dia', vendia:'vender', depende:'depender',
  contei:'contar', perdido:'perder', encontrado:'encontrar', ouviu:'ouvir', linhas:'linha',
  paguei:'pagar', histórias:'história', traga:'trazer', usa:'usar', leve:'levar', comprado:'comprar',
  trazido:'trazer', reconheci:'reconhecer',
  é:'ser', tem:'ter', corta:'cortar', põe:'pôr', bebe:'beber', vai:'ir', quis:'querer',
  tinha:'ter', ovos:'ovo', cortou:'cortar', pedaços:'pedaço', pequenos:'pequeno',
  fez:'fazer', estava:'estar', preparou:'preparar', chegou:'chegar', tinham:'ter',
  bolos:'bolo', pessoas:'pessoa', fazia:'fazer', ficava:'ficar', havia:'haver',
  tentei:'tentar', segui:'seguir', instruções:'instrução', faltava:'faltar',
  bebia:'beber', 'lembrei-me':'lembrar', costumava:'costumar', descasquei:'descascar',
  pus:'pôr', cheirava:'cheirar', entra:'entrar', quer:'querer', custa:'custar',
  euros:'euro', compra:'comprar', paga:'pagar', recebe:'receber', comprei:'comprar',
  experimentou:'experimentar', era:'ser', voltei:'voltar', pedi:'pedir', procurou:'procurar',
  voltou:'voltar', cores:'cor', escolhi:'escolher', serviu:'servir', vi:'ver',
  parecia:'parecer', faltasse:'faltar', pediu:'pedir', preparava:'preparar',
  reparei:'reparar', botões:'botão', perguntei:'perguntar', podia:'poder',
  resolvesse:'resolver', sorriu:'sorrir', aceitou:'aceitar', disse:'dizer', custavam:'custar',
};

export const readingTerms = [...new Set([...Object.keys(meanings), ...Object.values(baseForms)])];

export function matchWords(rows) {
  const dictionary = new Map(rows.map(row => [row.term.toLowerCase(), row]));
  return Object.fromEntries(Object.keys(meanings).map(word =>
    [word, dictionary.get(word) ?? dictionary.get(baseForms[word]) ?? null]));
}
