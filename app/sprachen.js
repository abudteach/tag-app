// Gemeinsamer Kurs für sechs Sprachen. Zeilen: Deutsch | Englisch | Italienisch | Spanisch | Portugiesisch (Portugal) | Französisch.
// Klammern sind Hinweise für Lernende und gehören nicht zum gesprochenen Text. A: und B: sind Gespräche.
const SPALTE = { de: 0, en: 1, it: 2, es: 3, pt: 4, fr: 5 };
const GRUND = `# Begrüßen|Greetings
Hallo|Hello|Ciao|Hola|Olá|Salut
Guten Morgen|Good morning|Buongiorno|Buenos días|Bom dia|Bonjour
Gute Nacht|Good night|Buonanotte|Buenas noches|Boa noite|Bonne nuit
Wie geht es dir?|How are you?|Come stai?|¿Cómo estás?|Como estás?|Comment vas-tu ?
Mir geht es gut|I'm fine|Sto bene|Estoy bien|Estou bem|Je vais bien
Und dir?|And you?|E tu?|¿Y tú?|E tu?|Et toi ?
Bis bald|See you soon|A presto|Hasta pronto|Até breve|À bientôt
Auf Wiedersehen|Goodbye|Arrivederci|Adiós|Adeus|Au revoir
A:Hallo, wie geht es dir?|Hello, how are you?|Ciao, come stai?|Hola, ¿cómo estás?|Olá, como estás?|Salut, comment vas-tu ?
B:Mir geht es gut, danke. Und dir?|I'm fine, thanks. And you?|Sto bene, grazie. E tu?|Estoy bien, gracias. ¿Y tú?|Estou bem, obrigado. E tu?|Je vais bien, merci. Et toi ?
A:Auch gut. Ich muss los|I'm fine too. I have to go|Bene anch'io. Devo andare|Yo también estoy bien. Me tengo que ir|Também estou bem. Tenho de ir|Moi aussi. Je dois y aller
B:Bis bald!|See you soon!|A presto!|¡Hasta pronto!|Até breve!|À bientôt !
# Höflich sein|Being polite
Danke|Thank you|Grazie|Gracias|Obrigado|Merci
Bitte (wenn du um etwas bittest)|Please|Per favore|Por favor|Por favor|S'il te plaît
Gern geschehen|You're welcome|Prego|De nada|De nada|De rien
Ja|Yes|Sì|Sí|Sim|Oui
Nein|No|No|No|Não|Non
Entschuldigung|Excuse me|Scusa|Perdona|Desculpa|Excuse-moi
Es tut mir leid|I'm sorry|Mi dispiace|Lo siento|Lamento|Je suis désolé
Kein Problem|No problem|Nessun problema|No hay problema|Não há problema|Pas de problème
A:Entschuldigung, ist hier frei?|Excuse me, is this seat free?|Scusa, è libero qui?|Perdona, ¿está libre?|Desculpa, está livre?|Excuse-moi, c'est libre ?
B:Ja, natürlich|Yes, of course|Sì, certo|Sí, claro|Sim, claro|Oui, bien sûr
A:Vielen Dank|Thank you very much|Grazie mille|Muchas gracias|Muito obrigado|Merci beaucoup
B:Gern geschehen|You're welcome|Prego|De nada|De nada|De rien
# Sich vorstellen|Introducing yourself
Wie heißt du?|What's your name?|Come ti chiami?|¿Cómo te llamas?|Como te chamas?|Comment tu t'appelles ?
Ich heiße Sam|My name is Sam|Mi chiamo Sam|Me llamo Sam|Chamo-me Sam|Je m'appelle Sam
Freut mich|Nice to meet you|Piacere|Encantado|Muito prazer|Enchanté
Woher kommst du?|Where are you from?|Di dove sei?|¿De dónde eres?|De onde és?|Tu viens d'où ?
Ich komme aus Deutschland|I'm from Germany|Vengo dalla Germania|Soy de Alemania|Sou da Alemanha|Je viens d'Allemagne
Wo wohnst du?|Where do you live?|Dove abiti?|¿Dónde vives?|Onde moras?|Tu habites où ?
Ich wohne in Berlin|I live in Berlin|Abito a Berlino|Vivo en Berlín|Moro em Berlim|J'habite à Berlin
Das ist meine Freundin Mia|This is my friend Mia|Questa è la mia amica Mia|Esta es mi amiga Mia|Esta é a minha amiga Mia|Voici mon amie Mia
A:Hallo, ich heiße Mia|Hi, my name is Mia|Ciao, mi chiamo Mia|Hola, me llamo Mia|Olá, chamo-me Mia|Salut, je m'appelle Mia
B:Freut mich, ich bin Sam|Nice to meet you, I'm Sam|Piacere, sono Sam|Encantado, soy Sam|Muito prazer, sou o Sam|Enchanté, je suis Sam
A:Woher kommst du, Sam?|Where are you from, Sam?|Di dove sei, Sam?|¿De dónde eres, Sam?|De onde és, Sam?|Tu viens d'où, Sam ?
B:Aus Deutschland, aber ich wohne in Lissabon|From Germany, but I live in Lisbon|Dalla Germania, ma abito a Lisbona|De Alemania, pero vivo en Lisboa|Da Alemanha, mas moro em Lisboa|D'Allemagne, mais j'habite à Lisbonne
# Ich, du, wir|I, you, we
ich|I|io|yo|eu|je
du|you|tu|tú|tu|tu
er|he|lui|él|ele|il
sie (eine Frau)|she|lei|ella|ela|elle
wir|we|noi|nosotros|nós|nous
ihr|you (several people)|voi|vosotros|vocês|vous
sie (mehrere)|they|loro|ellos|eles|ils
Wir sind Freunde|We are friends|Siamo amici|Somos amigos|Somos amigos|Nous sommes amis
A:Wer ist das?|Who is that?|Chi è?|¿Quién es?|Quem é?|C'est qui ?
B:Das ist Leo, mein Bruder|That's Leo, my brother|È Leo, mio fratello|Es Leo, mi hermano|É o Leo, o meu irmão|C'est Leo, mon frère
A:Und sie?|And her?|E lei?|¿Y ella?|E ela?|Et elle ?
B:Sie ist eine Freundin. Wir arbeiten zusammen|She is a friend. We work together|È un'amica. Lavoriamo insieme|Es una amiga. Trabajamos juntos|É uma amiga. Trabalhamos juntos|C'est une amie. Nous travaillons ensemble
# Zahlen und Preise|Numbers and prices
eins|one|uno|uno|um|un
zwei|two|due|dos|dois|deux
drei|three|tre|tres|três|trois
vier|four|quattro|cuatro|quatro|quatre
fünf|five|cinque|cinco|cinco|cinq
zehn|ten|dieci|diez|dez|dix
zwanzig Euro|twenty euros|venti euro|veinte euros|vinte euros|vingt euros
Wie viel kostet das?|How much is it?|Quanto costa?|¿Cuánto cuesta?|Quanto custa?|Combien ça coûte ?
A:Entschuldigung, wie viel kostet das?|Excuse me, how much is it?|Scusi, quanto costa?|Perdone, ¿cuánto cuesta?|Desculpe, quanto custa?|Excusez-moi, combien ça coûte ?
B:Fünf Euro|Five euros|Cinque euro|Cinco euros|Cinco euros|Cinq euros
A:Ich nehme zwei|I'll take two|Ne prendo due|Me llevo dos|Levo dois|J'en prends deux
B:Das macht zehn Euro|That's ten euros|Sono dieci euro|Son diez euros|São dez euros|Ça fait dix euros
# Im Café|At the café
ein Kaffee|a coffee|un caffè|un café|um café|un café
ein Wasser|a water|un'acqua|un agua|uma água|une eau
das Brot|the bread|il pane|el pan|o pão|le pain
Ich möchte einen Tee|I would like a tea|Vorrei un tè|Quisiera un té|Queria um chá|Je voudrais un thé
mit Milch|with milk|con latte|con leche|com leite|avec du lait
ohne Zucker|without sugar|senza zucchero|sin azúcar|sem açúcar|sans sucre
Die Rechnung, bitte|The bill, please|Il conto, per favore|La cuenta, por favor|A conta, por favor|L'addition, s'il vous plaît
Guten Appetit|Enjoy your meal|Buon appetito|Buen provecho|Bom apetite|Bon appétit
A:Guten Morgen, was darf es sein?|Good morning, what would you like?|Buongiorno, cosa desidera?|Buenos días, ¿qué desea?|Bom dia, o que deseja?|Bonjour, vous désirez ?
B:Einen Kaffee ohne Zucker, bitte|A coffee without sugar, please|Un caffè senza zucchero, per favore|Un café sin azúcar, por favor|Um café sem açúcar, por favor|Un café sans sucre, s'il vous plaît
A:Sonst noch etwas?|Anything else?|Qualcos'altro?|¿Algo más?|Mais alguma coisa?|Autre chose ?
B:Nein danke, das ist alles|No thanks, that's all|No grazie, è tutto|No, gracias, eso es todo|Não, obrigado, é tudo|Non merci, c'est tout
# Fragen stellen|Asking questions
Was?|What?|Che cosa?|¿Qué?|O quê?|Quoi ?
Wer?|Who?|Chi?|¿Quién?|Quem?|Qui ?
Wo?|Where?|Dove?|¿Dónde?|Onde?|Où ?
Wann?|When?|Quando?|¿Cuándo?|Quando?|Quand ?
Warum?|Why?|Perché?|¿Por qué?|Porquê?|Pourquoi ?
Wie?|How?|Come?|¿Cómo?|Como?|Comment ?
Sprichst du Englisch?|Do you speak English?|Parli inglese?|¿Hablas inglés?|Falas inglês?|Tu parles anglais ?
Ich verstehe nicht|I don't understand|Non capisco|No entiendo|Não percebo|Je ne comprends pas
A:Sprichst du Deutsch?|Do you speak German?|Parli tedesco?|¿Hablas alemán?|Falas alemão?|Tu parles allemand ?
B:Ein bisschen. Warum?|A little. Why?|Un po'. Perché?|Un poco. ¿Por qué?|Um pouco. Porquê?|Un peu. Pourquoi ?
A:Ich verstehe das Wort nicht|I don't understand the word|Non capisco la parola|No entiendo la palabra|Não percebo a palavra|Je ne comprends pas le mot
B:Kein Problem, ich helfe dir|No problem, I'll help you|Nessun problema, ti aiuto|No hay problema, te ayudo|Não há problema, eu ajudo-te|Pas de problème, je t'aide
# Den Weg finden|Finding your way
links|left|a sinistra|a la izquierda|à esquerda|à gauche
rechts|right|a destra|a la derecha|à direita|à droite
geradeaus|straight ahead|sempre dritto|todo recto|em frente|tout droit
Wo ist der Bahnhof?|Where is the train station?|Dov'è la stazione?|¿Dónde está la estación?|Onde fica a estação?|Où est la gare ?
Wo ist die Toilette?|Where is the bathroom?|Dov'è il bagno?|¿Dónde está el baño?|Onde é a casa de banho?|Où sont les toilettes ?
Es ist ganz nah|It's very close|È vicinissimo|Está muy cerca|É muito perto|C'est tout près
Es ist weit|It's far|È lontano|Está lejos|É longe|C'est loin
Eine Fahrkarte, bitte|A ticket, please|Un biglietto, per favore|Un billete, por favor|Um bilhete, por favor|Un billet, s'il vous plaît
A:Entschuldigung, wo ist der Bahnhof?|Excuse me, where is the train station?|Scusi, dov'è la stazione?|Perdone, ¿dónde está la estación?|Desculpe, onde fica a estação?|Excusez-moi, où est la gare ?
B:Geradeaus und dann links|Straight ahead and then left|Sempre dritto e poi a sinistra|Todo recto y luego a la izquierda|Em frente e depois à esquerda|Tout droit et puis à gauche
A:Ist es weit?|Is it far?|È lontano?|¿Está lejos?|É longe?|C'est loin ?
B:Nein, fünf Minuten zu Fuß|No, five minutes on foot|No, cinque minuti a piedi|No, cinco minutos a pie|Não, cinco minutos a pé|Non, cinq minutes à pied
# Uhrzeit und Tage|Time and days
heute|today|oggi|hoy|hoje|aujourd'hui
morgen|tomorrow|domani|mañana|amanhã|demain
gestern|yesterday|ieri|ayer|ontem|hier
jetzt|now|adesso|ahora|agora|maintenant
Wie spät ist es?|What time is it?|Che ore sono?|¿Qué hora es?|Que horas são?|Quelle heure est-il ?
Es ist drei Uhr|It's three o'clock|Sono le tre|Son las tres|São três horas|Il est trois heures
am Montag|on Monday|lunedì|el lunes|na segunda-feira|lundi
am Wochenende|at the weekend|nel fine settimana|el fin de semana|no fim de semana|le week-end
A:Hast du morgen Zeit?|Do you have time tomorrow?|Hai tempo domani?|¿Tienes tiempo mañana?|Tens tempo amanhã?|Tu as le temps demain ?
B:Morgen nicht, aber am Montag|Not tomorrow, but on Monday|Domani no, ma lunedì sì|Mañana no, pero el lunes sí|Amanhã não, mas na segunda-feira sim|Pas demain, mais lundi oui
A:Um drei Uhr?|At three o'clock?|Alle tre?|¿A las tres?|Às três horas?|À trois heures ?
B:Perfekt, bis Montag|Perfect, see you on Monday|Perfetto, a lunedì|Perfecto, hasta el lunes|Perfeito, até segunda-feira|Parfait, à lundi
# Familie|Family
meine Mutter|my mother|mia madre|mi madre|a minha mãe|ma mère
mein Vater|my father|mio padre|mi padre|o meu pai|mon père
meine Schwester|my sister|mia sorella|mi hermana|a minha irmã|ma sœur
mein Bruder|my brother|mio fratello|mi hermano|o meu irmão|mon frère
die Kinder|the children|i bambini|los niños|as crianças|les enfants
Bist du verheiratet?|Are you married?|Sei sposato?|¿Estás casado?|És casado?|Tu es marié ?
Ich habe zwei Geschwister|I have two siblings|Ho due fratelli|Tengo dos hermanos|Tenho dois irmãos|J'ai deux frères et sœurs
Meine Familie ist groß|My family is big|La mia famiglia è grande|Mi familia es grande|A minha família é grande|Ma famille est grande
A:Hast du Geschwister?|Do you have any siblings?|Hai fratelli o sorelle?|¿Tienes hermanos?|Tens irmãos?|Tu as des frères et sœurs ?
B:Ja, eine Schwester und einen Bruder|Yes, a sister and a brother|Sì, una sorella e un fratello|Sí, una hermana y un hermano|Sim, uma irmã e um irmão|Oui, une sœur et un frère
A:Wie alt sind sie?|How old are they?|Quanti anni hanno?|¿Cuántos años tienen?|Que idade têm?|Ils ont quel âge ?
B:Meine Schwester ist zwanzig|My sister is twenty|Mia sorella ha vent'anni|Mi hermana tiene veinte años|A minha irmã tem vinte anos|Ma sœur a vingt ans
# Einkaufen|Shopping
Ich suche ein Hemd|I'm looking for a shirt|Cerco una camicia|Busco una camisa|Procuro uma camisa|Je cherche une chemise
Haben Sie das in Blau?|Do you have this in blue?|Ce l'ha in blu?|¿Lo tiene en azul?|Tem isto em azul?|Vous l'avez en bleu ?
zu teuer|too expensive|troppo caro|demasiado caro|demasiado caro|trop cher
zu klein|too small|troppo piccolo|demasiado pequeño|demasiado pequeno|trop petit
größer|bigger|più grande|más grande|maior|plus grand
Kann ich mit Karte zahlen?|Can I pay by card?|Posso pagare con la carta?|¿Puedo pagar con tarjeta?|Posso pagar com cartão?|Je peux payer par carte ?
Ich schaue nur|I'm just looking|Do solo un'occhiata|Solo estoy mirando|Estou só a ver|Je regarde seulement
Das gefällt mir|I like this|Mi piace|Me gusta|Gosto disto|Ça me plaît
A:Kann ich Ihnen helfen?|Can I help you?|Posso aiutarla?|¿Puedo ayudarle?|Posso ajudar?|Je peux vous aider ?
B:Ja, ich suche eine Jacke|Yes, I'm looking for a jacket|Sì, cerco una giacca|Sí, busco una chaqueta|Sim, procuro um casaco|Oui, je cherche une veste
A:Gefällt Ihnen diese?|Do you like this one?|Le piace questa?|¿Le gusta esta?|Gosta deste?|Celle-ci vous plaît ?
B:Ja, aber sie ist zu teuer|Yes, but it's too expensive|Sì, ma è troppo cara|Sí, pero es demasiado cara|Sim, mas é demasiado caro|Oui, mais elle est trop chère
# Essen gehen|Eating out
Ich habe Hunger|I'm hungry|Ho fame|Tengo hambre|Tenho fome|J'ai faim
Ich habe Durst|I'm thirsty|Ho sete|Tengo sed|Tenho sede|J'ai soif
ein Tisch für zwei|a table for two|un tavolo per due|una mesa para dos|uma mesa para dois|une table pour deux
Was empfehlen Sie?|What do you recommend?|Che cosa consiglia?|¿Qué recomienda?|O que recomenda?|Qu'est-ce que vous conseillez ?
Ich esse kein Fleisch|I don't eat meat|Non mangio carne|No como carne|Não como carne|Je ne mange pas de viande
das Hähnchen|the chicken|il pollo|el pollo|o frango|le poulet
der Fisch|the fish|il pesce|el pescado|o peixe|le poisson
Es schmeckt sehr gut|It tastes very good|È molto buono|Está muy rico|É muito bom|C'est très bon
A:Einen Tisch für zwei, bitte|A table for two, please|Un tavolo per due, per favore|Una mesa para dos, por favor|Uma mesa para dois, por favor|Une table pour deux, s'il vous plaît
B:Gern, hier am Fenster|Of course, here by the window|Volentieri, qui vicino alla finestra|Claro, aquí junto a la ventana|Claro, aqui à janela|Avec plaisir, ici près de la fenêtre
A:Was empfehlen Sie heute?|What do you recommend today?|Che cosa consiglia oggi?|¿Qué recomienda hoy?|O que recomenda hoje?|Qu'est-ce que vous conseillez aujourd'hui ?
B:Der Fisch ist sehr frisch|The fish is very fresh|Il pesce è freschissimo|El pescado está muy fresco|O peixe está muito fresco|Le poisson est très frais
# Zu Hause|At home
das Haus|the house|la casa|la casa|a casa|la maison
die Küche|the kitchen|la cucina|la cocina|a cozinha|la cuisine
das Schlafzimmer|the bedroom|la camera da letto|el dormitorio|o quarto|la chambre
Wo ist der Schlüssel?|Where is the key?|Dov'è la chiave?|¿Dónde está la llave?|Onde está a chave?|Où est la clé ?
Mach bitte die Tür zu|Please close the door|Chiudi la porta, per favore|Cierra la puerta, por favor|Fecha a porta, por favor|Ferme la porte, s'il te plaît
Ich bin zu Hause|I'm at home|Sono a casa|Estoy en casa|Estou em casa|Je suis à la maison
Das Fenster ist offen|The window is open|La finestra è aperta|La ventana está abierta|A janela está aberta|La fenêtre est ouverte
Ich koche heute|I'm cooking today|Oggi cucino io|Hoy cocino yo|Hoje cozinho eu|Je cuisine aujourd'hui
A:Wo bist du?|Where are you?|Dove sei?|¿Dónde estás?|Onde estás?|Tu es où ?
B:Ich bin zu Hause, in der Küche|I'm at home, in the kitchen|Sono a casa, in cucina|Estoy en casa, en la cocina|Estou em casa, na cozinha|Je suis à la maison, dans la cuisine
A:Kochst du etwas?|Are you cooking something?|Stai cucinando qualcosa?|¿Estás cocinando algo?|Estás a cozinhar alguma coisa?|Tu cuisines quelque chose ?
B:Ja, Reis mit Hähnchen|Yes, rice with chicken|Sì, riso con pollo|Sí, arroz con pollo|Sim, arroz com frango|Oui, du riz avec du poulet
# Mein Tag|My day
Ich stehe um sieben auf|I get up at seven|Mi alzo alle sette|Me levanto a las siete|Levanto-me às sete|Je me lève à sept heures
Ich frühstücke|I have breakfast|Faccio colazione|Desayuno|Tomo o pequeno-almoço|Je prends le petit déjeuner
Ich gehe zur Arbeit|I go to work|Vado al lavoro|Voy al trabajo|Vou para o trabalho|Je vais au travail
Ich habe viel zu tun|I have a lot to do|Ho molto da fare|Tengo mucho que hacer|Tenho muito que fazer|J'ai beaucoup à faire
Ich mache Pause|I'm taking a break|Faccio una pausa|Hago una pausa|Faço uma pausa|Je fais une pause
Ich bin müde|I'm tired|Sono stanco|Estoy cansado|Estou cansado|Je suis fatigué
Ich gehe schlafen|I'm going to bed|Vado a dormire|Me voy a dormir|Vou dormir|Je vais me coucher
jeden Tag|every day|ogni giorno|todos los días|todos os dias|tous les jours
A:Wann stehst du auf?|When do you get up?|A che ora ti alzi?|¿A qué hora te levantas?|A que horas te levantas?|Tu te lèves à quelle heure ?
B:Jeden Tag um sechs|Every day at six|Ogni giorno alle sei|Todos los días a las seis|Todos os dias às seis|Tous les jours à six heures
A:So früh! Bist du nicht müde?|So early! Aren't you tired?|Così presto! Non sei stanco?|¡Tan temprano! ¿No estás cansado?|Tão cedo! Não estás cansado?|Si tôt ! Tu n'es pas fatigué ?
B:Nein, ich gehe früh schlafen|No, I go to bed early|No, vado a dormire presto|No, me acuesto temprano|Não, deito-me cedo|Non, je me couche tôt
# Wetter und Freizeit|Weather and free time
Die Sonne scheint|The sun is shining|C'è il sole|Hace sol|Está sol|Il y a du soleil
Es regnet|It's raining|Piove|Llueve|Está a chover|Il pleut
Es ist kalt|It's cold|Fa freddo|Hace frío|Está frio|Il fait froid
Es ist heiß|It's hot|Fa caldo|Hace calor|Está calor|Il fait chaud
Ich lese gern|I like reading|Mi piace leggere|Me gusta leer|Gosto de ler|J'aime lire
Ich höre Musik|I'm listening to music|Ascolto musica|Escucho música|Ouço música|J'écoute de la musique
Gehen wir spazieren?|Shall we go for a walk?|Andiamo a fare una passeggiata?|¿Vamos a pasear?|Vamos passear?|On va se promener ?
Ich treibe Sport|I do sports|Faccio sport|Hago deporte|Faço desporto|Je fais du sport
A:Was machst du am Wochenende?|What are you doing at the weekend?|Che cosa fai nel fine settimana?|¿Qué haces el fin de semana?|O que fazes no fim de semana?|Tu fais quoi ce week-end ?
B:Wenn die Sonne scheint, gehe ich an den Strand|If the sun is shining, I'll go to the beach|Se c'è il sole, vado in spiaggia|Si hace sol, voy a la playa|Se estiver sol, vou à praia|S'il y a du soleil, je vais à la plage
A:Und wenn es regnet?|And if it rains?|E se piove?|¿Y si llueve?|E se chover?|Et s'il pleut ?
B:Dann bleibe ich zu Hause und lese|Then I'll stay at home and read|Allora resto a casa e leggo|Entonces me quedo en casa y leo|Então fico em casa e leio|Alors je reste à la maison et je lis
# Sich verabreden|Making plans
Ich rufe dich an|I'll call you|Ti chiamo|Te llamo|Eu ligo-te|Je t'appelle
Schick mir eine Nachricht|Send me a message|Mandami un messaggio|Mándame un mensaje|Manda-me uma mensagem|Envoie-moi un message
Wo treffen wir uns?|Where shall we meet?|Dove ci vediamo?|¿Dónde nos vemos?|Onde nos encontramos?|On se retrouve où ?
Ich komme später|I'll come later|Arrivo più tardi|Llego más tarde|Chego mais tarde|J'arrive plus tard
Ich bin gleich da|I'll be right there|Arrivo subito|Ya llego|Estou quase a chegar|J'arrive tout de suite
Das passt mir gut|That works for me|Per me va bene|Me viene bien|Para mim está bem|Ça me va
Leider kann ich nicht|Unfortunately I can't|Purtroppo non posso|Por desgracia no puedo|Infelizmente não posso|Malheureusement, je ne peux pas
Mein Akku ist leer|My battery is dead|Ho la batteria scarica|Me he quedado sin batería|Estou sem bateria|Je n'ai plus de batterie
A:Wo bist du? Ich warte schon|Where are you? I'm already waiting|Dove sei? Sto già aspettando|¿Dónde estás? Ya estoy esperando|Onde estás? Já estou à espera|Tu es où ? J'attends déjà
B:Entschuldige, der Bus hat Verspätung|Sorry, the bus is late|Scusami, l'autobus è in ritardo|Perdona, el autobús llega tarde|Desculpa, o autocarro está atrasado|Désolé, le bus est en retard
A:Kein Problem, ich bestelle schon mal|No problem, I'll go ahead and order|Nessun problema, intanto ordino|No pasa nada, voy pidiendo|Não faz mal, vou pedindo|Pas de problème, je commande déjà
B:Danke, ich bin in zehn Minuten da|Thanks, I'll be there in ten minutes|Grazie, arrivo tra dieci minuti|Gracias, llego en diez minutos|Obrigado, chego em dez minutos|Merci, j'arrive dans dix minutes
# Arbeit|Work
Was machst du beruflich?|What do you do for a living?|Che lavoro fai?|¿A qué te dedicas?|O que fazes na vida?|Tu fais quoi dans la vie ?
Ich arbeite in einer Firma|I work for a company|Lavoro in un'azienda|Trabajo en una empresa|Trabalho numa empresa|Je travaille dans une entreprise
Ich bin selbstständig|I'm self-employed|Lavoro in proprio|Trabajo por cuenta propia|Trabalho por conta própria|Je travaille à mon compte
Ich arbeite von zu Hause|I work from home|Lavoro da casa|Trabajo desde casa|Trabalho a partir de casa|Je travaille à la maison
Ich habe eine Besprechung|I have a meeting|Ho una riunione|Tengo una reunión|Tenho uma reunião|J'ai une réunion
Das muss bis Freitag fertig sein|It has to be ready by Friday|Deve essere pronto entro venerdì|Tiene que estar listo para el viernes|Tem de estar pronto até sexta-feira|Ça doit être prêt pour vendredi
Ich mag meine Kollegen|I like my colleagues|Mi piacciono i miei colleghi|Me gustan mis compañeros|Gosto dos meus colegas|J'aime bien mes collègues
Kannst du mir dabei helfen?|Can you help me with this?|Mi puoi aiutare con questo?|¿Me puedes ayudar con esto?|Podes ajudar-me com isto?|Tu peux m'aider avec ça ?
A:Arbeitest du gern von zu Hause?|Do you like working from home?|Ti piace lavorare da casa?|¿Te gusta trabajar desde casa?|Gostas de trabalhar a partir de casa?|Tu aimes travailler à la maison ?
B:Ja, aber ich vermisse meine Kollegen|Yes, but I miss my colleagues|Sì, ma mi mancano i miei colleghi|Sí, pero echo de menos a mis compañeros|Sim, mas sinto falta dos meus colegas|Oui, mais mes collègues me manquent
A:Und wie viele Stunden arbeitest du?|And how many hours do you work?|E quante ore lavori?|¿Y cuántas horas trabajas?|E quantas horas trabalhas?|Et tu travailles combien d'heures ?
B:Meistens acht, manchmal mehr|Usually eight, sometimes more|Di solito otto, a volte di più|Normalmente ocho, a veces más|Normalmente oito, às vezes mais|En général huit, parfois plus
# Reisen|Travelling
Ich habe ein Zimmer reserviert|I have booked a room|Ho prenotato una camera|He reservado una habitación|Reservei um quarto|J'ai réservé une chambre
für drei Nächte|for three nights|per tre notti|para tres noches|para três noites|pour trois nuits
Wann fährt der nächste Zug?|When does the next train leave?|Quando parte il prossimo treno?|¿Cuándo sale el próximo tren?|Quando parte o próximo comboio?|Quand part le prochain train ?
Der Flug hat Verspätung|The flight is delayed|Il volo è in ritardo|El vuelo tiene retraso|O voo está atrasado|Le vol est en retard
Ich habe meinen Koffer verloren|I have lost my suitcase|Ho perso la valigia|He perdido la maleta|Perdi a minha mala|J'ai perdu ma valise
Ist das Frühstück inbegriffen?|Is breakfast included?|La colazione è inclusa?|¿El desayuno está incluido?|O pequeno-almoço está incluído?|Le petit déjeuner est compris ?
Ich bleibe eine Woche|I'm staying for a week|Resto una settimana|Me quedo una semana|Fico uma semana|Je reste une semaine
Was muss man hier gesehen haben?|What should you see here?|Che cosa bisogna vedere qui?|¿Qué hay que ver aquí?|O que é que se deve ver aqui?|Qu'est-ce qu'il faut voir ici ?
A:Guten Abend, ich habe ein Zimmer reserviert|Good evening, I have booked a room|Buonasera, ho prenotato una camera|Buenas tardes, he reservado una habitación|Boa noite, reservei um quarto|Bonsoir, j'ai réservé une chambre
B:Auf welchen Namen?|Under what name?|A che nome?|¿A nombre de quién?|Em que nome?|À quel nom ?
A:Weber. Für drei Nächte|Weber. For three nights|Weber. Per tre notti|Weber. Para tres noches|Weber. Para três noites|Weber. Pour trois nuits
B:Hier ist Ihr Schlüssel. Das Frühstück ist um acht|Here is your key. Breakfast is at eight|Ecco la chiave. La colazione è alle otto|Aquí tiene la llave. El desayuno es a las ocho|Aqui tem a chave. O pequeno-almoço é às oito|Voici votre clé. Le petit déjeuner est à huit heures
# Beim Arzt|At the doctor's
Mir geht es nicht gut|I don't feel well|Non mi sento bene|No me encuentro bien|Não me sinto bem|Je ne me sens pas bien
Ich habe Kopfschmerzen|I have a headache|Ho mal di testa|Me duele la cabeza|Dói-me a cabeça|J'ai mal à la tête
Mir tut der Rücken weh|My back hurts|Mi fa male la schiena|Me duele la espalda|Doem-me as costas|J'ai mal au dos
Ich habe Fieber|I have a fever|Ho la febbre|Tengo fiebre|Tenho febre|J'ai de la fièvre
seit zwei Tagen|for two days|da due giorni|desde hace dos días|há dois dias|depuis deux jours
Ich brauche einen Arzt|I need a doctor|Ho bisogno di un medico|Necesito un médico|Preciso de um médico|J'ai besoin d'un médecin
Wo ist die nächste Apotheke?|Where is the nearest pharmacy?|Dov'è la farmacia più vicina?|¿Dónde está la farmacia más cercana?|Onde fica a farmácia mais próxima?|Où est la pharmacie la plus proche ?
Gute Besserung|Get well soon|Buona guarigione|Que te mejores|As melhoras|Bon rétablissement
A:Was fehlt Ihnen?|What's the matter?|Che cosa si sente?|¿Qué le pasa?|O que é que tem?|Qu'est-ce qui ne va pas ?
B:Ich habe seit zwei Tagen Fieber|I've had a fever for two days|Ho la febbre da due giorni|Tengo fiebre desde hace dos días|Tenho febre há dois dias|J'ai de la fièvre depuis deux jours
A:Trinken Sie viel und ruhen Sie sich aus|Drink a lot and get some rest|Beva molto e si riposi|Beba mucho y descanse|Beba muitos líquidos e descanse|Buvez beaucoup et reposez-vous
B:Danke. Brauche ich ein Rezept?|Thank you. Do I need a prescription?|Grazie. Ho bisogno di una ricetta?|Gracias. ¿Necesito una receta?|Obrigado. Preciso de uma receita?|Merci. J'ai besoin d'une ordonnance ?
# Was gestern war|What happened yesterday
Gestern war ich im Kino|Yesterday I was at the cinema|Ieri sono stato al cinema|Ayer estuve en el cine|Ontem estive no cinema|Hier, j'étais au cinéma
Ich habe viel gearbeitet|I worked a lot|Ho lavorato molto|He trabajado mucho|Trabalhei muito|J'ai beaucoup travaillé
Wir haben zusammen gegessen|We ate together|Abbiamo mangiato insieme|Comimos juntos|Comemos juntos|Nous avons mangé ensemble
Was hast du gemacht?|What did you do?|Che cosa hai fatto?|¿Qué hiciste?|O que fizeste?|Qu'est-ce que tu as fait ?
Ich habe es vergessen|I forgot it|L'ho dimenticato|Lo he olvidado|Esqueci-me disso|Je l'ai oublié
Es hat Spaß gemacht|It was fun|È stato divertente|Fue divertido|Foi divertido|C'était amusant
letzte Woche|last week|la settimana scorsa|la semana pasada|na semana passada|la semaine dernière
vor einem Jahr|a year ago|un anno fa|hace un año|há um ano|il y a un an
A:Wie war dein Wochenende?|How was your weekend?|Com'è andato il fine settimana?|¿Qué tal el fin de semana?|Como foi o teu fim de semana?|Comment s'est passé ton week-end ?
B:Schön. Wir waren am Strand|Nice. We were at the beach|Bello. Siamo stati in spiaggia|Muy bien. Estuvimos en la playa|Foi bom. Estivemos na praia|Super. Nous étions à la plage
A:Und was habt ihr abends gemacht?|And what did you do in the evening?|E la sera che cosa avete fatto?|¿Y qué hicisteis por la noche?|E o que fizeram à noite?|Et qu'est-ce que vous avez fait le soir ?
B:Wir haben gekocht und lange geredet|We cooked and talked for a long time|Abbiamo cucinato e parlato a lungo|Cocinamos y hablamos mucho rato|Cozinhámos e conversámos muito tempo|Nous avons cuisiné et parlé longtemps
# Pläne und Träume|Plans and dreams
Nächstes Jahr ziehe ich um|Next year I'm moving|L'anno prossimo mi trasferisco|El año que viene me mudo|No próximo ano vou mudar de casa|L'année prochaine, je déménage
Ich möchte ein Unternehmen gründen|I want to start a business|Voglio fondare un'azienda|Quiero montar una empresa|Quero abrir uma empresa|Je veux créer une entreprise
Ich habe vor, mehr zu lesen|I plan to read more|Ho intenzione di leggere di più|Tengo pensado leer más|Tenciono ler mais|J'ai l'intention de lire plus
Vielleicht klappt es|Maybe it will work|Forse funziona|Quizás funcione|Talvez resulte|Peut-être que ça marchera
Das ist mein Ziel|That's my goal|Questo è il mio obiettivo|Ese es mi objetivo|Esse é o meu objetivo|C'est mon objectif
so bald wie möglich|as soon as possible|il prima possibile|lo antes posible|o mais cedo possível|dès que possible
Ich freue mich darauf|I'm looking forward to it|Non vedo l'ora|Tengo muchas ganas|Estou ansioso por isso|Je m'en réjouis
Wovon träumst du?|What do you dream of?|Che cosa sogni?|¿Con qué sueñas?|Com que sonhas?|De quoi rêves-tu ?
A:Was hast du nächstes Jahr vor?|What are your plans for next year?|Che programmi hai per l'anno prossimo?|¿Qué planes tienes para el año que viene?|Que planos tens para o próximo ano?|Tu as quels projets pour l'année prochaine ?
B:Ich möchte ein Unternehmen gründen|I want to start a business|Voglio fondare un'azienda|Quiero montar una empresa|Quero abrir uma empresa|Je veux créer une entreprise
A:Mutig! Hast du schon eine Idee?|That's brave! Do you have an idea yet?|Che coraggio! Hai già un'idea?|¡Qué valiente! ¿Ya tienes una idea?|Que coragem! Já tens uma ideia?|Quel courage ! Tu as déjà une idée ?
B:Ja, und ich fange klein an|Yes, and I'm starting small|Sì, e comincio in piccolo|Sí, y empiezo poco a poco|Sim, e começo aos poucos|Oui, et je commence petit
# Deine Meinung sagen|Giving your opinion
Ich finde, du hast recht|I think you're right|Penso che tu abbia ragione|Creo que tienes razón|Acho que tens razão|Je pense que tu as raison
Ich bin anderer Meinung|I disagree|Non sono d'accordo|No estoy de acuerdo|Não concordo|Je ne suis pas d'accord
Das stimmt|That's true|È vero|Es verdad|É verdade|C'est vrai
Es kommt darauf an|It depends|Dipende|Depende|Depende|Ça dépend
Es ist mir egal|I don't mind|Per me è uguale|Me da igual|Tanto me faz|Ça m'est égal
Meiner Meinung nach ist es wichtig|In my opinion, it's important|Secondo me è importante|En mi opinión, es importante|Na minha opinião, é importante|À mon avis, c'est important
Das ist eine gute Idee|That's a good idea|È una buona idea|Es una buena idea|É uma boa ideia|C'est une bonne idée
Ich bin mir nicht sicher|I'm not sure|Non sono sicuro|No estoy seguro|Não tenho a certeza|Je ne suis pas sûr
A:Wie findest du den Plan?|What do you think of the plan?|Che ne pensi del piano?|¿Qué te parece el plan?|O que achas do plano?|Que penses-tu du plan ?
B:Gut, aber ich bin mir nicht sicher|Good, but I'm not sure|Buono, ma non sono sicuro|Bien, pero no estoy seguro|Bom, mas não tenho a certeza|Bien, mais je ne suis pas sûr
A:Warum? Was stört dich?|Why? What bothers you?|Perché? Che cosa non ti convince?|¿Por qué? ¿Qué no te convence?|Porquê? O que é que não te convence?|Pourquoi ? Qu'est-ce qui te gêne ?
B:Er ist gut, aber zu teuer|It's good, but too expensive|È buono, ma troppo caro|Es bueno, pero demasiado caro|É bom, mas demasiado caro|Il est bien, mais trop cher
# Gefühle|Feelings
Ich bin glücklich|I'm happy|Sono felice|Estoy feliz|Estou feliz|Je suis heureux
Ich bin traurig|I'm sad|Sono triste|Estoy triste|Estou triste|Je suis triste
Ich mache mir Sorgen|I'm worried|Sono preoccupato|Estoy preocupado|Estou preocupado|Je suis inquiet
Ich bin stolz auf dich|I'm proud of you|Sono orgoglioso di te|Estoy orgulloso de ti|Tenho orgulho em ti|Je suis fier de toi
Ich habe keine Angst|I'm not afraid|Non ho paura|No tengo miedo|Não tenho medo|Je n'ai pas peur
Ich vermisse dich|I miss you|Mi manchi|Te echo de menos|Tenho saudades tuas|Tu me manques
Beruhige dich|Calm down|Calmati|Cálmate|Acalma-te|Calme-toi
Alles wird gut|Everything will be fine|Andrà tutto bene|Todo irá bien|Vai correr tudo bem|Tout ira bien
A:Was ist los? Du bist so still|What's wrong? You're so quiet|Che succede? Sei così silenzioso|¿Qué pasa? Estás muy callado|O que se passa? Estás tão calado|Qu'est-ce qu'il y a ? Tu es si silencieux
B:Ich mache mir Sorgen um die Prüfung|I'm worried about the exam|Sono preoccupato per l'esame|Estoy preocupado por el examen|Estou preocupado com o exame|Je suis inquiet pour l'examen
A:Du hast viel gelernt. Alles wird gut|You've studied a lot. Everything will be fine|Hai studiato molto. Andrà tutto bene|Has estudiado mucho. Todo irá bien|Estudaste muito. Vai correr tudo bem|Tu as beaucoup travaillé. Tout ira bien
B:Danke, das hilft mir|Thanks, that helps me|Grazie, mi aiuta|Gracias, eso me ayuda|Obrigado, isso ajuda-me|Merci, ça m'aide
# Probleme lösen|Solving problems
Etwas funktioniert nicht|Something isn't working|Qualcosa non funziona|Algo no funciona|Alguma coisa não funciona|Quelque chose ne marche pas
Ich habe mich verlaufen|I'm lost|Mi sono perso|Me he perdido|Perdi-me|Je me suis perdu
Können Sie das wiederholen?|Can you repeat that?|Può ripetere?|¿Puede repetirlo?|Pode repetir?|Vous pouvez répéter ?
Sprechen Sie bitte langsamer|Please speak more slowly|Parli più lentamente, per favore|Hable más despacio, por favor|Fale mais devagar, por favor|Parlez plus lentement, s'il vous plaît
Was bedeutet das?|What does that mean?|Che cosa significa?|¿Qué significa eso?|O que significa isso?|Qu'est-ce que ça veut dire ?
Ich brauche Hilfe|I need help|Ho bisogno di aiuto|Necesito ayuda|Preciso de ajuda|J'ai besoin d'aide
Mein Geldbeutel ist weg|My wallet is gone|Il mio portafoglio è sparito|Mi cartera ha desaparecido|A minha carteira desapareceu|Mon portefeuille a disparu
Wir finden eine Lösung|We'll find a solution|Troveremo una soluzione|Encontraremos una solución|Vamos encontrar uma solução|Nous trouverons une solution
A:Ich brauche Hilfe. Mein Geldbeutel ist weg|I need help. My wallet is gone|Ho bisogno di aiuto. Il mio portafoglio è sparito|Necesito ayuda. Mi cartera ha desaparecido|Preciso de ajuda. A minha carteira desapareceu|J'ai besoin d'aide. Mon portefeuille a disparu
B:Wo haben Sie ihn zuletzt gesehen?|Where did you last see it?|Dove l'ha visto l'ultima volta?|¿Dónde la vio por última vez?|Onde a viu pela última vez?|Où l'avez-vous vu pour la dernière fois ?
A:Im Café, vor einer Stunde|In the café, an hour ago|Al bar, un'ora fa|En la cafetería, hace una hora|No café, há uma hora|Au café, il y a une heure
B:Rufen wir dort an|Let's call them|Telefoniamo al bar|Llamemos allí|Vamos ligar para lá|Appelons là-bas
# Geschichten erzählen|Telling stories
Als ich klein war, lebten wir auf dem Land|When I was little, we lived in the country|Quando ero piccolo, vivevamo in campagna|Cuando era pequeño, vivíamos en el campo|Quando era pequeno, vivíamos no campo|Quand j'étais petit, nous vivions à la campagne
Plötzlich klingelte das Telefon|Suddenly the phone rang|All'improvviso è squillato il telefono|De repente sonó el teléfono|De repente, o telefone tocou|Soudain, le téléphone a sonné
Zuerst habe ich nichts verstanden|At first I didn't understand anything|All'inizio non ho capito niente|Al principio no entendí nada|No início não percebi nada|Au début, je n'ai rien compris
Am Ende ging alles gut|In the end everything went well|Alla fine è andato tutto bene|Al final todo salió bien|No fim correu tudo bem|À la fin, tout s'est bien passé
Das werde ich nie vergessen|I'll never forget that|Non lo dimenticherò mai|Nunca lo olvidaré|Nunca me vou esquecer disso|Je ne l'oublierai jamais
Stell dir vor, was passiert ist|Imagine what happened|Immagina che cosa è successo|Imagina lo que ha pasado|Imagina o que aconteceu|Imagine ce qui s'est passé
in der Zwischenzeit|in the meantime|nel frattempo|mientras tanto|entretanto|entre-temps
Und dann?|And then?|E poi?|¿Y entonces?|E depois?|Et ensuite ?
A:Stell dir vor, was mir gestern passiert ist|Imagine what happened to me yesterday|Immagina che cosa mi è successo ieri|Imagina lo que me pasó ayer|Imagina o que me aconteceu ontem|Imagine ce qui m'est arrivé hier
B:Erzähl! Was war los?|Tell me! What happened?|Racconta! Che cosa è successo?|¡Cuenta! ¿Qué pasó?|Conta! O que foi?|Raconte ! Qu'est-ce qui s'est passé ?
A:Ich bin in den falschen Zug gestiegen|I got on the wrong train|Sono salito sul treno sbagliato|Me subí al tren equivocado|Apanhei o comboio errado|Je suis monté dans le mauvais train
B:Und dann? Wie bist du nach Hause gekommen?|And then? How did you get home?|E poi? Come sei tornato a casa?|¿Y entonces? ¿Cómo volviste a casa?|E depois? Como voltaste para casa?|Et ensuite ? Comment es-tu rentré chez toi ?
# Wenn und dann|If and then
Wenn ich Zeit hätte, würde ich mehr reisen|If I had time, I would travel more|Se avessi tempo, viaggerei di più|Si tuviera tiempo, viajaría más|Se tivesse tempo, viajaria mais|Si j'avais le temps, je voyagerais plus
Wenn du willst, kommen wir mit|If you want, we'll come with you|Se vuoi, veniamo con te|Si quieres, vamos contigo|Se quiseres, vamos contigo|Si tu veux, nous venons avec toi
An deiner Stelle würde ich warten|If I were you, I would wait|Al tuo posto aspetterei|Yo en tu lugar esperaría|No teu lugar, eu esperava|À ta place, j'attendrais
Ich hätte es anders gemacht|I would have done it differently|Io l'avrei fatto diversamente|Yo lo habría hecho de otra manera|Eu teria feito de outra maneira|Je l'aurais fait autrement
falls es regnet|in case it rains|in caso di pioggia|por si llueve|caso chova|au cas où il pleuvrait
Das wäre schön|That would be nice|Sarebbe bello|Sería bonito|Seria bom|Ce serait bien
obwohl ich müde bin|although I'm tired|anche se sono stanco|aunque estoy cansado|embora esteja cansado|bien que je sois fatigué
Es kommt darauf an, was du willst|It depends on what you want|Dipende da che cosa vuoi|Depende de lo que quieras|Depende do que queres|Ça dépend de ce que tu veux
A:Was würdest du tun, wenn du ein Jahr frei hättest?|What would you do if you had a year off?|Che cosa faresti se avessi un anno libero?|¿Qué harías si tuvieras un año libre?|O que farias se tivesses um ano livre?|Qu'est-ce que tu ferais si tu avais une année libre ?
B:Ich würde ein Buch schreiben|I would write a book|Scriverei un libro|Escribiría un libro|Escreveria um livro|J'écrirais un livre
A:Und wovon würdest du leben?|And what would you live on?|E di che cosa vivresti?|¿Y de qué vivirías?|E de que viverias?|Et de quoi vivrais-tu ?
B:Von meinen Ersparnissen, wenn sie reichen|On my savings, if they last|Dei miei risparmi, se bastano|De mis ahorros, si me llegan|Das minhas poupanças, se chegarem|De mes économies, si elles suffisent
# Geschäftliches|Business
Vielen Dank für Ihr Angebot|Thank you for your offer|Grazie per la sua offerta|Gracias por su oferta|Obrigado pela sua proposta|Merci pour votre offre
Können wir den Termin verschieben?|Can we postpone the appointment?|Possiamo rimandare l'appuntamento?|¿Podemos aplazar la cita?|Podemos adiar a reunião?|Pouvons-nous reporter le rendez-vous ?
Ich schicke Ihnen die Unterlagen|I'll send you the documents|Le invio i documenti|Le envío los documentos|Envio-lhe os documentos|Je vous envoie les documents
Wie hoch sind die Kosten?|What are the costs?|A quanto ammontano i costi?|¿Cuál es el coste?|Qual é o custo?|Quel est le coût ?
Wir sind uns einig|We agree|Siamo d'accordo|Estamos de acuerdo|Estamos de acordo|Nous sommes d'accord
Ich melde mich nächste Woche|I'll get in touch next week|Mi faccio sentire la settimana prossima|Me pongo en contacto la semana que viene|Entro em contacto na próxima semana|Je vous recontacte la semaine prochaine
Bitte unterschreiben Sie hier|Please sign here|Firmi qui, per favore|Firme aquí, por favor|Assine aqui, por favor|Signez ici, s'il vous plaît
mit freundlichen Grüßen|kind regards|cordiali saluti|un cordial saludo|com os melhores cumprimentos|cordialement
A:Haben Sie unser Angebot gelesen?|Have you read our offer?|Ha letto la nostra offerta?|¿Ha leído nuestra oferta?|Leu a nossa proposta?|Avez-vous lu notre offre ?
B:Ja, aber der Preis ist etwas hoch|Yes, but the price is a bit high|Sì, ma il prezzo è un po' alto|Sí, pero el precio es un poco alto|Sim, mas o preço é um pouco alto|Oui, mais le prix est un peu élevé
A:Wir können über einen Rabatt sprechen|We can talk about a discount|Possiamo parlare di uno sconto|Podemos hablar de un descuento|Podemos falar de um desconto|Nous pouvons parler d'une remise
B:Gut, dann machen wir einen Termin aus|Good, then let's make an appointment|Bene, allora fissiamo un appuntamento|Bien, entonces fijemos una cita|Muito bem, então marcamos uma reunião|Bien, alors fixons un rendez-vous
# Eine Sprache lernen|Learning a language
Ich lerne seit drei Monaten|I've been learning for three months|Studio da tre mesi|Estudio desde hace tres meses|Estudo há três meses|J'apprends depuis trois mois
Wie sagt man das auf Englisch?|How do you say that in English?|Come si dice in inglese?|¿Cómo se dice en inglés?|Como se diz em inglês?|Comment on dit ça en anglais ?
Ich mache noch viele Fehler|I still make a lot of mistakes|Faccio ancora molti errori|Todavía cometo muchos errores|Ainda cometo muitos erros|Je fais encore beaucoup d'erreurs
Kannst du mich verbessern?|Can you correct me?|Mi puoi correggere?|¿Me puedes corregir?|Podes corrigir-me?|Tu peux me corriger ?
Es wird jeden Tag leichter|It gets easier every day|Diventa ogni giorno più facile|Cada día es más fácil|Cada dia é mais fácil|C'est chaque jour plus facile
das Wort|the word|la parola|la palabra|a palavra|le mot
Übung macht den Meister|Practice makes perfect|La pratica rende perfetti|La práctica hace al maestro|A prática leva à perfeição|C'est en forgeant qu'on devient forgeron
Ich gebe nicht auf|I won't give up|Non mi arrendo|No me rindo|Não desisto|Je n'abandonne pas
A:Du sprichst schon sehr gut|You already speak very well|Parli già molto bene|Ya hablas muy bien|Já falas muito bem|Tu parles déjà très bien
B:Danke, aber ich mache noch viele Fehler|Thanks, but I still make a lot of mistakes|Grazie, ma faccio ancora molti errori|Gracias, pero todavía cometo muchos errores|Obrigado, mas ainda cometo muitos erros|Merci, mais je fais encore beaucoup d'erreurs
A:Das ist normal. Wie lernst du?|That's normal. How do you learn?|È normale. Come studi?|Es normal. ¿Cómo estudias?|É normal. Como estudas?|C'est normal. Comment apprends-tu ?
B:Jeden Tag eine Viertelstunde|A quarter of an hour every day|Un quarto d'ora ogni giorno|Un cuarto de hora cada día|Um quarto de hora por dia|Un quart d'heure chaque jour
# Wohnen|Finding a home
Ich suche eine Wohnung|I'm looking for a flat|Cerco un appartamento|Busco un piso|Procuro um apartamento|Je cherche un appartement
Wie hoch ist die Miete?|How much is the rent?|Quant'è l'affitto?|¿Cuánto es el alquiler?|Quanto é a renda?|Le loyer est de combien ?
Die Gegend ist ruhig|The area is quiet|La zona è tranquilla|La zona es tranquila|A zona é calma|Le quartier est calme
Es gibt hier alles, was man braucht|There is everything you need here|Qui c'è tutto quello che serve|Aquí hay todo lo que se necesita|Aqui há tudo o que é preciso|Il y a ici tout ce qu'il faut
Die Nachbarn sind freundlich|The neighbours are friendly|I vicini sono gentili|Los vecinos son amables|Os vizinhos são simpáticos|Les voisins sont sympathiques
Das Leben hier ist teurer geworden|Life here has become more expensive|La vita qui è diventata più cara|La vida aquí se ha vuelto más cara|A vida aqui ficou mais cara|La vie ici est devenue plus chère
Ich fühle mich hier wohl|I feel at home here|Qui mi trovo bene|Aquí me siento a gusto|Sinto-me bem aqui|Je me sens bien ici
im dritten Stock|on the third floor|al terzo piano|en el tercer piso|no terceiro andar|au troisième étage
A:Ist die Wohnung noch frei?|Is the flat still available?|L'appartamento è ancora libero?|¿El piso sigue libre?|O apartamento ainda está livre?|L'appartement est encore libre ?
B:Ja, möchten Sie sie ansehen?|Yes, would you like to see it?|Sì, vuole vederlo?|Sí, ¿quiere verlo?|Sim, quer vê-lo?|Oui, vous voulez le visiter ?
A:Gern. Ist die Gegend ruhig?|I'd love to. Is the area quiet?|Volentieri. La zona è tranquilla?|Con gusto. ¿La zona es tranquila?|Com todo o gosto. A zona é calma?|Volontiers. Le quartier est calme ?
B:Sehr, und der Bahnhof ist ganz in der Nähe|Very, and the station is close by|Molto, e la stazione è qui vicino|Mucho, y la estación está muy cerca|Muito, e a estação fica aqui perto|Très, et la gare est tout près
# Redewendungen|Idioms
Das ist ein Kinderspiel|It's a piece of cake|È un gioco da ragazzi|Es pan comido|É canja|C'est un jeu d'enfant
Ich drücke dir die Daumen|I'll keep my fingers crossed for you|Incrocio le dita per te|Cruzo los dedos por ti|Estou a torcer por ti|Je croise les doigts pour toi
Besser spät als nie|Better late than never|Meglio tardi che mai|Más vale tarde que nunca|Mais vale tarde do que nunca|Mieux vaut tard que jamais
Zeit ist Geld|Time is money|Il tempo è denaro|El tiempo es oro|Tempo é dinheiro|Le temps, c'est de l'argent
Das ist nicht mein Ding|It's not my thing|Non fa per me|No es lo mío|Não é a minha praia|Ce n'est pas mon truc
Komm auf den Punkt|Get to the point|Vieni al dunque|Ve al grano|Vai direto ao assunto|Viens-en au fait
Ich habe die Nase voll|I'm fed up|Ne ho abbastanza|Estoy harto|Estou farto|J'en ai marre
Schritt für Schritt|step by step|passo dopo passo|paso a paso|passo a passo|pas à pas
A:War die Prüfung schwer?|Was the exam hard?|L'esame era difficile?|¿Fue difícil el examen?|O exame foi difícil?|L'examen était difficile ?
B:Nein, das war ein Kinderspiel|No, it was a piece of cake|No, è stato un gioco da ragazzi|No, fue pan comido|Não, foi canja|Non, c'était un jeu d'enfant
A:Und der Umzug? Wie läuft er?|And the move? How is it going?|E il trasloco? Come va?|¿Y la mudanza? ¿Cómo va?|E a mudança? Como vai?|Et le déménagement ? Ça avance ?
B:Schritt für Schritt, aber ich habe die Nase voll|Step by step, but I'm fed up|Passo dopo passo, ma ne ho abbastanza|Paso a paso, pero estoy harto|Passo a passo, mas estou farto|Pas à pas, mais j'en ai marre
# Diskutieren|Having a discussion
Ich verstehe deinen Standpunkt|I understand your point of view|Capisco il tuo punto di vista|Entiendo tu punto de vista|Percebo o teu ponto de vista|Je comprends ton point de vue
Einerseits hast du recht|On the one hand, you're right|Da un lato hai ragione|Por un lado tienes razón|Por um lado, tens razão|D'un côté, tu as raison
andererseits|on the other hand|d'altra parte|por otro lado|por outro lado|d'un autre côté
Das überzeugt mich nicht|That doesn't convince me|Questo non mi convince|Eso no me convence|Isso não me convence|Ça ne me convainc pas
Lass mich ausreden|Let me finish|Lasciami finire|Déjame terminar|Deixa-me acabar|Laisse-moi finir
Kannst du ein Beispiel nennen?|Can you give an example?|Puoi fare un esempio?|¿Puedes dar un ejemplo?|Podes dar um exemplo?|Tu peux donner un exemple ?
Darüber müssen wir noch reden|We still need to talk about that|Dobbiamo ancora parlarne|Todavía tenemos que hablar de eso|Ainda temos de falar sobre isso|Il faut encore qu'on en parle
im Großen und Ganzen|by and large|nel complesso|en general|no geral|dans l'ensemble
A:Ich verstehe dich, aber ich sehe das anders|I understand you, but I see it differently|Ti capisco, ma la vedo diversamente|Te entiendo, pero lo veo de otra manera|Percebo-te, mas vejo isso de outra forma|Je te comprends, mais je vois ça autrement
B:Kannst du ein Beispiel nennen?|Can you give an example?|Puoi fare un esempio?|¿Puedes dar un ejemplo?|Podes dar um exemplo?|Tu peux donner un exemple ?
A:Ja. Wenn alle gleichzeitig reden, hört niemand zu|Yes. If everyone talks at once, nobody listens|Sì. Se tutti parlano insieme, nessuno ascolta|Sí. Si todos hablan a la vez, nadie escucha|Sim. Se todos falam ao mesmo tempo, ninguém ouve|Oui. Si tout le monde parle en même temps, personne n'écoute
B:Da hast du recht|You're right about that|In questo hai ragione|En eso tienes razón|Nisso tens razão|Là, tu as raison
# Von dir erzählen|Talking about yourself
Ich bin in Köln aufgewachsen|I grew up in Cologne|Sono cresciuto a Colonia|Crecí en Colonia|Cresci em Colónia|J'ai grandi à Cologne
Ich interessiere mich für Technik|I'm interested in technology|Mi interessa la tecnologia|Me interesa la tecnología|Interesso-me por tecnologia|Je m'intéresse à la technologie
In meiner Freizeit trainiere ich|In my free time I work out|Nel tempo libero mi alleno|En mi tiempo libre entreno|No meu tempo livre, treino|Pendant mon temps libre, je m'entraîne
Früher war ich schüchtern|I used to be shy|Una volta ero timido|Antes era tímido|Antigamente era tímido|Avant, j'étais timide
Das hat mein Leben verändert|That changed my life|Questo mi ha cambiato la vita|Eso me cambió la vida|Isso mudou a minha vida|Ça a changé ma vie
Ich habe viel dabei gelernt|I learned a lot from it|Ho imparato molto|Aprendí mucho con ello|Aprendi muito com isso|J'ai beaucoup appris
Mein Traum ist ein Haus am Meer|My dream is a house by the sea|Il mio sogno è una casa al mare|Mi sueño es una casa junto al mar|O meu sonho é uma casa à beira-mar|Mon rêve est une maison au bord de la mer
Schön, dich kennengelernt zu haben|It was nice meeting you|È stato un piacere conoscerti|Ha sido un placer conocerte|Foi um prazer conhecer-te|Ravi de t'avoir rencontré
A:Erzähl mir etwas über dich|Tell me something about yourself|Raccontami qualcosa di te|Cuéntame algo de ti|Conta-me alguma coisa sobre ti|Parle-moi un peu de toi
B:Ich bin in einem kleinen Dorf aufgewachsen|I grew up in a small village|Sono cresciuto in un piccolo paese|Crecí en un pueblo pequeño|Cresci numa aldeia pequena|J'ai grandi dans un petit village
A:Und was hat dich hierher gebracht?|And what brought you here?|E che cosa ti ha portato qui?|¿Y qué te trajo aquí?|E o que te trouxe aqui?|Et qu'est-ce qui t'a amené ici ?
B:Die Neugier. Und vielleicht auch das Wetter|Curiosity. And maybe the weather too|La curiosità. E forse anche il tempo|La curiosidad. Y quizás también el tiempo|A curiosidade. E talvez também o tempo|La curiosité. Et peut-être aussi la météo`;

// Tipps zu einzelnen Lektionen (ab 0 gezählt): Deutsch | Englisch
const TIPPS = {
  it: { 0: 'Zu Freunden sagst du ciao, beim Kommen und beim Gehen. Fremde grüßt du tagsüber mit buongiorno.|Say ciao to friends, both when you arrive and when you leave. Greet strangers with buongiorno during the day.', 1: 'Prego heißt „gern geschehen“, aber auch „bitte sehr“ und „nach dir“.|Prego means “you\'re welcome”, but also “here you go” and “after you”.', 2: 'Das „ich“ lässt du meist weg, die Endung verrät, wer gemeint ist: abito, ich wohne; abiti, du wohnst.|You usually drop the “I”, because the ending shows who is meant: abito, I live; abiti, you live.', 3: '„Sein“ ist unregelmäßig: sono, sei, è, siamo, siete, sono.|“To be” is irregular: sono, sei, è, siamo, siete, sono.', 5: 'Männliche Wörter haben un und il, weibliche una und la. Vor einem Vokal wird es kürzer: un\'acqua.|Masculine words take un and il, feminine ones una and la. Before a vowel it gets shorter: un\'acqua.', 7: 'Kleine Wörter verschmelzen: a und la wird alla, da und la wird dalla, in und il wird nel.|Small words merge: a plus la becomes alla, da plus la becomes dalla, in plus il becomes nel.', 11: 'Hunger und Durst „hast“ du: ho fame, ho sete. Das h hörst du nicht.|In Italian you “have” hunger and thirst: ho fame, ho sete. The h is silent.', 13: 'Eigenschaften richten sich nach der Person: Ein Mann sagt sono stanco, eine Frau sono stanca.|Adjectives match the person: a man says sono stanco, a woman sono stanca.', 19: 'Vergangenes baust du mit ho oder sono: ho lavorato, sono stato. Mit sono passt sich die Endung an, eine Frau sagt sono stata.|Build the past with ho or sono: ho lavorato, sono stato. With sono the ending agrees, so a woman says sono stata.', 25: '„Würde“ steckt in der Endung: aspetterei, ich würde warten. Nach se steht avessi, nicht avrei.|“Would” is in the ending: aspetterei, I would wait. After se you use avessi, not avrei.' },
  es: { 0: 'Fragen und Ausrufe beginnen mit einem umgedrehten Zeichen: ¿ und ¡. Ab Mittag grüßt man mit buenas tardes.|Questions and exclamations start with an upside-down mark: ¿ and ¡. From noon on, people say buenas tardes.', 1: 'Perdona sagst du zu Freunden, perdone zu Fremden.|Say perdona to friends and perdone to strangers.', 2: 'Das „ich“ lässt du meist weg, die Endung verrät, wer gemeint ist: vivo, ich wohne; vives, du wohnst.|You usually drop the “I”, because the ending shows who is meant: vivo, I live; vives, you live.', 3: 'Es gibt zwei Wörter für „sein“: ser für das, was jemand ist (soy Sam), und estar für Zustand und Ort (estoy bien).|There are two words for “to be”: ser for what someone is (soy Sam) and estar for states and places (estoy bien).', 5: 'Männliche Wörter haben un und el, weibliche una und la. Agua ist weiblich und heißt trotzdem el agua, weil es mit betontem a beginnt.|Masculine words take un and el, feminine ones una and la. Agua is feminine but still el agua, because it starts with a stressed a.', 7: 'a und el wird al, de und el wird del. Mit la verschmilzt nichts: a la derecha.|a plus el becomes al, de plus el becomes del. Nothing merges with la: a la derecha.', 11: 'Hunger und Durst „hast“ du: tengo hambre, tengo sed.|In Spanish you “have” hunger and thirst: tengo hambre, tengo sed.', 13: 'Me levanto heißt wörtlich „ich erhebe mich“. Eine Frau sagt estoy cansada, ein Mann estoy cansado.|Me levanto literally means “I raise myself”. A woman says estoy cansada, a man estoy cansado.', 19: 'Zwei Vergangenheiten: he trabajado für heute oder gerade eben, comimos für Abgeschlossenes wie gestern.|Two past tenses: he trabajado for today or just now, comimos for finished things like yesterday.', 25: 'Nach si steht tuviera, im anderen Teil viajaría: si tuviera tiempo, viajaría.|After si you use tuviera, in the other part viajaría: si tuviera tiempo, viajaría.' },
  pt: { 0: 'Du lernst das Portugiesisch aus Portugal. Bom dia gilt bis Mittag, danach boa tarde und am Abend boa noite.|You are learning the Portuguese spoken in Portugal. Bom dia is for the morning, then boa tarde, and boa noite in the evening.', 1: 'Ein Mann sagt obrigado, eine Frau obrigada, egal zu wem.|A man says obrigado, a woman obrigada, no matter who they are talking to.', 2: 'Vor Namen steht meist ein Artikel: sou o Sam. Das „mich“ hängt hinten am Verb: chamo-me.|Names usually take an article: sou o Sam. “Myself” hangs on the end of the verb: chamo-me.', 3: 'Es gibt zwei Wörter für „sein“: ser für das, was jemand ist (sou), und estar für den Zustand (estou bem).|There are two words for “to be”: ser for what someone is (sou) and estar for states (estou bem).', 5: 'Queria heißt wörtlich „ich wollte“ und ist höflicher als quero, „ich will“.|Queria literally means “I wanted” and is more polite than quero, “I want”.', 7: 'Kleine Wörter verschmelzen: a und a wird à, em und o wird no, de und a wird da.|Small words merge: a plus a becomes à, em plus o becomes no, de plus a becomes da.', 11: 'Hunger und Durst „hast“ du: tenho fome, tenho sede.|In Portuguese you “have” hunger and thirst: tenho fome, tenho sede.', 13: 'Das Frühstück heißt in Portugal pequeno-almoço, „kleines Mittagessen“, in Brasilien café da manhã.|Breakfast is pequeno-almoço in Portugal, “little lunch”, and café da manhã in Brazil.', 19: 'Abgeschlossenes sagst du mit einem einzigen Wort: trabalhei, ich habe gearbeitet; estive, ich war.|Finished actions take a single word: trabalhei, I worked; estive, I was.', 25: 'Nach se steht tivesse, im anderen Teil viajaria: se tivesse tempo, viajaria.|After se you use tivesse, in the other part viajaria: se tivesse tempo, viajaria.' },
  fr: { 0: 'Salut sagst du zu Freunden, bonjour zu allen anderen. Viele Endbuchstaben bleiben stumm, das t in salut hörst du nicht.|Say salut to friends and bonjour to everyone else. Many final letters are silent: you don\'t hear the t in salut.', 1: 'Zu Freunden sagst du s\'il te plaît, zu Fremden s\'il vous plaît.|Say s\'il te plaît to friends and s\'il vous plaît to strangers.', 2: 'Vor einem Vokal fällt das e weg: Aus je habite wird j\'habite.|The e disappears before a vowel: je habite becomes j\'habite.', 3: 'Im Alltag sagen die meisten statt nous lieber on: on est amis, wir sind Freunde.|In everyday speech most people prefer on to nous: on est amis, we are friends.', 5: 'Für eine unbestimmte Menge brauchst du du, de la oder des: du lait, etwas Milch.|For an unspecified amount you need du, de la or des: du lait, some milk.', 7: 'à und le wird au, de und le wird du. Mit la verschmilzt nichts: à la gare.|à plus le becomes au, de plus le becomes du. Nothing merges with la: à la gare.', 11: 'Die Verneinung umschließt das Verb: je ne mange pas. Beim Sprechen fällt das ne oft weg.|The negation wraps around the verb: je ne mange pas. When speaking, people often drop the ne.', 13: 'Eine Frau schreibt fatiguée statt fatigué, der Klang bleibt gleich.|A woman writes fatiguée instead of fatigué, but it sounds the same.', 19: 'Vergangenes baust du meist mit avoir: j\'ai travaillé. Bei Bewegungen nimmst du être: je suis monté.|Build the past mostly with avoir: j\'ai travaillé. For movement use être: je suis monté.', 25: 'Nach si steht nie die Würde-Form: si j\'avais le temps, je voyagerais.|Never use the “would” form after si: si j\'avais le temps, je voyagerais.' },
  en: { 0: '„How are you?“ ist oft nur ein Gruß. Die übliche Antwort ist kurz: „Fine, thanks.“|“How are you?” is often just a greeting. The usual answer is short: “Fine, thanks.”', 1: 'Auf „Thank you“ antwortest du „You\'re welcome“, nicht „please“.|Reply to “Thank you” with “You\'re welcome”, not “please”.', 2: 'You heißt du, ihr und Sie. Höflich wirst du durch please und could, nicht durch ein anderes Wort.|You works for one person, several people, friends and strangers. Please and could make you polite.', 3: 'Gesprochen wird verkürzt: I am wird I\'m, you are wird you\'re, she is wird she\'s.|In speech things get shorter: I am becomes I\'m, you are becomes you\'re, she is becomes she\'s.', 5: 'I would like klingt höflicher als I want. Vor einem Vokal wird aus a ein an: an apple.|I would like sounds more polite than I want. Before a vowel, a becomes an: an apple.', 7: 'Zu Fuß heißt on foot, mit dem Zug by train.|You go on foot, but by train.', 11: 'Hungrig „bist“ du, statt Hunger zu haben: I\'m hungry.|You “are” hungry, you don\'t “have” hunger: I\'m hungry.', 13: 'Bei he, she und it kommt ein s ans Verb: she gets up.|With he, she and it the verb takes an s: she gets up.', 19: 'I worked ist abgeschlossen. I have lost my suitcase wirkt bis jetzt: Der Koffer ist noch weg.|I worked is finished. I have lost my suitcase still matters now: the suitcase is still gone.', 25: 'Nach if steht kein would: If I had time, I would travel.|Never use would after if: If I had time, I would travel.' },
  de: { 0: 'Guten Morgen gilt bis zum Vormittag, danach sagst du Guten Tag und ab etwa 18 Uhr Guten Abend.|Guten Morgen is for the morning. After that say Guten Tag, and from about 6 pm Guten Abend.', 1: 'Bitte kann viel: „please“, „you\'re welcome“ und „here you go“.|Bitte can do a lot: “please”, “you\'re welcome” and “here you go”.', 2: 'Du sagst du zu Freunden und Sie zu Fremden. Das Verb ändert sich mit: du wohnst, Sie wohnen.|Say du to friends and Sie to strangers. The verb changes too: du wohnst, Sie wohnen.', 3: 'sie heißt „she“ und „they“, Sie mit großem S heißt „you“. Das Verb verrät, wer gemeint ist.|sie means “she” and “they”, and Sie with a capital S means “you”. The verb shows who is meant.', 5: 'Es gibt drei Geschlechter: der, die, das. Bei einer Bestellung wird aus ein Kaffee einen Kaffee.|There are three genders: der, die, das. When you order, ein Kaffee becomes einen Kaffee.', 7: 'Kleine Wörter verschmelzen: in und dem wird im, zu und der wird zur.|Small words merge: in plus dem becomes im, zu plus der becomes zur.', 11: 'Hunger und Durst „hast“ du: Ich habe Hunger.|In German you “have” hunger and thirst: Ich habe Hunger.', 13: 'Manche Verben teilen sich: Aus aufstehen wird ich stehe auf.|Some verbs split in two: aufstehen becomes ich stehe auf.', 19: 'Vergangenes baust du mit haben oder sein, das zweite Verb steht am Ende: Ich habe viel gearbeitet.|Build the past with haben or sein, and the second verb goes to the end: Ich habe viel gearbeitet.', 25: 'Nach wenn rückt das Verb ans Ende: Wenn ich Zeit hätte, würde ich mehr reisen.|After wenn the verb moves to the end: Wenn ich Zeit hätte, würde ich mehr reisen.' }
};
// Aussprache: Buchstaben | Deutsch | Englisch
const LAUTE = {
  it: 'c vor e, i|wie tsch in „Cello“|like ch in “cheese”\nch|wie k|like k\ng vor e, i|wie dsch in „Dschungel“|like j in “jam”\ngli|wie lj in „Familie“|like lli in “million”\ngn|wie nj in „Champagner“|like ny in “canyon”\nsc vor e, i|wie sch in „Schule“|like sh in “shoe”\nll, nn, tt|doppelte Buchstaben hältst du länger|hold double letters longer\nh|bleibt stumm|is silent',
  es: 'j|wie ch in „Bach“|like ch in Scottish “loch”\nll|wie j in „ja“|like y in “yes”\nñ|wie nj in „Champagner“|like ny in “canyon”\nz, c vor e, i|in Spanien wie das englische th|like th in “think” (in Spain)\nv|wie ein weiches b|like a soft b\nqu|wie k|like k\nrr|kräftig gerollt|strongly rolled\nh|bleibt stumm|is silent',
  pt: 'ão|wie „au“, durch die Nase gesprochen|like “ow”, spoken through the nose\nnh|wie nj in „Champagner“|like ny in “canyon”\nlh|wie lj in „Familie“|like lli in “million”\ns am Ende|in Portugal wie sch|like sh in Portugal\nç|wie scharfes s|like s in “sun”\nj, g vor e, i|wie j in „Journal“|like s in “measure”\nunbetontes e|fast stumm|almost silent',
  fr: 'u|wie ü|say “ee” with rounded lips\nou|wie u|like oo in “food”\noi|wie „ua“|like “wa”\non, an, in|durch die Nase gesprochen|spoken through the nose\nch|wie sch in „Schule“|like sh in “shoe”\nj, g vor e, i|wie j in „Journal“|like s in “measure”\nr|weit hinten im Rachen|far back in the throat\nEndbuchstaben|meist stumm|mostly silent',
  en: 'th|Zunge zwischen die Zähne: think, this|tongue between the teeth: think, this\nw|mit runden Lippen, nie wie ein deutsches w|with rounded lips\nv|wie das deutsche w|teeth on the lower lip\nr|ohne zu rollen, Zunge berührt nichts|not rolled, the tongue touches nothing\na in cat|zwischen a und ä|open, between “ah” and “eh”\nd, g, b am Ende|bleiben weich: dog, nicht „dock“|stay soft: dog, not “dock”',
  de: 'ch nach a, o, u|wie in „Bach“|like ch in Scottish “loch”\nch nach e, i|weich, wie in „ich“|soft, like the h in “huge”\nä|wie ein offenes e|like e in “bed”\nö|e mit runden Lippen|say “ay” with rounded lips\nü|i mit runden Lippen|say “ee” with rounded lips\nw|wie in „Wasser“|like v in “very”\nz|wie ts|like ts in “cats”\nei, ie|ei klingt wie ai, ie ist ein langes i|ei sounds like “eye”, ie like “ee”\nß|scharfes s|sharp s'
};

// Mitgelieferte Namen in beiden Sprachen. Beim Wechsel der App-Sprache werden sie umbenannt, alles selbst Geschriebene bleibt, wie es ist
const NAMEN = `Lesen|Reading
Arabisch|Arabic
Sprachen|Languages
Schritte|Steps
Oberkörper|Upper body
Unterkörper|Lower body
Ganzkörper|Full body
Beine|Legs
Drücken|Push
Ziehen|Pull
Brust|Chest
Rücken|Back
Schultern|Shoulders
Arme|Arms
Brust und Trizeps|Chest and triceps
Rücken und Bizeps|Back and biceps
Beine und Schultern|Legs and shoulders
Schultern und Arme|Shoulders and arms
Oberkörper A|Upper body A
Oberkörper B|Upper body B
Unterkörper A|Lower body A
Unterkörper B|Lower body B
Einheit 1|Day 1
Einheit 2|Day 2
Einheit 3|Day 3
Einheit 4|Day 4
Einheit 5|Day 5
Einheit 6|Day 6
Latzug Maschine|Lat pulldown machine
Klimmzüge breit|Wide pull-ups
Brustpresse stehend|Standing chest press
Rudern breit|Wide row
Schrägbankdrücken|Incline bench press
Schulterdrücken Maschine|Machine shoulder press
Seitheben KH|Dumbbell lateral raise
Langhantel Bizeps|Barbell curl
Hammer Curls|Hammer curls
Trizeps Dreieck|Triceps pushdown V-bar
Trizeps einarmig|Single-arm triceps extension
Beinstrecker|Leg extension
Pendelum|Pendulum squat
Beinbeuger|Leg curl
Beinpresse|Leg press
Kreuzheben|Deadlift
Rückenstrecker|Back extension
Adduktoren|Hip adduction
Abduktoren|Hip abduction
Waden sitzend an der Beinpresse|Seated calf press on leg press
Seitheben|Lateral raise
Nacken mit Scheiben|Neck with plates
Bauch mit Seil|Rope crunch
Bankdrücken|Bench press
Bankdrücken Kurzhantel|Dumbbell bench press
Schrägbankdrücken Kurzhantel|Incline dumbbell press
Kniebeugen|Squat
Frontkniebeugen|Front squat
Bulgarische Kniebeugen|Bulgarian split squat
Rumänisches Kreuzheben|Romanian deadlift
Wadenheben|Calf raise
Ausfallschritte|Lunges
Klimmzüge|Pull-ups
Latzug|Lat pulldown
Rudern am Kabel|Cable row
Langhantelrudern|Barbell row
Kurzhantelrudern|Dumbbell row
T-Bar-Rudern|T-bar row
Schulterdrücken|Shoulder press
Schulterdrücken Kurzhantel|Dumbbell shoulder press
Frontheben|Front raise
Nackenziehen|Upright row
Reverse Butterfly|Reverse fly
Butterfly|Chest fly
Brustpresse|Chest press
Liegestütze|Push-ups
Bizepscurls|Biceps curl
Hammercurls|Hammer curl
Trizepsdrücken am Kabel|Cable triceps pushdown
Trizepsdrücken über Kopf|Overhead triceps extension
Stirndrücken|Skull crushers
Bauchpresse|Crunches
Beinheben|Leg raise
Hackenschmidt|Hack squat
Facepulls|Face pulls
Rudergerät|Rowing machine
Laufband|Treadmill
Fahrrad|Bike
Wasser trinken|Drink water
10 Seiten lesen|Read 10 pages
Spazieren gehen|Go for a walk
Bett machen|Make the bed
20 Minuten lernen|Study for 20 minutes
Kein Handy nach 22 Uhr|No phone after 10 pm
Dehnen|Stretch
Den nächsten Tag planen|Plan the next day`.split('\n').map(z => z.split('|'));

const APPSPRACHEN = [['de', 'Deutsch', 'Deutsch wird geladen'], ['en', 'English', 'Loading English']];
const EINHEITEN = [['Seiten', 'pages'], ['Minuten', 'minutes'], ['Schritte', 'steps']];
