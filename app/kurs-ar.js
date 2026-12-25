// Irakisch-Kurs (Bagdader Umgangssprache). Zeilen: Arabisch | Lautschrift | Deutsch. Gespräch: Sprecher vorneweg.
const KURS_AR = [
['Begrüßen', 'Begrüßungen richten sich danach, mit wem du sprichst: -ak hängst du bei einem Mann an, -ich bei einer Frau. So wird aus shloon (wie) shloonak oder shloonich.',
`هلا|hala|Hallo
السلام عليكم|is-salaamu ʿalaykum|Friede sei mit euch
وعليكم السلام|w-ʿalaykum is-salaam|Und mit euch sei Friede
شلونك؟|shloonak?|Wie geht es dir? (zu einem Mann)
شلونچ؟|shloonich?|Wie geht es dir? (zu einer Frau)
زين الحمد لله|zeen il-ḥamdu lillaah|Gut, Gott sei Dank
شكو ماكو؟|shaku maaku?|Was gibt es Neues?
كلشي زين|kullshi zeen|Alles ist gut
مع السلامة|maʿa s-salaama|Auf Wiedersehen`,
`A|السلام عليكم|is-salaamu ʿalaykum|Friede sei mit euch
B|وعليكم السلام، شلونك؟|w-ʿalaykum is-salaam, shloonak?|Und mit euch sei Friede, wie geht es dir?
A|زين الحمد لله. شكو ماكو؟|zeen il-ḥamdu lillaah. shaku maaku?|Gut, Gott sei Dank. Was gibt es Neues?
B|كلشي زين|kullshi zeen|Alles ist gut`],
['Höflich sein', 'maaku heißt „es gibt nicht“. Du brauchst es ständig, zum Beispiel in maaku mushkila: kein Problem.',
`شكراً|shukran|Danke
عفواً|ʿafwan|Gern geschehen
اي|ii|Ja
لا|laa|Nein
تفضل|tfaḍḍal|Bitte sehr, nimm oder komm herein
الله يخليك|alla ykhalliik|Bitte, sei so lieb (wörtlich: Gott erhalte dich)
آني آسف|aani aasif|Es tut mir leid
ماكو مشكلة|maaku mushkila|Kein Problem`,
`A|تفضل|tfaḍḍal|Bitte sehr, komm herein
B|شكراً|shukran|Danke
A|عفواً|ʿafwan|Gern geschehen
B|آني آسف|aani aasif|Es tut mir leid
A|ماكو مشكلة|maaku mushkila|Kein Problem`],
['Ich, du, wir', 'Das Wort „ich“ heißt im Irak aani, nicht ana wie in den meisten anderen Dialekten. „Bin“ und „ist“ lässt du weg: aani zeen heißt „ich bin gut“, also „mir geht es gut“.',
`آني|aani|ich
إنت|inta|du (Mann)
إنتي|inti|du (Frau)
هو|huwwa|er
هي|hiyya|sie (eine Frau)
إحنا|iḥna|wir
إنتو|intu|ihr
همه|humma|sie (mehrere)
آني زين|aani zeen|Mir geht es gut`,
`A|شلونك؟|shloonak?|Wie geht es dir?
B|آني زين، وإنت؟|aani zeen, w-inta?|Mir geht es gut, und dir?
A|إحنا زينين|iḥna zeeniin|Uns geht es gut
B|الحمد لله|il-ḥamdu lillaah|Gott sei Dank`],
['Kennenlernen', 'Besitz hängst du hinten an: ism ist der Name, ismi mein Name, ismak dein Name (Mann), ismich dein Name (Frau).',
`شنو اسمك؟|shinu ismak?|Wie heißt du?
اسمي علي|ismi ʿali|Ich heiße Ali
إنت منين؟|inta mneen?|Woher kommst du?
آني من ألمانيا|aani min almaanya|Ich komme aus Deutschland
وين ساكن؟|ween saakin?|Wo wohnst du?
آني ساكن ببغداد|aani saakin b-baghdaad|Ich wohne in Bagdad
هذا صديقي|haadha ṣadiiqi|Das ist mein Freund
تشرفنا|tsharrafna|Freut mich`,
`A|شنو اسمك؟|shinu ismak?|Wie heißt du?
B|اسمي علي، وإنت؟|ismi ʿali, w-inta?|Ich heiße Ali, und du?
A|اسمي حسن. إنت منين؟|ismi ḥasan. inta mneen?|Ich heiße Hasan. Woher kommst du?
B|آني من ألمانيا|aani min almaanya|Ich komme aus Deutschland
A|تشرفنا|tsharrafna|Freut mich`],
['Fragen stellen', 'Vor Verben schrumpft shinu (was) oft zu sh-: sh-triid? heißt „was willst du?“. Das hörst du im Irak in fast jedem Gespräch.',
`شنو؟|shinu?|Was?
منو؟|minu?|Wer?
وين؟|ween?|Wo?
شوكت؟|shwakit?|Wann?
ليش؟|leesh?|Warum?
شلون؟|shloon?|Wie?
شگد؟|shgad?|Wie viel?
منو هذا؟|minu haadha?|Wer ist das?
شنو هذا؟|shinu haadha?|Was ist das?`,
`A|منو هذا؟|minu haadha?|Wer ist das?
B|هذا علي|haadha ʿali|Das ist Ali
A|وين ساكن؟|ween saakin?|Wo wohnt er?
B|ببغداد|b-baghdaad|In Bagdad`],
['Es gibt, es gibt nicht', 'aku und maaku sind typisch irakisch. aku heißt „es gibt“, maaku „es gibt nicht“. Mit fragender Stimme wird aus aku eine Frage.',
`أكو|aku|Es gibt
ماكو|maaku|Es gibt nicht
أكو مي؟|aku mayy?|Gibt es Wasser?
ماكو وكت|maaku wakit|Es ist keine Zeit
أكو أحد هنا؟|aku aḥḥad hnaa?|Ist jemand hier?
ماكو أحد|maaku aḥḥad|Es ist niemand da
ماكو شي|maaku shii|Es ist nichts
شكو هنا؟|shaku hnaa?|Was ist hier los?`,
`A|أكو أحد هنا؟|aku aḥḥad hnaa?|Ist jemand hier?
B|اي، تفضل|ii, tfaḍḍal|Ja, komm herein
A|أكو مي؟|aku mayy?|Gibt es Wasser?
B|اي أكو، تفضل|ii aku, tfaḍḍal|Ja, gibt es, bitte sehr`],
['Familie', 'Bei Vater und Bruder endet „mein“ auf -uuya: abuuya, akhuuya. Sonst reicht ein -i: ummi, ukhti. Die Oma heißt im Irak biibi.',
`أبوية|abuuya|mein Vater
أمي|ummi|meine Mutter
أخوية|akhuuya|mein Bruder
أختي|ukhti|meine Schwester
مرتي|marti|meine Frau
ابني|ibni|mein Sohn
بنتي|binti|meine Tochter
جدي|jiddi|mein Opa
بيبي|biibi|Oma`,
`A|منو هذا؟|minu haadha?|Wer ist das?
B|هذا أخوية|haadha akhuuya|Das ist mein Bruder
A|وهاي؟|w-haay?|Und das (eine Frau)?
B|هاي أمي|haay ummi|Das ist meine Mutter`],
['Zahlen bis zehn', 'Nach Zahlen von drei bis zehn steht das Wort in der Mehrzahl. Für „zwei“ hängt man oft nur -een an: yoom ist ein Tag, yoomeen sind zwei Tage.',
`واحد|waaḥid|eins
ثنين|thneen|zwei
تلاثة|tlaatha|drei
أربعة|arbaʿa|vier
خمسة|khamsa|fünf
ستة|sitta|sechs
سبعة|sabʿa|sieben
ثمانية|thmaanya|acht
تسعة|tisʿa|neun
عشرة|ʿashra|zehn`,
`A|شگد تريد؟|shgad triid?|Wie viel willst du?
B|تلاثة|tlaatha|Drei
A|تلاثة لو أربعة؟|tlaatha loo arbaʿa?|Drei oder vier?
B|لا، خمسة|laa, khamsa|Nein, fünf`],
['Tage und Uhrzeit', 'hassa (jetzt) ist eines der irakischsten Wörter überhaupt. Morgen heißt baachir, mit tsch in der Mitte.',
`هسه|hassa|jetzt
اليوم|il-yoom|heute
باچر|baachir|morgen
البارحة|il-baarḥa|gestern
الصبح|iṣ-ṣubuḥ|am Morgen
بالليل|b-il-leel|in der Nacht
بعدين|baʿdeen|später
الساعة بيش؟|is-saaʿa beesh?|Wie spät ist es?
الساعة خمسة|is-saaʿa khamsa|Es ist fünf Uhr`,
`A|الساعة بيش هسه؟|is-saaʿa beesh hassa?|Wie spät ist es jetzt?
B|الساعة خمسة|is-saaʿa khamsa|Es ist fünf Uhr
A|نروح هسه؟|nruuḥ hassa?|Gehen wir jetzt?
B|لا، بعدين|laa, baʿdeen|Nein, später`],
['Zu Hause', 'il- ist der Artikel für alles: der, die, das. Vor Buchstaben wie sh, s, t oder j gleicht er sich an: ish-shaariʿ, die Straße.',
`بيت|beet|Haus
باب|baab|Tür
غرفة|ghurfa|Zimmer
مطبخ|maṭbakh|Küche
ميز|meez|Tisch
كرسي|kursi|Stuhl
شباچ|shibbaach|Fenster
چرباية|charpaaya|Bett
آني بالبيت|aani b-il-beet|Ich bin zu Hause`,
`A|وين إنت؟|ween inta?|Wo bist du?
B|آني بالبيت|aani b-il-beet|Ich bin zu Hause
A|وين أمي؟|ween ummi?|Wo ist meine Mutter?
B|بالمطبخ|b-il-maṭbakh|In der Küche`],
['Essen und Trinken', 'Reis heißt im Irak timman, ein Wort, das man anderswo kaum kennt. Fisch ist simach, Kaffee gahwa.',
`مي|mayy|Wasser
چاي|chaay|Tee
گهوة|gahwa|Kaffee
خبز|khubuz|Brot
تمن|timman|Reis
لحم|laḥam|Fleisch
دجاج|dijaaj|Hähnchen
سمچ|simach|Fisch
شكر|shakar|Zucker`,
`A|شتريد؟|sh-triid?|Was willst du?
B|أريد چاي|ariid chaay|Ich möchte Tee
A|ويا شكر؟|wiyya shakar?|Mit Zucker?
B|اي، شكراً|ii, shukran|Ja, danke`],
['Bestellen und Danken', 'b-il-ʿaafya sagst du, wenn jemand isst oder gegessen hat. Wörtlich wünschst du Gesundheit.',
`أريد چاي|ariid chaay|Ich möchte Tee
بدون شكر|biduun shakar|Ohne Zucker
آني جوعان|aani juuʿaan|Ich habe Hunger
آني عطشان|aani ʿaṭshaan|Ich habe Durst
شتريد؟|sh-triid?|Was möchtest du?
الأكل طيب|il-akil ṭayyib|Das Essen ist lecker
بالعافية|b-il-ʿaafya|Guten Appetit
الحساب، الله يخليك|il-ḥsaab, alla ykhalliik|Die Rechnung, bitte`,
`A|شتريد؟|sh-triid?|Was möchtest du?
B|آني جوعان. أريد تمن ولحم|aani juuʿaan. ariid timman w-laḥam|Ich habe Hunger. Ich möchte Reis und Fleisch
A|تفضل، بالعافية|tfaḍḍal, b-il-ʿaafya|Bitte sehr, guten Appetit
B|شكراً، الأكل طيب|shukran, il-akil ṭayyib|Danke, das Essen ist lecker`],
['Wollen, können, müssen', 'Zwei Verben stellst du einfach hintereinander, ohne „zu“: ariid aruuḥ heißt „ich will gehen“. Das g in agdar sprichst du wie in „Garten“.',
`أريد|ariid|Ich will
ما أريد|maa ariid|Ich will nicht
أگدر|agdar|Ich kann
ما أگدر|maa agdar|Ich kann nicht
لازم أروح|laazim aruuḥ|Ich muss gehen
أريد أتعلم عراقي|ariid atʿallam ʿiraaqi|Ich will Irakisch lernen
تگدر تساعدني؟|tigdar tsaaʿidni?|Kannst du mir helfen?
أحب العراق|aḥibb il-ʿiraaq|Ich liebe den Irak`,
`A|أريد أتعلم عراقي|ariid atʿallam ʿiraaqi|Ich will Irakisch lernen
B|زين! ليش؟|zeen! leesh?|Gut! Warum?
A|أحب العراق. تگدر تساعدني؟|aḥibb il-ʿiraaq. tigdar tsaaʿidni?|Ich liebe den Irak. Kannst du mir helfen?
B|اي، أگدر|ii, agdar|Ja, kann ich`],
['Einkaufen', 'beesh? fragt nach dem Preis. Handeln gehört dazu: Mit ghaali (teuer) fängt es meistens an.',
`بيش هذا؟|beesh haadha?|Was kostet das?
غالي|ghaali|teuer
رخيص|rikhiiṣ|billig
فلوس|fluus|Geld
سوگ|suug|Markt
دكان|dukkaan|Laden
آخذ هذا|aakhudh haadha|Ich nehme das
ما عندي فلوس|maa ʿindi fluus|Ich habe kein Geld`,
`A|بيش هذا؟|beesh haadha?|Was kostet das?
B|بعشرة|b-ʿashra|Zehn
A|لا، كلش غالي|laa, kullish ghaali|Nein, sehr teuer
B|زين، بثمانية|zeen, b-thmaanya|Gut, acht
A|زين، آخذ هذا|zeen, aakhudh haadha|Gut, ich nehme das`],
['Haben', 'Ein Verb für „haben“ gibt es nicht. Man sagt „bei mir ist“: ʿindi. Verneint wird mit maa davor.',
`عندي|ʿindi|Ich habe
عندك|ʿindak|Du hast (Mann)
عنده|ʿinda|Er hat
عدنا|ʿidna|Wir haben
ما عندي|maa ʿindi|Ich habe nicht
عندي سؤال|ʿindi suʾaal|Ich habe eine Frage
عندك وكت؟|ʿindak wakit?|Hast du Zeit?
عندي سيارة|ʿindi sayyaara|Ich habe ein Auto`,
`A|عندك وكت؟|ʿindak wakit?|Hast du Zeit?
B|اي، تفضل|ii, tfaḍḍal|Ja, bitte
A|عندي سؤال|ʿindi suʾaal|Ich habe eine Frage
B|شنو؟|shinu?|Was denn?`],
['Den Weg finden', 'Geradeaus heißt gubal. Befehle an einen Mann sind kurz: ruuḥ, geh! An eine Frau kommt ein -i dazu: ruuḥi.',
`وين الجامع؟|ween ij-jaamiʿ?|Wo ist die Moschee?
يمين|yamiin|rechts
يسار|yasaar|links
گبل|gubal|geradeaus
قريب|qariib|nah
بعيد|biʿiid|weit
هنا|hnaa|hier
هناك|hnaak|dort
روح يمين|ruuḥ yamiin|Geh nach rechts`,
`A|وين الجامع؟|ween ij-jaamiʿ?|Wo ist die Moschee?
B|روح گبل، وبعدين يمين|ruuḥ gubal, w-baʿdeen yamiin|Geh geradeaus und dann rechts
A|بعيد؟|biʿiid?|Ist es weit?
B|لا، قريب|laa, qariib|Nein, nah`],
['Was machst du gerade?', 'da- vor dem Verb heißt: genau jetzt. aakul ist „ich esse“, da-aakul „ich esse gerade“.',
`شدتسوي؟|sh-da-tsawwi?|Was machst du gerade?
دا أشتغل|da-ashtughul|Ich arbeite gerade
دا أدرس|da-adrus|Ich lerne gerade
دا آكل|da-aakul|Ich esse gerade
دا أحچي|da-aḥchi|Ich spreche gerade
دا أسمعك|da-asimʿak|Ich höre dich
دا نشرب چاي|da-nishrab chaay|Wir trinken gerade Tee
وين رايح؟|ween raayiḥ?|Wohin gehst du?`,
`A|هلا، شدتسوي؟|hala, sh-da-tsawwi?|Hallo, was machst du gerade?
B|دا أشتغل، وإنت؟|da-ashtughul, w-inta?|Ich arbeite gerade, und du?
A|دا نشرب چاي|da-nishrab chaay|Wir trinken gerade Tee
B|بالعافية|b-il-ʿaafya|Lasst es euch schmecken`],
['Pläne machen', 'raḥ vor dem Verb macht die Zukunft: aruuḥ ist „ich gehe“, raḥ aruuḥ „ich werde gehen“.',
`راح أروح|raḥ aruuḥ|Ich werde gehen
راح أجي|raḥ aji|Ich werde kommen
راح أشوفك باچر|raḥ ashuufak baachir|Ich sehe dich morgen
شراح تسوي؟|sh-raḥ tsawwi?|Was wirst du machen?
راح نسافر|raḥ nsaafir|Wir werden reisen
راح أبقى بالبيت|raḥ abqa b-il-beet|Ich bleibe zu Hause
راح أخابرك|raḥ akhaabrak|Ich rufe dich an
إن شاء الله|in shaaʾ allaah|So Gott will`,
`A|شراح تسوي باچر؟|sh-raḥ tsawwi baachir?|Was wirst du morgen machen?
B|راح أبقى بالبيت|raḥ abqa b-il-beet|Ich bleibe zu Hause
A|راح أجي يمك|raḥ aji yammak|Ich komme zu dir
B|إن شاء الله|in shaaʾ allaah|So Gott will`],
['Was war gestern?', 'In der Vergangenheit endet „ich“ auf -it, genauso wie „du“ bei einem Mann. riḥit heißt also „ich ging“ oder „du gingst“, der Zusammenhang klärt es.',
`رحت|riḥit|Ich ging
إجيت|ijeet|Ich kam
أكلت|akalit|Ich aß
شربت|shrabit|Ich trank
شفت|shifit|Ich sah
گلت|gilit|Ich sagte
سويت|sawweet|Ich machte
رحت للسوگ|riḥit lis-suug|Ich ging zum Markt
شسويت البارحة؟|sh-sawweet il-baarḥa?|Was hast du gestern gemacht?`,
`A|شسويت البارحة؟|sh-sawweet il-baarḥa?|Was hast du gestern gemacht?
B|رحت للسوگ|riḥit lis-suug|Ich ging zum Markt
A|شفت علي؟|shifit ʿali?|Hast du Ali gesehen?
B|لا، ما شفته|laa, maa shifta|Nein, ich habe ihn nicht gesehen`],
['Nein sagen', 'Zwei Wörter für „nicht“: maa vor Verben, muu vor allem anderen. maa ariid, aber muu zeen. Verbote bildest du mit laa.',
`مو|muu|nicht (vor Eigenschaften)
مو زين|muu zeen|nicht gut
مو هسه|muu hassa|nicht jetzt
آني مو تعبان|aani muu taʿbaan|Ich bin nicht müde
ما أعرف|maa aʿruf|Ich weiß nicht
هذا مو صحيح|haadha muu ṣaḥiiḥ|Das ist nicht richtig
لا تروح|laa truuḥ|Geh nicht
لا تخاف|laa tkhaaf|Hab keine Angst`,
`A|نروح هسه؟|nruuḥ hassa?|Gehen wir jetzt?
B|لا، مو هسه|laa, muu hassa|Nein, nicht jetzt
A|ليش؟ إنت تعبان؟|leesh? inta taʿbaan?|Warum? Bist du müde?
B|ما أعرف|maa aʿruf|Ich weiß nicht`],
['Wenn du etwas nicht verstehst', 'Diese Sätze retten jedes Gespräch. Verstehen heißt im Irak iftiham, nicht fihim.',
`تحچي عربي؟|tiḥchi ʿarabi?|Sprichst du Arabisch?
أحچي شوية|aḥchi shwayya|Ich spreche ein bisschen
ما افتهمت|maa ftihamit|Ich habe nicht verstanden
افتهمت|iftihamit|Ich habe verstanden
شنو يعني؟|shinu yaʿni?|Was bedeutet das?
مرة ثانية|marra thaanya|noch einmal
على كيفك|ʿala keefak|Langsam, in Ruhe
شلون تگول هذا؟|shloon tguul haadha?|Wie sagt man das?`,
`A|تحچي عربي؟|tiḥchi ʿarabi?|Sprichst du Arabisch?
B|أحچي شوية|aḥchi shwayya|Ich spreche ein bisschen
A|وين تعلمت؟|ween tʿallamit?|Wo hast du es gelernt?
B|ما افتهمت. مرة ثانية، الله يخليك|maa ftihamit. marra thaanya, alla ykhalliik|Ich habe nicht verstanden. Noch einmal, bitte`],
['Wie du dich fühlst', 'shbiik? heißt „was ist mit dir?“ und klingt fürsorglich. Frauen hängen an diese Eigenschaften ein -a: taʿbaana, farḥaana.',
`آني فرحان|aani farḥaan|Ich freue mich
آني زعلان|aani zaʿlaan|Ich bin sauer
آني تعبان|aani taʿbaan|Ich bin müde und erschöpft
آني نعسان|aani naʿsaan|Ich bin schläfrig
آني مريض|aani mariiḍ|Ich bin krank
راسي يوجعني|raasi yoojaʿni|Mein Kopf tut weh
شبيك؟|shbiik?|Was ist mit dir?
مشتاقلك|mishtaaqlak|Ich vermisse dich`,
`A|شبيك؟|shbiik?|Was ist mit dir?
B|راسي يوجعني|raasi yoojaʿni|Mein Kopf tut weh
A|إنت مريض؟|inta mariiḍ?|Bist du krank?
B|لا، بس تعبان|laa, bas taʿbaan|Nein, nur müde`],
['Beschreiben', 'kullish verstärkt, hwaaya meint die Menge: kullish ḥilu ist „sehr schön“, hwaaya fluus „viel Geld“.',
`كلش|kullish|sehr
هواية|hwaaya|viel
حلو|ḥilu|schön
چبير|chibiir|groß
زغير|zghayyir|klein
جديد|jidiid|neu
عتيگ|ʿatiig|alt (Sachen)
حار|ḥaarr|heiß
بارد|baarid|kalt
الجو كلش حار|ij-jaww kullish ḥaarr|Das Wetter ist sehr heiß`,
`A|شلون الجو ببغداد؟|shloon ij-jaww b-baghdaad?|Wie ist das Wetter in Bagdad?
B|كلش حار|kullish ḥaarr|Sehr heiß
A|والبيت؟ چبير؟|w-il-beet? chibiir?|Und das Haus? Ist es groß?
B|لا زغير، بس حلو|laa zghayyir, bas ḥilu|Nein, klein, aber schön`],
['Zu Besuch', 'ʿaashat iidak sagst du dem, der gekocht oder etwas für dich gemacht hat: „Mögen deine Hände leben“. Zu einer Frau: ʿaashat iidich.',
`فوت|fuut|Komm rein
اگعد|ugʿud|Setz dich
البيت بيتك|il-beet beetak|Fühl dich wie zu Hause
تشرب چاي؟|tishrab chaay?|Trinkst du Tee?
عاشت إيدك|ʿaashat iidak|Danke für deine Mühe (wörtlich: Mögen deine Hände leben)
الله يسلمك|alla ysallmak|Gott behüte dich
دير بالك على نفسك|diir baalak ʿala nafsak|Pass auf dich auf
تصبح على خير|tiṣbaḥ ʿala kheer|Gute Nacht`,
`A|هلا، فوت! البيت بيتك|hala, fuut! il-beet beetak|Hallo, komm rein! Fühl dich wie zu Hause
B|شكراً، الله يسلمك|shukran, alla ysallmak|Danke, Gott behüte dich
A|اگعد. تشرب چاي؟|ugʿud. tishrab chaay?|Setz dich. Trinkst du Tee?
B|اي. عاشت إيدك|ii. ʿaashat iidak|Ja. Danke für deine Mühe`],
['Am Telefon', 'wiyya heißt „mit“: wiyyaaya mit mir, wiyyaak mit dir. Am Telefon fragst du deshalb wörtlich: Wer ist mit mir?',
`ألو، منو وياية؟|aloo, minu wiyyaaya?|Hallo, wer ist dran?
أگدر أحچي ويا علي؟|agdar aḥchi wiyya ʿali?|Kann ich mit Ali sprechen?
هو مو هنا هسه|huwwa muu hnaa hassa|Er ist gerade nicht hier
راح أخابرك بعدين|raḥ akhaabrak baʿdeen|Ich rufe dich später an
ما أسمعك زين|maa asimʿak zeen|Ich höre dich nicht gut
دزلي رسالة|dizz-li risaala|Schick mir eine Nachricht
شنو رقمك؟|shinu raqmak?|Wie ist deine Nummer?
لحظة، الله يخليك|laḥẓa, alla ykhalliik|Einen Moment, bitte`,
`A|ألو، منو وياية؟|aloo, minu wiyyaaya?|Hallo, wer ist dran?
B|آني حسن. أگدر أحچي ويا علي؟|aani ḥasan. agdar aḥchi wiyya ʿali?|Ich bin Hasan. Kann ich mit Ali sprechen?
A|هو مو هنا هسه|huwwa muu hnaa hassa|Er ist gerade nicht hier
B|زين، راح أخابرك بعدين|zeen, raḥ akhaabrak baʿdeen|Gut, ich rufe dich später an`],
['Arbeit', 'dawaam ist die Arbeitszeit, shughul die Arbeit selbst. Wer im Irak sagt, er sei im dawaam, ist gerade im Dienst.',
`شنو شغلك؟|shinu shughlak?|Was arbeitest du?
آني مهندس|aani muhandis|Ich bin Ingenieur
أشتغل بشركة|ashtughul b-sharika|Ich arbeite in einer Firma
الدوام يبدي الساعة تسعة|id-dawaam yibdi is-saaʿa tisʿa|Die Arbeit beginnt um neun Uhr
عندي اجتماع باچر|ʿindi ijtimaaʿ baachir|Ich habe morgen eine Besprechung
اليوم أكو شغل هواية|il-yoom aku shughul hwaaya|Heute gibt es viel Arbeit
خلصت شغلي|khallaṣit shughli|Ich bin mit meiner Arbeit fertig
لازم أرجع للبيت|laazim arjaʿ lil-beet|Ich muss nach Hause`,
`A|شنو شغلك؟|shinu shughlak?|Was arbeitest du?
B|آني مهندس، أشتغل بشركة|aani muhandis, ashtughul b-sharika|Ich bin Ingenieur, ich arbeite in einer Firma
A|عندك شغل هواية؟|ʿindak shughul hwaaya?|Hast du viel Arbeit?
B|اي، وعندي اجتماع باچر|ii, w-ʿindi ijtimaaʿ baachir|Ja, und morgen habe ich eine Besprechung`],
['Dein Tag', 'Regelmäßiges steht ohne da-: arjaʿ heißt „ich komme zurück“, und zwar jeden Tag. Frühstücken heißt im Irak atrayyag.',
`أگعد الساعة ستة|agʿud is-saaʿa sitta|Ich stehe um sechs Uhr auf
أتريگ ويا أهلي|atrayyag wiyya ahli|Ich frühstücke mit meiner Familie
أطلع للدوام|aṭlaʿ lid-dawaam|Ich gehe zur Arbeit
أتغدى بالشغل|atghadda b-ish-shughul|Ich esse bei der Arbeit zu Mittag
أرجع العصر|arjaʿ il-ʿaṣir|Ich komme am Nachmittag zurück
أتعشى بالبيت|atʿashsha b-il-beet|Ich esse zu Hause zu Abend
أقرا كتاب|aqra kitaab|Ich lese ein Buch
أنام الساعة عشرة|anaam is-saaʿa ʿashra|Ich schlafe um zehn Uhr`,
`A|شوكت تگعد؟|shwakit tigʿud?|Wann stehst du auf?
B|أگعد الساعة ستة|agʿud is-saaʿa sitta|Ich stehe um sechs Uhr auf
A|وشوكت ترجع للبيت؟|w-shwakit tirjaʿ lil-beet?|Und wann kommst du nach Hause?
B|أرجع العصر وأتعشى بالبيت|arjaʿ il-ʿaṣir w-atʿashsha b-il-beet|Ich komme am Nachmittag zurück und esse zu Hause zu Abend`],
['Wenn und weil', 'idha ist „wenn“ für etwas, das passieren kann. loo steht für das, was nicht mehr geht: loo adri, wenn ich es gewusst hätte.',
`إذا تريد، نروح|idha triid, nruuḥ|Wenn du willst, gehen wir
إذا عندك وكت، تعال|idha ʿindak wakit, taʿaal|Wenn du Zeit hast, komm
ما أجي لأن آني تعبان|maa aji liʾan aani taʿbaan|Ich komme nicht, weil ich müde bin
أتعلم عراقي لأن أحب العراق|atʿallam ʿiraaqi liʾan aḥibb il-ʿiraaq|Ich lerne Irakisch, weil ich den Irak liebe
بس ما عندي وكت|bas maa ʿindi wakit|Aber ich habe keine Zeit
يمكن راح أجي|yimkin raḥ aji|Vielleicht komme ich
لو أدري، چان إجيت|loo adri, chaan ijeet|Hätte ich es gewusst, wäre ich gekommen
حتى نشوفك|ḥatta nshuufak|Damit wir dich sehen`,
`A|إذا عندك وكت، تعال باچر|idha ʿindak wakit, taʿaal baachir|Wenn du Zeit hast, komm morgen
B|يمكن راح أجي، بس عندي شغل|yimkin raḥ aji, bas ʿindi shughul|Vielleicht komme ich, aber ich habe Arbeit
A|ليش ما إجيت البارحة؟|leesh maa ijeet il-baarḥa?|Warum bist du gestern nicht gekommen?
B|لأن چنت تعبان|liʾan chinit taʿbaan|Weil ich müde war`],
['Eine Reise erzählen', 'chaan macht aus jedem Satz Vergangenheit: ij-jaww ḥaarr, das Wetter ist heiß; chaan ij-jaww ḥaarr, das Wetter war heiß.',
`قبل سنة رحت للعراق|gabul sana riḥit lil-ʿiraaq|Vor einem Jahr reiste ich in den Irak
زرت كربلاء والنجف|zirit karbala w-in-najaf|Ich besuchte Kerbela und Nadschaf
چان الجو حار|chaan ij-jaww ḥaarr|Das Wetter war heiß
شفنا ناس هواية|shifna naas hwaaya|Wir sahen viele Leute
أكلنا أكل طيب|akalna akil ṭayyib|Wir aßen leckeres Essen
بعدين رجعنا للبيت|baʿdeen rjaʿna lil-beet|Danach kehrten wir nach Hause zurück
چانت سفرة حلوة|chaanat safra ḥilwa|Es war eine schöne Reise
ما راح أنساها|maa raḥ ansaaha|Ich werde sie nicht vergessen`,
`A|شلون چانت السفرة؟|shloon chaanat is-safra?|Wie war die Reise?
B|چانت كلش حلوة. زرت كربلاء والنجف|chaanat kullish ḥilwa. zirit karbala w-in-najaf|Sie war sehr schön. Ich besuchte Kerbela und Nadschaf
A|وشلون چان الجو؟|w-shloon chaan ij-jaww?|Und wie war das Wetter?
B|چان حار، بس ما راح أنساها|chaan ḥaarr, bas maa raḥ ansaaha|Es war heiß, aber ich werde sie nicht vergessen`],
['Deine Meinung', 'Recht haben heißt wörtlich „bei dir ist Recht“: ʿindak ḥaqq. Mit b-raʾyi leitest du ein, was du selbst denkst.',
`شتگول؟|sh-itguul?|Was meinst du?
برأيي هذا أحسن|b-raʾyi haadha aḥsan|Meiner Meinung nach ist das besser
عندك حق|ʿindak ḥaqq|Du hast recht
آني مو متأكد|aani muu mitʾakkid|Ich bin nicht sicher
ما أعتقد|maa aʿtiqid|Ich glaube nicht
هذا مهم|haadha muhimm|Das ist wichtig
أحب الچاي أكثر من الگهوة|aḥibb ich-chaay akthar min il-gahwa|Ich mag Tee lieber als Kaffee
ما يخالف|maa ykhaalif|Das macht nichts`,
`A|شتگول؟ هذا لو ذاك؟|sh-itguul? haadha loo dhaak?|Was meinst du? Dieses oder jenes?
B|برأيي هذا أحسن|b-raʾyi haadha aḥsan|Meiner Meinung nach ist dieses besser
A|بس غالي|bas ghaali|Aber es ist teuer
B|عندك حق. ما يخالف، ناخذ ذاك|ʿindak ḥaqq. maa ykhaalif, naakhudh dhaak|Du hast recht. Macht nichts, wir nehmen jenes`],
['Vergleichen', 'Größer, billiger, besser folgen einem Muster mit a- am Anfang: akbar, arkhaṣ, aḥsan. „Als“ heißt min.',
`بغداد أكبر من النجف|baghdaad akbar min in-najaf|Bagdad ist größer als Nadschaf
هذا أرخص من ذاك|haadha arkhaṣ min dhaak|Dieses ist billiger als jenes
أخوية أكبر مني|akhuuya akbar minni|Mein Bruder ist älter als ich
هذا أحسن شي|haadha aḥsan shii|Das ist das Beste
نفس الشي|nafs ish-shii|Das Gleiche
هذا يعجبني|haadha yiʿjibni|Das gefällt mir
اليوم أحسن من البارحة|il-yoom aḥsan min il-baarḥa|Heute ist es besser als gestern
كل يوم أتعلم أكثر|kull yoom atʿallam akthar|Jeden Tag lerne ich mehr`,
`A|هذا يعجبك؟|haadha yiʿjibak?|Gefällt dir das?
B|اي، بس ذاك أرخص|ii, bas dhaak arkhaṣ|Ja, aber jenes ist billiger
A|هو نفس الشي؟|huwwa nafs ish-shii?|Ist es das Gleiche?
B|لا، هذا أحسن|laa, haadha aḥsan|Nein, dieses ist besser`],
['Beim Arzt', 'Schmerzen drückst du mit „tut mir weh“ aus: raasi yoojaʿni, mein Kopf tut weh. Bei weiblichen Wörtern wie baṭin wird daraus toojaʿni.',
`بطني توجعني|baṭni toojaʿni|Mein Bauch tut weh
عندي سخونة|ʿindi skhuuna|Ich habe Fieber
من شوكت؟|min shwakit?|Seit wann?
من البارحة|min il-baarḥa|Seit gestern
لازم تروح للطبيب|laazim truuḥ liṭ-ṭabiib|Du musst zum Arzt gehen
مرتين باليوم|marrteen b-il-yoom|Zweimal am Tag
وين أقرب صيدلية؟|ween aqrab ṣaydaliyya?|Wo ist die nächste Apotheke?
سلامتك|salaamtak|Gute Besserung`,
`A|شبيك؟|shbiik?|Was ist mit dir?
B|بطني توجعني وعندي سخونة|baṭni toojaʿni w-ʿindi skhuuna|Mein Bauch tut weh und ich habe Fieber
A|من شوكت؟|min shwakit?|Seit wann?
B|من البارحة|min il-baarḥa|Seit gestern
A|لازم تروح للطبيب. سلامتك|laazim truuḥ liṭ-ṭabiib. salaamtak|Du musst zum Arzt gehen. Gute Besserung`],
['Im Taxi', 'Der Fahrer wartet auf klare Ansagen: waddiini lil-…, bring mich zu …, und waggif hnaa, halt hier an.',
`وديني للمطار|waddiini lil-maṭaar|Bring mich zum Flughafen
شگد تاخذ؟|shgad taakhudh?|Wie viel nimmst du?
وگف هنا، الله يخليك|waggif hnaa, alla ykhalliik|Halt hier an, bitte
أكو زحمة هواية|aku zaḥma hwaaya|Es ist viel Verkehr
شگد يطول الطريق؟|shgad yṭawwil iṭ-ṭariiq?|Wie lange dauert der Weg?
نص ساعة|nuṣṣ saaʿa|Eine halbe Stunde
ما أعرف الطريق|maa aʿruf iṭ-ṭariiq|Ich kenne den Weg nicht
وصلنا|wuṣalna|Wir sind angekommen`,
`A|وديني للمطار. شگد تاخذ؟|waddiini lil-maṭaar. shgad taakhudh?|Bring mich zum Flughafen. Wie viel nimmst du?
B|عشرة. بس أكو زحمة هواية|ʿashra. bas aku zaḥma hwaaya|Zehn. Aber es ist viel Verkehr
A|شگد يطول الطريق؟|shgad yṭawwil iṭ-ṭariiq?|Wie lange dauert der Weg?
B|نص ساعة، إن شاء الله|nuṣṣ saaʿa, in shaaʾ allaah|Eine halbe Stunde, so Gott will`],
['Typisch irakisch', 'khoosh steht immer vor dem Wort, das es lobt: khoosh fikra, gute Idee. Andere Eigenschaften stehen dahinter.',
`على راسي|ʿala raasi|Sehr gern (wörtlich: auf meinem Kopf)
على عيني|ʿala ʿeeni|Mit Vergnügen (wörtlich: auf meinem Auge)
خوش فكرة|khoosh fikra|Gute Idee
خوش ولد|khoosh walad|Ein guter Kerl
صار|ṣaar|Abgemacht
يلا نروح|yalla nruuḥ|Los, gehen wir
الله كريم|alla kariim|Gott ist großzügig (es wird schon)
شصار؟|sh-ṣaar?|Was ist passiert?`,
`A|نشرب چاي؟|nishrab chaay?|Trinken wir Tee?
B|خوش فكرة! يلا نروح|khoosh fikra! yalla nruuḥ|Gute Idee! Los, gehen wir
A|تگدر تساعدني باچر؟|tigdar tsaaʿidni baachir?|Kannst du mir morgen helfen?
B|على عيني|ʿala ʿeeni|Mit Vergnügen`],
['Probleme lösen', 'khalliina, wörtlich „lass uns“, macht aus jedem Vorschlag eine Einladung: khalliina niḥchi, lass uns reden.',
`أكو مشكلة زغيرة|aku mushkila zghayyra|Es gibt ein kleines Problem
التلفون ما يشتغل|it-talafoon maa yishtughul|Das Telefon funktioniert nicht
مو مشكلتي|muu mushkilti|Nicht mein Problem
لا تزعل مني|laa tizʿal minni|Sei mir nicht böse
خلينا نحچي|khalliina niḥchi|Lass uns reden
راح نلگي حل|raḥ nilgi ḥall|Wir werden eine Lösung finden
آني غلطان|aani ghalṭaan|Ich liege falsch
كلشي راح يصير زين|kullshi raḥ yṣiir zeen|Alles wird gut`,
`A|شصار؟|sh-ṣaar?|Was ist passiert?
B|أكو مشكلة زغيرة. التلفون ما يشتغل|aku mushkila zghayyra. it-talafoon maa yishtughul|Es gibt ein kleines Problem. Das Telefon funktioniert nicht
A|لا تخاف، راح نلگي حل|laa tkhaaf, raḥ nilgi ḥall|Keine Angst, wir werden eine Lösung finden
B|شكراً. إنت خوش ولد|shukran. inta khoosh walad|Danke. Du bist ein guter Kerl`],
['Von dir erzählen', 'ṣaar-li plus Zeit heißt „ich mache das seit …“: ṣaar-li sana atʿallam, ich lerne seit einem Jahr.',
`أريد أحچيلك عن نفسي|ariid aḥchiilak ʿan nafsi|Ich möchte dir von mir erzählen
صار لي سنة أتعلم عراقي|ṣaar-li sana atʿallam ʿiraaqi|Ich lerne seit einem Jahr Irakisch
أحچي ألماني وشوية عربي|aḥchi almaani w-shwayya ʿarabi|Ich spreche Deutsch und ein bisschen Arabisch
بالأول چان صعب|b-il-awwal chaan ṣaʿub|Am Anfang war es schwer
هسه صار أسهل|hassa ṣaar ashal|Jetzt ist es leichter geworden
أحب أحچي ويا الناس|aḥibb aḥchi wiyya in-naas|Ich rede gern mit Leuten
أريد أسافر لبغداد|ariid asaafir l-baghdaad|Ich möchte nach Bagdad reisen
نشوفك مرة ثانية|nshuufak marra thaanya|Wir sehen dich wieder`,
`A|وين تعلمت عراقي؟|ween tʿallamit ʿiraaqi?|Wo hast du Irakisch gelernt?
B|بالبيت. صار لي سنة أتعلم|b-il-beet. ṣaar-li sana atʿallam|Zu Hause. Ich lerne seit einem Jahr
A|صعب؟|ṣaʿub?|Ist es schwer?
B|بالأول چان صعب، هسه صار أسهل|b-il-awwal chaan ṣaʿub, hassa ṣaar ashal|Am Anfang war es schwer, jetzt ist es leichter geworden
A|زين! نشوفك ببغداد، إن شاء الله|zeen! nshuufak b-baghdaad, in shaaʾ allaah|Gut! Wir sehen dich in Bagdad, so Gott will`]
];
// Dieselben Lektionen auf Englisch: # Titel || Tipp, dann die Wörter in derselben Reihenfolge, > weitere Sätze aus dem Gespräch
const KURS_AR_EN = `#Greetings || Greetings depend on who you are talking to: add -ak for a man and -ich for a woman. So shloon (how) becomes shloonak or shloonich.
Hello / Peace be upon you / And peace be upon you too / How are you? (to a man) / How are you? (to a woman) / Fine, thank God / What's new? / Everything is fine / Goodbye
> And peace be upon you too, how are you? / Fine, thank God. What's new?
#Being polite || maaku means “there isn't”. You need it all the time, for example in maaku mushkila: no problem.
Thank you / You're welcome / Yes / No / Here you go, take it or come in / Please, be so kind (literally: may God keep you) / I'm sorry / No problem
> Please, come in
#I, you, we || In Iraq the word for “I” is aani, not ana as in most other dialects. You leave out “am” and “is”: aani zeen means “I good”, so “I'm fine”.
I / you (man) / you (woman) / he / she / we / you (several people) / they / I'm fine
> How are you? / I'm fine, and you? / We are fine / Thank God
#Getting to know each other || You attach possession to the end: ism is the name, ismi my name, ismak your name (man), ismich your name (woman).
What's your name? / My name is Ali / Where are you from? / I'm from Germany / Where do you live? / I live in Baghdad / This is my friend / Nice to meet you
> My name is Ali, and you? / My name is Hasan. Where are you from?
#Asking questions || Before verbs, shinu (what) often shrinks to sh-: sh-triid? means “what do you want?”. You hear this in almost every conversation in Iraq.
What? / Who? / Where? / When? / Why? / How? / How much? / Who is that? / What is that?
> That's Ali / Where does he live? / In Baghdad
#There is, there isn't || aku and maaku are typically Iraqi. aku means “there is”, maaku “there isn't”. With a rising voice, aku becomes a question.
There is / There isn't / Is there any water? / There is no time / Is anyone here? / There is nobody here / There is nothing / What's going on here?
> Yes, come in / Yes, there is, here you go
#Family || With father and brother, “my” ends in -uuya: abuuya, akhuuya. Otherwise a simple -i is enough: ummi, ukhti. Grandma is biibi in Iraq.
my father / my mother / my brother / my sister / my wife / my son / my daughter / my grandfather / grandma
> Who is that? / That's my brother / And that (a woman)? / That's my mother
#Numbers up to ten || After numbers from three to ten the word is in the plural. For “two” you often just add -een: yoom is one day, yoomeen are two days.
one / two / three / four / five / six / seven / eight / nine / ten
> How much do you want? / Three / Three or four? / No, five
#Days and time || hassa (now) is one of the most Iraqi words of all. Tomorrow is baachir, with a ch as in “cheese” in the middle.
now / today / tomorrow / yesterday / in the morning / at night / later / What time is it? / It's five o'clock
> What time is it now? / Shall we go now? / No, later
#At home || il- is the article for everything: “the”. Before letters such as sh, s, t or j it adapts: ish-shaariʿ, the street.
house / door / room / kitchen / table / chair / window / bed / I'm at home
> Where are you? / Where is my mother? / In the kitchen
#Food and drink || Rice is timman in Iraq, a word hardly known anywhere else. Fish is simach, coffee gahwa.
water / tea / coffee / bread / rice / meat / chicken / fish / sugar
> What do you want? / I would like tea / With sugar? / Yes, thank you
#Ordering and thanking || You say b-il-ʿaafya when someone is eating or has eaten. Literally you are wishing them health.
I would like tea / Without sugar / I'm hungry / I'm thirsty / What would you like? / The food is delicious / Enjoy your meal / The bill, please
> I'm hungry. I would like rice and meat / Here you go, enjoy your meal / Thank you, the food is delicious
#Want, can, must || You simply put two verbs one after the other, without “to”: ariid aruuḥ means “I want to go”. The g in agdar sounds like the g in “garden”.
I want / I don't want / I can / I can't / I have to go / I want to learn Iraqi Arabic / Can you help me? / I love Iraq
> Good! Why? / I love Iraq. Can you help me? / Yes, I can
#Shopping || beesh? asks for the price. Haggling is part of it, and it usually starts with ghaali (expensive).
How much is this? / expensive / cheap / money / market / shop / I'll take this / I have no money
> Ten / No, very expensive / Fine, eight / Fine, I'll take it
#To have || There is no verb for “have”. You say “with me is”: ʿindi. To negate it, put maa in front.
I have / You have (man) / He has / We have / I don't have / I have a question / Do you have time? / I have a car
> Yes, please / What is it?
#Finding your way || Straight ahead is gubal. Commands to a man are short: ruuḥ, go! For a woman, add an -i: ruuḥi.
Where is the mosque? / right / left / straight ahead / near / far / here / there / Go right
> Go straight ahead and then right / Is it far? / No, near
#What are you doing right now? || da- before the verb means: right now. aakul is “I eat”, da-aakul “I am eating”.
What are you doing right now? / I'm working / I'm studying / I'm eating / I'm talking / I can hear you / We're drinking tea / Where are you going?
> Hello, what are you doing right now? / I'm working, and you? / Enjoy your meal, both of you
#Making plans || raḥ before the verb makes the future: aruuḥ is “I go”, raḥ aruuḥ “I will go”.
I will go / I will come / I'll see you tomorrow / What will you do? / We will travel / I'm staying at home / I'll call you / God willing
> What will you do tomorrow? / I'll come to you
#What happened yesterday? || In the past tense “I” ends in -it, just like “you” when talking to a man. So riḥit means “I went” or “you went”, and the context makes it clear.
I went / I came / I ate / I drank / I saw / I said / I did / I went to the market / What did you do yesterday?
> Did you see Ali? / No, I didn't see him
#Saying no || Two words for “not”: maa before verbs, muu before everything else. maa ariid, but muu zeen. You form prohibitions with laa.
not (before adjectives) / not good / not now / I'm not tired / I don't know / That's not right / Don't go / Don't be afraid
> Shall we go now? / No, not now / Why? Are you tired?
#When you don't understand || These sentences save every conversation. In Iraq, to understand is iftiham, not fihim.
Do you speak Arabic? / I speak a little / I didn't understand / I understood / What does that mean? / once more / Slowly, take your time / How do you say that?
> Where did you learn it? / I didn't understand. Once more, please
#How you feel || shbiik? means “what's wrong with you?” and sounds caring. Women add an -a to these adjectives: taʿbaana, farḥaana.
I'm happy / I'm angry / I'm tired and exhausted / I'm sleepy / I'm ill / My head hurts / What's wrong? / I miss you
> Are you ill? / No, just tired
#Describing things || kullish strengthens, hwaaya is about the amount: kullish ḥilu is “very beautiful”, hwaaya fluus “a lot of money”.
very / a lot / beautiful / big / small / new / old (things) / hot / cold / The weather is very hot
> What's the weather like in Baghdad? / Very hot / And the house? Is it big? / No, small but beautiful
#Visiting someone || You say ʿaashat iidak to the person who cooked or made something for you: “May your hands live”. To a woman: ʿaashat iidich.
Come in / Sit down / Make yourself at home / Would you like tea? / Thank you for your effort (literally: may your hands live) / God protect you / Take care of yourself / Good night
> Hello, come in! Make yourself at home / Thank you, God protect you / Sit down. Would you like tea? / Yes. Thank you for your effort
#On the phone || wiyya means “with”: wiyyaaya with me, wiyyaak with you. That's why on the phone you literally ask: who is with me?
Hello, who's speaking? / Can I speak to Ali? / He's not here right now / I'll call you later / I can't hear you well / Send me a message / What's your number? / One moment, please
> This is Hasan. Can I speak to Ali? / Good, I'll call you later
#Work || dawaam is working hours, shughul is the work itself. Someone in Iraq who says he is at the dawaam is on duty right now.
What do you do for work? / I'm an engineer / I work for a company / Work starts at nine o'clock / I have a meeting tomorrow / There's a lot of work today / I've finished my work / I have to go home
> I'm an engineer, I work for a company / Do you have a lot of work? / Yes, and I have a meeting tomorrow
#Your day || Regular things go without da-: arjaʿ means “I come back”, and every day at that. To have breakfast is atrayyag in Iraq.
I get up at six o'clock / I have breakfast with my family / I go to work / I have lunch at work / I come back in the afternoon / I have dinner at home / I read a book / I go to sleep at ten o'clock
> When do you get up? / And when do you come home? / I come back in the afternoon and have dinner at home
#If and because || idha is “if” for something that can happen. loo is for things that can no longer happen: loo adri, if I had known.
If you want, we'll go / If you have time, come / I'm not coming because I'm tired / I'm learning Iraqi Arabic because I love Iraq / But I don't have time / Maybe I'll come / If I had known, I would have come / So that we can see you
> If you have time, come tomorrow / Maybe I'll come, but I have work / Why didn't you come yesterday? / Because I was tired
#Telling someone about a trip || chaan turns any sentence into the past: ij-jaww ḥaarr, the weather is hot; chaan ij-jaww ḥaarr, the weather was hot.
A year ago I travelled to Iraq / I visited Karbala and Najaf / The weather was hot / We saw a lot of people / We ate delicious food / After that we returned home / It was a beautiful trip / I won't forget it
> How was the trip? / It was very beautiful. I visited Karbala and Najaf / And how was the weather? / It was hot, but I won't forget it
#Your opinion || To be right is literally “with you is right”: ʿindak ḥaqq. b-raʾyi introduces what you think yourself.
What do you think? / In my opinion this is better / You're right / I'm not sure / I don't think so / This is important / I like tea more than coffee / It doesn't matter
> What do you think? This one or that one? / In my opinion this one is better / But it's expensive / You're right. Never mind, we'll take that one
#Comparing || Bigger, cheaper and better follow a pattern with a- at the beginning: akbar, arkhaṣ, aḥsan. “Than” is min.
Baghdad is bigger than Najaf / This is cheaper than that / My brother is older than me / This is the best / The same / I like this / Today is better than yesterday / I learn more every day
> Do you like this? / Yes, but that one is cheaper / Is it the same? / No, this one is better
#At the doctor's || You express pain with “hurts me”: raasi yoojaʿni, my head hurts. With feminine words like baṭin it becomes toojaʿni.
My stomach hurts / I have a fever / Since when? / Since yesterday / You have to go to the doctor / Twice a day / Where is the nearest pharmacy? / Get well soon
> What's wrong? / My stomach hurts and I have a fever / You have to go to the doctor. Get well soon
#In a taxi || The driver expects clear instructions: waddiini lil-…, take me to …, and waggif hnaa, stop here.
Take me to the airport / How much do you charge? / Stop here, please / There's a lot of traffic / How long does it take? / Half an hour / I don't know the way / We've arrived
> Take me to the airport. How much do you charge? / Ten. But there's a lot of traffic / Half an hour, God willing
#Typically Iraqi || khoosh always comes before the word it praises: khoosh fikra, good idea. Other adjectives come after.
Gladly (literally: on my head) / With pleasure (literally: on my eye) / Good idea / A good guy / Agreed / Come on, let's go / God is generous (it will work out) / What happened?
> Shall we drink tea? / Good idea! Come on, let's go / Can you help me tomorrow? / With pleasure
#Solving problems || khalliina, literally “let us”, turns any suggestion into an invitation: khalliina niḥchi, let's talk.
There's a small problem / The phone isn't working / Not my problem / Don't be angry with me / Let's talk / We will find a solution / I'm wrong / Everything will be fine
> What happened? / There's a small problem. The phone isn't working / Don't worry, we will find a solution / Thank you. You're a good guy
#Talking about yourself || ṣaar-li plus a period of time means “I've been doing this for …”: ṣaar-li sana atʿallam, I've been learning for a year.
I'd like to tell you about myself / I've been learning Iraqi Arabic for a year / I speak German and a little Arabic / It was hard at the beginning / Now it has become easier / I like talking to people / I'd like to travel to Baghdad / We'll see you again
> Where did you learn Iraqi Arabic? / At home. I've been learning for a year / Is it hard? / It was hard at the beginning, now it has become easier / Great! We'll see you in Baghdad, God willing`;
