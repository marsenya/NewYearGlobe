(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const locales = { ru:'ru-RU', en:'en-US', es:'es-ES', fr:'fr-FR', de:'de-DE', pt:'pt-BR', zh:'zh-CN', ja:'ja-JP', ar:'ar', hi:'hi-IN' };
  const i18n = {
    ru:{loading:'Собираем планету и синхронизируем время…',deviceCountdown:'ДО НОВОГО ГОДА У ВАС',globeLoading:'ПОДКЛЮЧАЕМСЯ К ПЛАНЕТЕ',globeReady:'ПЛАНЕТА В СЕТИ',globeOffline:'ГЛОБУС НЕДОСТУПЕН',findMe:'Найти меня',randomPlace:'Случайное место',reset:'Сбросить ×',localTime:'МЕСТНОЕ ВРЕМЯ',timeZone:'ЧАСОВОЙ ПОЯС',untilMidnight:'ДО 1 ЯНВАРЯ',lookup:'Ищем название места…',infoBannerTitle:'Узнай больше о проекте',infoBannerSub:'Как работает время на нашей планете',drawerKicker:'NEWYEAR GLOBE · ОТКРОЙ МИР',drawerTitle:'Новый год — в своём времени',yourLocalTime:'ВАШЕ ЛОКАЛЬНОЕ ВРЕМЯ',deviceTimeNote:'Этот отсчёт рассчитан по часам и часовому поясу устройства посетителя.',waveTitle:'Новый год движется волной',waveText:'Из-за часовых поясов полночь наступает в разных точках Земли не одновременно. Выбери место на глобусе, чтобы увидеть его местное время и личный обратный отсчёт.',calendarTitle:'А если Новый год отмечают в другую дату?',calendarIntro:'Основной таймер NewYearGlobe считает до 1 января по григорианскому календарю. Но в разных культурах есть и другие новогодние даты:',calendarChinese:'Лунный Новый год — Китай и ряд стран Восточной Азии; обычно январь или февраль.',calendarNowruz:'Навруз — Иран, Афганистан и другие страны; весеннее равноденствие, около 20–21 марта.',calendarHijri:'Исламский Новый год — 1 мухаррама; дата ежегодно смещается относительно григорианского календаря.',calendarJewish:'Рош ха-Шана — еврейский Новый год, осенью по григорианскому календарю.',calendarEthiopian:'Эфиопский Новый год — обычно 11 сентября, иногда 12 сентября.',calendarCaveat:'Эти праздники не заменяют гражданский отсчёт до 1 января: традиции и официальные выходные различаются по странам и общинам.',calendarYearNote:'В некоторых странах отличается и нумерация лет: например, в Таиланде широко используется буддийская эра (григорианский год +543), а в эфиопском, еврейском и исламском календарях — собственный счёт лет. Этот проект показывает григорианскую дату.',geoNudgeTitle:'Показать меня на глобусе?',geoNudgeText:'Разреши геопозицию — это необязательно.',allow:'Разрешить',aboutProject:'О проекте',secretFound:'СЕКРЕТ НАЙДЕН',secretText:'Ты нашёл маленькую пасхалку. У каждого путешествия есть секретный маршрут.',visitShara:'Перейти на marsenya.github.io ↗',globeFallback:'Не удалось загрузить 3D-глобус. Проверь подключение к интернету.',deviceZone:'Время устройства',deviceTimeShort:'УСТРОЙСТВО',target:'1 января',selected:'Выбрана точка',yourLocation:'Ваше местоположение',random:'Случайная точка',placeFallback:'Точка на Земле',noPlace:'Название места недоступно',geoDenied:'Геопозиция недоступна. Можно выбрать точку на глобусе вручную.',geoSuccess:'Местоположение отмечено на глобусе.',geoUnsupported:'Этот браузер не поддерживает геолокацию.',timezoneError:'Не удалось определить часовой пояс для этой точки.',lookupError:'Часовой пояс определён, но название места сейчас недоступно.',musicOn:'Музыка включена',musicOff:'Музыка выключена',worldNewYear:'Новый год наступил!',worldNewYearText:'Где-то на Земле уже наступило 1 января.',selectedNewYear:'В выбранном месте наступил Новый год!',selectedNewYearText:'В этой точке уже 1 января.',randomChosen:'Случайная точка выбрана',soundLabel:'Включить или выключить музыку',geoError:'Не удалось получить геопозицию.',coords:'Координаты'},
    en:{loading:'Preparing the planet and synchronizing time…',deviceCountdown:'YOUR NEW YEAR COUNTDOWN',globeLoading:'CONNECTING TO THE PLANET',globeReady:'PLANET ONLINE',globeOffline:'GLOBE OFFLINE',findMe:'Find my location',randomPlace:'Random place',reset:'Reset ×',localTime:'LOCAL TIME',timeZone:'TIME ZONE',untilMidnight:'UNTIL JANUARY 1',lookup:'Finding place name…',infoBannerTitle:'Explore the project',infoBannerSub:'How time works across our planet',drawerKicker:'NEWYEAR GLOBE · EXPLORE THE WORLD',drawerTitle:'New Year — in its own time',yourLocalTime:'YOUR LOCAL TIME',deviceTimeNote:'This countdown uses the visitor’s device clock and time zone.',waveTitle:'The New Year travels in waves',waveText:'Because of time zones, midnight reaches places around Earth at different moments. Select a point on the globe to see its local time and countdown.',calendarTitle:'What about New Year on another date?',calendarIntro:'The main NewYearGlobe timer counts down to January 1 in the Gregorian calendar. Many cultures also celebrate other New Year dates:',calendarChinese:'Lunar New Year — China and parts of East Asia; usually in January or February.',calendarNowruz:'Nowruz — Iran, Afghanistan and other countries; around the spring equinox, March 20–21.',calendarHijri:'Islamic New Year — 1 Muharram; its Gregorian date shifts every year.',calendarJewish:'Rosh Hashanah — the Jewish New Year, in autumn on the Gregorian calendar.',calendarEthiopian:'Ethiopian New Year — usually September 11, sometimes September 12.',calendarCaveat:'These celebrations do not replace the civil January 1 countdown. Traditions and public holidays vary by country and community.',calendarYearNote:'Year numbering can differ too: Thailand commonly uses the Buddhist Era (Gregorian year +543), while Ethiopian, Hebrew and Hijri calendars have their own year counts. This project displays Gregorian dates.',geoNudgeTitle:'Show me on the globe?',geoNudgeText:'Allow location access — it is optional.',allow:'Allow',aboutProject:'About',secretFound:'SECRET FOUND',secretText:'You found a little easter egg. Every journey has a secret route.',visitShara:'Visit marsenya.github.io ↗',globeFallback:'The 3D globe could not load. Please check your internet connection.',deviceZone:'Device time',deviceTimeShort:'DEVICE',target:'January 1',selected:'Selected location',yourLocation:'Your location',random:'Random location',placeFallback:'A point on Earth',noPlace:'Place name unavailable',geoDenied:'Location is unavailable. You can select a point on the globe.',geoSuccess:'Your location is marked on the globe.',geoUnsupported:'This browser does not support geolocation.',timezoneError:'Could not determine the time zone for this point.',lookupError:'Time zone found, but the place name is unavailable right now.',musicOn:'Music enabled',musicOff:'Music disabled',worldNewYear:'Happy New Year!',worldNewYearText:'It is already January 1 somewhere on Earth.',selectedNewYear:'The New Year has arrived here!',selectedNewYearText:'It is already January 1 at this location.',randomChosen:'Random point selected',soundLabel:'Toggle music',geoError:'Could not get your location.',coords:'Coordinates'},
    es:{loading:'Preparando el planeta y sincronizando la hora…',deviceCountdown:'TU CUENTA ATRÁS',globeLoading:'CONECTANDO CON EL PLANETA',globeReady:'PLANETA EN LÍNEA',globeOffline:'GLOBO NO DISPONIBLE',findMe:'Encontrarme',randomPlace:'Lugar aleatorio',reset:'Reiniciar ×',localTime:'HORA LOCAL',timeZone:'ZONA HORARIA',untilMidnight:'HASTA EL 1 DE ENERO',lookup:'Buscando el nombre del lugar…',infoBannerTitle:'Descubre el proyecto',infoBannerSub:'Cómo funciona el tiempo en nuestro planeta',drawerKicker:'NEWYEAR GLOBE · EXPLORA EL MUNDO',drawerTitle:'Año Nuevo — cada lugar a su hora',yourLocalTime:'TU HORA LOCAL',deviceTimeNote:'Esta cuenta atrás utiliza el reloj y la zona horaria del dispositivo.',waveTitle:'El Año Nuevo avanza en oleadas',waveText:'Por las zonas horarias, la medianoche llega en distintos momentos. Selecciona un punto del globo para ver su hora local y su cuenta atrás.',calendarTitle:'¿Y si el Año Nuevo se celebra otra fecha?',calendarIntro:'El temporizador principal cuenta hasta el 1 de enero del calendario gregoriano. Muchas culturas también celebran otras fechas:',calendarChinese:'Año Nuevo lunar — China y partes de Asia oriental; normalmente en enero o febrero.',calendarNowruz:'Nowruz — Irán, Afganistán y otros países; alrededor del equinoccio de primavera, 20–21 de marzo.',calendarHijri:'Año Nuevo islámico — 1 de Muharram; la fecha gregoriana cambia cada año.',calendarJewish:'Rosh Hashaná — Año Nuevo judío, en otoño según el calendario gregoriano.',calendarEthiopian:'Año Nuevo etíope — normalmente el 11 de septiembre, a veces el 12.',calendarCaveat:'Estas celebraciones no sustituyen la cuenta civil hasta el 1 de enero. Las tradiciones varían según el país y la comunidad.',calendarYearNote:'También puede cambiar la numeración de los años: Tailandia usa habitualmente la era budista (año gregoriano +543); los calendarios etíope, hebreo e islámico tienen su propio cómputo. Este proyecto muestra fechas gregorianas.',geoNudgeTitle:'¿Mostrarme en el globo?',geoNudgeText:'Permitir ubicación es opcional.',allow:'Permitir',aboutProject:'Acerca del proyecto',secretFound:'SECRETO ENCONTRADO',secretText:'Has encontrado un pequeño secreto. Cada viaje tiene una ruta secreta.',visitShara:'Visitar marsenya.github.io ↗',globeFallback:'No se pudo cargar el globo 3D. Comprueba tu conexión.',deviceZone:'Hora del dispositivo',deviceTimeShort:'DISPOSITIVO',target:'1 de enero',selected:'Lugar seleccionado',yourLocation:'Tu ubicación',random:'Lugar aleatorio',placeFallback:'Un punto de la Tierra',noPlace:'Nombre no disponible',geoDenied:'Ubicación no disponible. Puedes elegir un punto manualmente.',geoSuccess:'Tu ubicación está marcada en el globo.',geoUnsupported:'Este navegador no admite geolocalización.',timezoneError:'No se pudo determinar la zona horaria.',lookupError:'Zona horaria detectada; nombre del lugar no disponible.',musicOn:'Música activada',musicOff:'Música desactivada',worldNewYear:'¡Feliz Año Nuevo!',worldNewYearText:'Ya es 1 de enero en algún lugar de la Tierra.',selectedNewYear:'¡El Año Nuevo ha llegado aquí!',selectedNewYearText:'En este lugar ya es 1 de enero.',randomChosen:'Punto aleatorio seleccionado',soundLabel:'Activar o desactivar música',geoError:'No se pudo obtener la ubicación.',coords:'Coordenadas'},
    fr:{loading:'Préparation de la planète et synchronisation de l’heure…',deviceCountdown:'VOTRE COMPTE À REBOURS',globeLoading:'CONNEXION À LA PLANÈTE',globeReady:'PLANÈTE EN LIGNE',globeOffline:'GLOBE INDISPONIBLE',findMe:'Me localiser',randomPlace:'Lieu aléatoire',reset:'Réinitialiser ×',localTime:'HEURE LOCALE',timeZone:'FUSEAU HORAIRE',untilMidnight:'JUSQU’AU 1er JANVIER',lookup:'Recherche du nom du lieu…',infoBannerTitle:'Découvrir le projet',infoBannerSub:'Le fonctionnement de l’heure sur notre planète',drawerKicker:'NEWYEAR GLOBE · EXPLOREZ LE MONDE',drawerTitle:'Nouvel An — chacun à son heure',yourLocalTime:'VOTRE HEURE LOCALE',deviceTimeNote:'Ce compte à rebours utilise l’horloge et le fuseau horaire de votre appareil.',waveTitle:'Le Nouvel An avance par vagues',waveText:'Avec les fuseaux horaires, minuit arrive à différents moments. Choisissez un point du globe pour voir son heure locale et son compte à rebours.',calendarTitle:'Et si le Nouvel An tombe à une autre date ?',calendarIntro:'Le minuteur principal compte jusqu’au 1er janvier du calendrier grégorien. De nombreuses cultures célèbrent aussi d’autres dates :',calendarChinese:'Nouvel An lunaire — Chine et Asie de l’Est ; généralement en janvier ou février.',calendarNowruz:'Nowruz — Iran, Afghanistan et ailleurs ; autour de l’équinoxe de printemps, les 20–21 mars.',calendarHijri:'Nouvel An islamique — 1er mouharram ; sa date grégorienne change chaque année.',calendarJewish:'Roch Hachana — Nouvel An juif, à l’automne dans le calendrier grégorien.',calendarEthiopian:'Nouvel An éthiopien — généralement le 11 septembre, parfois le 12.',calendarCaveat:'Ces fêtes ne remplacent pas le compte civil jusqu’au 1er janvier. Les traditions varient selon les pays et les communautés.',calendarYearNote:'La numérotation des années peut aussi différer : la Thaïlande utilise couramment l’ère bouddhique (année grégorienne +543) ; les calendriers éthiopien, hébraïque et hégirien ont leur propre décompte. Ce projet affiche les dates grégoriennes.',geoNudgeTitle:'Me montrer sur le globe ?',geoNudgeText:'L’accès à la position est facultatif.',allow:'Autoriser',aboutProject:'À propos',secretFound:'SECRET TROUVÉ',secretText:'Vous avez trouvé une petite surprise. Chaque voyage possède un itinéraire secret.',visitShara:'Visiter marsenya.github.io ↗',globeFallback:'Impossible de charger le globe 3D. Vérifiez votre connexion.',deviceZone:'Heure de l’appareil',deviceTimeShort:'APPAREIL',target:'1er janvier',selected:'Lieu sélectionné',yourLocation:'Votre position',random:'Lieu aléatoire',placeFallback:'Un point sur Terre',noPlace:'Nom indisponible',geoDenied:'Position indisponible. Vous pouvez choisir un point manuellement.',geoSuccess:'Votre position est indiquée sur le globe.',geoUnsupported:'Ce navigateur ne prend pas en charge la géolocalisation.',timezoneError:'Impossible de déterminer le fuseau horaire.',lookupError:'Fuseau détecté, mais nom du lieu indisponible.',musicOn:'Musique activée',musicOff:'Musique désactivée',worldNewYear:'Bonne année !',worldNewYearText:'Le 1er janvier est déjà arrivé quelque part sur Terre.',selectedNewYear:'Le Nouvel An est arrivé ici !',selectedNewYearText:'Il est déjà le 1er janvier à cet endroit.',randomChosen:'Point aléatoire sélectionné',soundLabel:'Activer ou couper la musique',geoError:'Impossible d’obtenir votre position.',coords:'Coordonnées'},
    de:{loading:'Planet wird vorbereitet und Zeit synchronisiert…',deviceCountdown:'IHR NEUJAHRS-COUNTDOWN',globeLoading:'VERBINDUNG ZUM PLANETEN',globeReady:'PLANET ONLINE',globeOffline:'GLOBUS NICHT VERFÜGBAR',findMe:'Mich finden',randomPlace:'Zufälliger Ort',reset:'Zurücksetzen ×',localTime:'ORTSZEIT',timeZone:'ZEITZONE',untilMidnight:'BIS 1. JANUAR',lookup:'Ortsnamen werden gesucht…',infoBannerTitle:'Mehr über das Projekt',infoBannerSub:'Wie Zeit auf unserem Planeten funktioniert',drawerKicker:'NEWYEAR GLOBE · DIE WELT ENTDECKEN',drawerTitle:'Neujahr — überall zu seiner Zeit',yourLocalTime:'IHRE LOKALE ZEIT',deviceTimeNote:'Dieser Countdown verwendet die Uhr und Zeitzone des Besuchergeräts.',waveTitle:'Das neue Jahr wandert in Wellen',waveText:'Durch Zeitzonen erreicht Mitternacht verschiedene Orte zu unterschiedlichen Zeiten. Wähle einen Punkt auf dem Globus.',calendarTitle:'Was ist mit Neujahr an einem anderen Datum?',calendarIntro:'Der Haupttimer zählt bis zum 1. Januar des gregorianischen Kalenders. Viele Kulturen feiern weitere Neujahrstage:',calendarChinese:'Mondneujahr — China und Teile Ostasiens; meist im Januar oder Februar.',calendarNowruz:'Nowruz — Iran, Afghanistan und weitere Länder; zur Tagundnachtgleiche am 20.–21. März.',calendarHijri:'Islamisches Neujahr — 1. Muharram; das gregorianische Datum verschiebt sich jedes Jahr.',calendarJewish:'Rosch ha-Schana — jüdisches Neujahr im Herbst des gregorianischen Kalenders.',calendarEthiopian:'Äthiopisches Neujahr — meist am 11. September, manchmal am 12.',calendarCaveat:'Diese Feste ersetzen nicht den zivilen Countdown bis zum 1. Januar. Traditionen unterscheiden sich je nach Land und Gemeinschaft.',calendarYearNote:'Auch die Jahreszählung kann abweichen: Thailand verwendet häufig die buddhistische Ära (gregorianisches Jahr +543); der äthiopische, hebräische und Hidschri-Kalender haben eigene Jahreszahlen. Dieses Projekt zeigt gregorianische Daten.',geoNudgeTitle:'Mich auf dem Globus zeigen?',geoNudgeText:'Standortzugriff ist freiwillig.',allow:'Erlauben',aboutProject:'Über das Projekt',secretFound:'GEHEIMNIS ENTDECKT',secretText:'Du hast ein kleines Easter Egg gefunden. Jede Reise hat eine geheime Route.',visitShara:'marsenya.github.io besuchen ↗',globeFallback:'Der 3D-Globus konnte nicht geladen werden. Prüfe deine Verbindung.',deviceZone:'Gerätezeit',deviceTimeShort:'GERÄT',target:'1. Januar',selected:'Ausgewählter Ort',yourLocation:'Dein Standort',random:'Zufälliger Ort',placeFallback:'Ein Punkt auf der Erde',noPlace:'Ortsname nicht verfügbar',geoDenied:'Standort nicht verfügbar. Du kannst einen Punkt manuell wählen.',geoSuccess:'Dein Standort ist auf dem Globus markiert.',geoUnsupported:'Dieser Browser unterstützt keine Geolokalisierung.',timezoneError:'Zeitzone konnte nicht bestimmt werden.',lookupError:'Zeitzone erkannt, Ortsname derzeit nicht verfügbar.',musicOn:'Musik an',musicOff:'Musik aus',worldNewYear:'Frohes neues Jahr!',worldNewYearText:'Irgendwo auf der Erde ist bereits der 1. Januar.',selectedNewYear:'Hier hat das neue Jahr begonnen!',selectedNewYearText:'An diesem Ort ist bereits der 1. Januar.',randomChosen:'Zufälliger Punkt ausgewählt',soundLabel:'Musik ein- oder ausschalten',geoError:'Standort konnte nicht ermittelt werden.',coords:'Koordinaten'},
    pt:{loading:'Preparando o planeta e sincronizando o horário…',deviceCountdown:'SUA CONTAGEM REGRESSIVA',globeLoading:'CONECTANDO AO PLANETA',globeReady:'PLANETA CONECTADO',globeOffline:'GLOBO INDISPONÍVEL',findMe:'Encontrar-me',randomPlace:'Lugar aleatório',reset:'Redefinir ×',localTime:'HORA LOCAL',timeZone:'FUSO HORÁRIO',untilMidnight:'ATÉ 1º DE JANEIRO',lookup:'Procurando o nome do local…',infoBannerTitle:'Conheça o projeto',infoBannerSub:'Como o tempo funciona no nosso planeta',drawerKicker:'NEWYEAR GLOBE · EXPLORE O MUNDO',drawerTitle:'Ano Novo — cada lugar no seu tempo',yourLocalTime:'SEU HORÁRIO LOCAL',deviceTimeNote:'Esta contagem usa o relógio e o fuso horário do dispositivo.',waveTitle:'O Ano Novo chega em ondas',waveText:'Por causa dos fusos horários, a meia-noite chega em momentos diferentes. Selecione um ponto no globo para ver a hora local.',calendarTitle:'E quando o Ano Novo é em outra data?',calendarIntro:'O temporizador principal conta até 1º de janeiro do calendário gregoriano. Muitas culturas também celebram outras datas:',calendarChinese:'Ano Novo Lunar — China e partes do Leste Asiático; geralmente em janeiro ou fevereiro.',calendarNowruz:'Nowruz — Irã, Afeganistão e outros países; perto do equinócio de março, dias 20–21.',calendarHijri:'Ano Novo Islâmico — 1º de Muharram; a data gregoriana muda a cada ano.',calendarJewish:'Rosh Hashaná — Ano Novo judaico, no outono do calendário gregoriano.',calendarEthiopian:'Ano Novo Etíope — geralmente em 11 de setembro, às vezes dia 12.',calendarCaveat:'Essas celebrações não substituem a contagem civil até 1º de janeiro. As tradições variam por país e comunidade.',calendarYearNote:'A numeração dos anos também pode mudar: a Tailândia usa frequentemente a Era Budista (ano gregoriano +543); os calendários etíope, hebraico e islâmico têm sua própria contagem. Este projeto mostra datas gregorianas.',geoNudgeTitle:'Mostrar-me no globo?',geoNudgeText:'Permitir localização é opcional.',allow:'Permitir',aboutProject:'Sobre o projeto',secretFound:'SEGREDO ENCONTRADO',secretText:'Você encontrou um pequeno segredo. Toda viagem tem uma rota secreta.',visitShara:'Visitar marsenya.github.io ↗',globeFallback:'Não foi possível carregar o globo 3D. Verifique sua conexão.',deviceZone:'Hora do dispositivo',deviceTimeShort:'DISPOSITIVO',target:'1º de janeiro',selected:'Local selecionado',yourLocation:'Sua localização',random:'Local aleatório',placeFallback:'Um ponto na Terra',noPlace:'Nome indisponível',geoDenied:'Localização indisponível. Você pode escolher um ponto manualmente.',geoSuccess:'Sua localização está marcada no globo.',geoUnsupported:'Este navegador não oferece geolocalização.',timezoneError:'Não foi possível determinar o fuso horário.',lookupError:'Fuso horário identificado, mas o nome do local está indisponível.',musicOn:'Música ativada',musicOff:'Música desativada',worldNewYear:'Feliz Ano Novo!',worldNewYearText:'Já é 1º de janeiro em algum lugar da Terra.',selectedNewYear:'O Ano Novo chegou aqui!',selectedNewYearText:'Neste local já é 1º de janeiro.',randomChosen:'Ponto aleatório selecionado',soundLabel:'Ativar ou desativar música',geoError:'Não foi possível obter a localização.',coords:'Coordenadas'},
    zh:{loading:'正在准备地球并同步时间…',deviceCountdown:'你所在时区的新年倒计时',globeLoading:'正在连接地球',globeReady:'地球已连接',globeOffline:'地球加载失败',findMe:'定位我',randomPlace:'随机地点',reset:'重置 ×',localTime:'当地时间',timeZone:'时区',untilMidnight:'距离 1 月 1 日',lookup:'正在查找地点名称…',infoBannerTitle:'了解这个项目',infoBannerSub:'探索地球上的时间',drawerKicker:'NEWYEAR GLOBE · 探索世界',drawerTitle:'新年，在每个地方准时到来',yourLocalTime:'你的当地时间',deviceTimeNote:'此倒计时使用访问者设备的时钟和时区。',waveTitle:'新年以时间波的形式到来',waveText:'由于时区不同，地球各地进入午夜的时间也不同。点击地球上的位置，查看当地时间和倒计时。',calendarTitle:'如果当地新年不是这一天呢？',calendarIntro:'NewYearGlobe 的主要计时器按照公历计算至 1 月 1 日。许多文化也庆祝其他新年：',calendarChinese:'农历新年 — 中国及东亚部分地区，通常在 1 月或 2 月。',calendarNowruz:'诺鲁孜节 — 伊朗、阿富汗等地，约在 3 月 20–21 日春分前后。',calendarHijri:'伊斯兰新年 — 穆哈兰姆月 1 日；对应公历日期每年变化。',calendarJewish:'犹太新年（Rosh Hashanah）— 公历秋季。',calendarEthiopian:'埃塞俄比亚新年 — 通常为 9 月 11 日，有时为 12 日。',calendarCaveat:'这些节日不取代公历 1 月 1 日倒计时；各地传统和公共假期有所不同。',calendarYearNote:'年份编号也可能不同：泰国常用佛历（公历年份 +543）；埃塞俄比亚、希伯来和伊斯兰历法也有各自的纪年。本项目显示公历日期。',geoNudgeTitle:'在地球上显示我的位置？',geoNudgeText:'定位权限是可选的。',allow:'允许',aboutProject:'关于项目',secretFound:'发现隐藏彩蛋',secretText:'你发现了一个小彩蛋。每段旅程都有秘密路线。',visitShara:'访问 marsenya.github.io ↗',globeFallback:'无法加载 3D 地球，请检查网络连接。',deviceZone:'设备时间',deviceTimeShort:'设备',target:'1 月 1 日',selected:'已选地点',yourLocation:'你的位置',random:'随机地点',placeFallback:'地球上的一个位置',noPlace:'地点名称不可用',geoDenied:'无法获取位置。你也可以手动选择地点。',geoSuccess:'已在地球上标记你的位置。',geoUnsupported:'此浏览器不支持定位。',timezoneError:'无法确定该位置的时区。',lookupError:'已确定时区，但暂时无法获取地点名称。',musicOn:'音乐已开启',musicOff:'音乐已关闭',worldNewYear:'新年快乐！',worldNewYearText:'地球上某个地方已经进入 1 月 1 日。',selectedNewYear:'所选地点已进入新年！',selectedNewYearText:'此地点已经是 1 月 1 日。',randomChosen:'已选择随机地点',soundLabel:'切换音乐',geoError:'无法获取你的位置。',coords:'坐标'},
    ja:{loading:'地球を準備し、時刻を同期しています…',deviceCountdown:'あなたの新年まで',globeLoading:'地球に接続中',globeReady:'地球に接続しました',globeOffline:'地球を読み込めません',findMe:'現在地を表示',randomPlace:'ランダムな場所',reset:'リセット ×',localTime:'現地時刻',timeZone:'タイムゾーン',untilMidnight:'1月1日まで',lookup:'場所の名前を検索中…',infoBannerTitle:'プロジェクトについて',infoBannerSub:'地球上の時間を探検しよう',drawerKicker:'NEWYEAR GLOBE · 世界を探検',drawerTitle:'新年は、それぞれの場所の時間に',yourLocalTime:'あなたの現地時刻',deviceTimeNote:'このカウントダウンは訪問者の端末の時計とタイムゾーンを使用します。',waveTitle:'新年は波のように訪れる',waveText:'タイムゾーンによって、地球上の場所ごとに真夜中の時刻は異なります。地球上の地点を選んで現地時刻を確認しましょう。',calendarTitle:'新年の日付が異なる場合は？',calendarIntro:'メインタイマーはグレゴリオ暦の1月1日までを表示します。多くの文化には別の新年もあります：',calendarChinese:'旧正月 — 中国や東アジアの一部で、通常1月または2月。',calendarNowruz:'ノウルーズ — イラン、アフガニスタンなど。春分の頃、3月20〜21日。',calendarHijri:'イスラム暦の新年 — ムハッラム月1日。西暦の日付は毎年変わります。',calendarJewish:'ロシュ・ハシャナ — ユダヤ暦の新年。西暦では秋頃。',calendarEthiopian:'エチオピアの新年 — 通常9月11日、年によって12日。',calendarCaveat:'これらの祝祭は1月1日の市民暦カウントダウンとは別です。伝統や祝日は地域によって異なります。',calendarYearNote:'年の数え方も異なる場合があります。タイでは仏暦（西暦＋543）が広く使われ、エチオピア暦・ユダヤ暦・ヒジュラ暦にも独自の年数があります。このプロジェクトは西暦の日付を表示します。',geoNudgeTitle:'地球上に現在地を表示しますか？',geoNudgeText:'位置情報の許可は任意です。',allow:'許可',aboutProject:'プロジェクトについて',secretFound:'秘密を発見',secretText:'小さなイースターエッグを見つけました。旅には秘密のルートがあります。',visitShara:'marsenya.github.io へ ↗',globeFallback:'3D地球を読み込めません。接続を確認してください。',deviceZone:'端末の時刻',deviceTimeShort:'端末',target:'1月1日',selected:'選択した場所',yourLocation:'現在地',random:'ランダムな場所',placeFallback:'地球上の地点',noPlace:'地名を取得できません',geoDenied:'位置情報を取得できません。地球上から手動で選択できます。',geoSuccess:'現在地を地球上に表示しました。',geoUnsupported:'このブラウザーは位置情報に対応していません。',timezoneError:'この地点のタイムゾーンを判定できません。',lookupError:'タイムゾーンは判定できましたが、地名を取得できません。',musicOn:'音楽オン',musicOff:'音楽オフ',worldNewYear:'あけましておめでとう！',worldNewYearText:'地球上のどこかで1月1日になりました。',selectedNewYear:'選択した場所で新年です！',selectedNewYearText:'この場所はすでに1月1日です。',randomChosen:'ランダムな地点を選択',soundLabel:'音楽の切り替え',geoError:'位置情報を取得できません。',coords:'座標'},
    ar:{loading:'جارٍ تجهيز الكوكب ومزامنة الوقت…',deviceCountdown:'العد التنازلي لرأس السنة لديك',globeLoading:'جارٍ الاتصال بالكوكب',globeReady:'الكوكب متصل',globeOffline:'الكرة غير متاحة',findMe:'اعثر على موقعي',randomPlace:'مكان عشوائي',reset:'إعادة ضبط ×',localTime:'الوقت المحلي',timeZone:'المنطقة الزمنية',untilMidnight:'حتى 1 يناير',lookup:'جارٍ البحث عن اسم المكان…',infoBannerTitle:'اكتشف المشروع',infoBannerSub:'كيف يعمل الوقت على كوكبنا',drawerKicker:'NEWYEAR GLOBE · اكتشف العالم',drawerTitle:'رأس السنة — لكل مكان وقته',yourLocalTime:'وقتك المحلي',deviceTimeNote:'يستخدم هذا العد التنازلي ساعة الجهاز ومنطقته الزمنية.',waveTitle:'تتحرك السنة الجديدة كموجة',waveText:'بسبب المناطق الزمنية، يحل منتصف الليل في أماكن الأرض في أوقات مختلفة. اختر نقطة على الكرة الأرضية لمعرفة وقتها المحلي.',calendarTitle:'ماذا لو كان رأس السنة في تاريخ آخر؟',calendarIntro:'يحسب المؤقت الرئيسي حتى 1 يناير وفق التقويم الميلادي. وتحتفل ثقافات كثيرة بتواريخ أخرى:',calendarChinese:'رأس السنة القمرية — الصين وأجزاء من شرق آسيا؛ غالباً في يناير أو فبراير.',calendarNowruz:'نوروز — إيران وأفغانستان ودول أخرى؛ قرب الاعتدال الربيعي في 20–21 مارس.',calendarHijri:'رأس السنة الهجرية — 1 محرم؛ يتغير تاريخها الميلادي كل عام.',calendarJewish:'روش هشناه — رأس السنة اليهودية في الخريف وفق التقويم الميلادي.',calendarEthiopian:'رأس السنة الإثيوبية — عادةً 11 سبتمبر وأحياناً 12 سبتمبر.',calendarCaveat:'هذه الأعياد لا تستبدل العد المدني حتى 1 يناير؛ تختلف التقاليد والعطلات حسب البلد والمجتمع.',calendarYearNote:'قد يختلف ترقيم السنوات أيضاً: تستخدم تايلاند على نطاق واسع العصر البوذي (السنة الميلادية +543)، وللتقويمين الإثيوبي والعبري والهجري حساب سنوات خاص. يعرض هذا المشروع التواريخ الميلادية.',geoNudgeTitle:'أظهر موقعي على الكرة؟',geoNudgeText:'السماح بالموقع اختياري.',allow:'سماح',aboutProject:'حول المشروع',secretFound:'تم العثور على السر',secretText:'لقد وجدت مفاجأة صغيرة. لكل رحلة مسار سري.',visitShara:'زيارة marsenya.github.io ↗',globeFallback:'تعذر تحميل الكرة ثلاثية الأبعاد. تحقق من اتصالك.',deviceZone:'وقت الجهاز',deviceTimeShort:'الجهاز',target:'1 يناير',selected:'الموقع المحدد',yourLocation:'موقعك',random:'موقع عشوائي',placeFallback:'نقطة على الأرض',noPlace:'اسم المكان غير متاح',geoDenied:'الموقع غير متاح. يمكنك اختيار نقطة يدوياً.',geoSuccess:'تم تحديد موقعك على الكرة.',geoUnsupported:'هذا المتصفح لا يدعم تحديد الموقع.',timezoneError:'تعذر تحديد المنطقة الزمنية لهذه النقطة.',lookupError:'تم تحديد المنطقة الزمنية لكن اسم المكان غير متاح حالياً.',musicOn:'الموسيقى تعمل',musicOff:'الموسيقى متوقفة',worldNewYear:'عام جديد سعيد!',worldNewYearText:'حل الأول من يناير بالفعل في مكان ما على الأرض.',selectedNewYear:'حل العام الجديد هنا!',selectedNewYearText:'أصبح التاريخ 1 يناير في هذا الموقع.',randomChosen:'تم اختيار نقطة عشوائية',soundLabel:'تشغيل أو إيقاف الموسيقى',geoError:'تعذر الحصول على موقعك.',coords:'الإحداثيات'},
    hi:{loading:'ग्रह तैयार हो रहा है और समय सिंक हो रहा है…',deviceCountdown:'आपके यहाँ नए साल तक',globeLoading:'पृथ्वी से जुड़ रहे हैं',globeReady:'पृथ्वी ऑनलाइन है',globeOffline:'ग्लोब उपलब्ध नहीं है',findMe:'मेरा स्थान खोजें',randomPlace:'कोई भी स्थान',reset:'रीसेट ×',localTime:'स्थानीय समय',timeZone:'समय क्षेत्र',untilMidnight:'1 जनवरी तक',lookup:'स्थान का नाम खोज रहे हैं…',infoBannerTitle:'प्रोजेक्ट के बारे में जानें',infoBannerSub:'हमारी पृथ्वी पर समय कैसे चलता है',drawerKicker:'NEWYEAR GLOBE · दुनिया देखें',drawerTitle:'नया साल — हर जगह अपने समय पर',yourLocalTime:'आपका स्थानीय समय',deviceTimeNote:'यह उलटी गिनती आपके डिवाइस की घड़ी और समय क्षेत्र का उपयोग करती है।',waveTitle:'नया साल लहरों में आगे बढ़ता है',waveText:'समय क्षेत्रों के कारण पृथ्वी पर आधी रात अलग-अलग समय पर आती है। स्थानीय समय और उलटी गिनती देखने के लिए ग्लोब पर स्थान चुनें।',calendarTitle:'अगर नए साल की तारीख अलग हो तो?',calendarIntro:'मुख्य टाइमर ग्रेगोरियन कैलेंडर के 1 जनवरी तक गिनता है। कई संस्कृतियाँ अन्य तारीखों पर भी नया साल मनाती हैं:',calendarChinese:'चंद्र नववर्ष — चीन और पूर्वी एशिया के कुछ हिस्सों में; आमतौर पर जनवरी या फरवरी।',calendarNowruz:'नवरोज़ — ईरान, अफ़ग़ानिस्तान और अन्य देशों में; लगभग 20–21 मार्च।',calendarHijri:'इस्लामी नववर्ष — 1 मुहर्रम; ग्रेगोरियन तारीख हर साल बदलती है।',calendarJewish:'रोश हशाना — यहूदी नववर्ष, ग्रेगोरियन कैलेंडर के अनुसार शरद ऋतु में।',calendarEthiopian:'इथियोपियाई नववर्ष — आमतौर पर 11 सितंबर, कभी-कभी 12 सितंबर।',calendarCaveat:'ये उत्सव 1 जनवरी की नागरिक उलटी गिनती से अलग हैं। परंपराएँ और छुट्टियाँ देश व समुदाय के अनुसार बदलती हैं।',calendarYearNote:'वर्षों की गिनती भी अलग हो सकती है: थाईलैंड में बौद्ध संवत (ग्रेगोरियन वर्ष +543) आम है; इथियोपियाई, हिब्रू और हिजरी कैलेंडर की अपनी वर्ष-गणना है। यह प्रोजेक्ट ग्रेगोरियन तारीखें दिखाता है।',geoNudgeTitle:'मुझे ग्लोब पर दिखाएँ?',geoNudgeText:'स्थान की अनुमति देना वैकल्पिक है।',allow:'अनुमति दें',aboutProject:'प्रोजेक्ट के बारे में',secretFound:'रहस्य मिल गया',secretText:'आपको एक छोटा ईस्टर एग मिला है। हर यात्रा का एक गुप्त रास्ता होता है।',visitShara:'marsenya.github.io पर जाएँ ↗',globeFallback:'3D ग्लोब लोड नहीं हो सका। इंटरनेट कनेक्शन जाँचें।',deviceZone:'डिवाइस का समय',deviceTimeShort:'डिवाइस',target:'1 जनवरी',selected:'चुना गया स्थान',yourLocation:'आपका स्थान',random:'यादृच्छिक स्थान',placeFallback:'पृथ्वी पर एक बिंदु',noPlace:'स्थान का नाम उपलब्ध नहीं',geoDenied:'स्थान उपलब्ध नहीं। आप ग्लोब पर स्वयं स्थान चुन सकते हैं।',geoSuccess:'आपका स्थान ग्लोब पर दिखाया गया है।',geoUnsupported:'यह ब्राउज़र स्थान सुविधा का समर्थन नहीं करता।',timezoneError:'इस बिंदु का समय क्षेत्र निर्धारित नहीं किया जा सका।',lookupError:'समय क्षेत्र मिल गया, लेकिन स्थान का नाम उपलब्ध नहीं है।',musicOn:'संगीत चालू',musicOff:'संगीत बंद',worldNewYear:'नववर्ष की शुभकामनाएँ!',worldNewYearText:'पृथ्वी पर कहीं 1 जनवरी हो चुकी है।',selectedNewYear:'यहाँ नया साल आ गया!',selectedNewYearText:'इस स्थान पर 1 जनवरी हो चुकी है।',randomChosen:'यादृच्छिक बिंदु चुना गया',soundLabel:'संगीत चालू या बंद करें',geoError:'स्थान प्राप्त नहीं हो सका।',coords:'निर्देशांक'}
  };

  const supportedLanguageCodes = Object.keys(i18n);
  function detectInitialLanguage(){
    try {
      const saved = localStorage.getItem('nyg-language');
      if (saved && supportedLanguageCodes.includes(saved)) return saved;
    } catch (_) {}
    const telegramCode = window.Telegram?.WebApp?.initDataUnsafe?.user?.language_code || '';
    const browserCode = navigator.language || 'en';
    const candidate = (telegramCode || browserCode).toLowerCase().split('-')[0];
    return supportedLanguageCodes.includes(candidate) ? candidate : 'en';
  }
  let lang = detectInitialLanguage();
  let globe = null;
  let selectedPlace = null;
  let userMarker = null;
  let selectedMarker = null;
  let toastTimer = null;
  let notificationTimer = null;
  let worldEventTimer = null;
  let lastReverseLookup = 0;
  let lastWorldEvent = 0;
  const reverseCache = new Map();
  const locale = () => locales[lang] || 'en-US';
  const t = (key) => (i18n[lang] && i18n[lang][key]) || i18n.en[key] || key;
  const telegram = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;

  function pad(value, size=2){return String(value).padStart(size,'0')}
  function haptic(type='selection'){try{if(telegram&&telegram.HapticFeedback){if(type==='success')telegram.HapticFeedback.notificationOccurred('success');else telegram.HapticFeedback.selectionChanged()}}catch(_){}}
  function applyLanguage(next){
    lang = i18n[next] ? next : 'en';
    try { localStorage.setItem('nyg-language', lang); } catch (_) {}
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $('#languageSelect').value = lang;
    $$('[data-i18n]').forEach(node => { const key=node.dataset.i18n; if(i18n[lang][key]) node.textContent=i18n[lang][key]; });
    $('#deviceZone').textContent = t('deviceTimeShort') + ' · ' + deviceZoneLabel();
    $('#drawerDeviceZone').textContent = deviceZoneLabel();
    if(selectedPlace){
      $('#placeCountry').textContent = selectedPlace.country || sourceLabel(selectedPlace.source);
      $('#placeTarget').textContent = `${t('target')} ${selectedPlace.targetYear || ''} · ${selectedPlace.timeZone}`;
      updateSelectedClock();
    }
  }
  function deviceZoneLabel(){const parts=new Intl.DateTimeFormat(locale(),{timeZone:Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC',timeZoneName:'short'}).formatToParts(new Date());return parts.find(p=>p.type==='timeZoneName')?.value||'UTC'}
  function getZonedParts(date,timeZone){
    const parts=new Intl.DateTimeFormat('en-GB',{timeZone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(date);const out={};for(const p of parts)if(p.type!=='literal')out[p.type]=Number(p.value);return out;
  }
  function zonedWallTimeToUtc(parts,timeZone){
    const wanted=Date.UTC(parts.year,parts.month-1,parts.day,parts.hour||0,parts.minute||0,parts.second||0);let guess=wanted;
    for(let i=0;i<5;i++){const got=getZonedParts(new Date(guess),timeZone);const represented=Date.UTC(got.year,got.month-1,got.day,got.hour,got.minute,got.second);const delta=wanted-represented;if(!delta)break;guess+=delta;}
    return new Date(guess);
  }
  function nextNewYear(timeZone,now=new Date()){const local=getZonedParts(now,timeZone);return zonedWallTimeToUtc({year:local.year+1,month:1,day:1,hour:0,minute:0,second:0},timeZone)}
  function formatDuration(ms){const s=Math.max(0,Math.floor(ms/1000));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),sec=s%60;return `${new Intl.NumberFormat(locale()).format(h)}:${pad(m)}:${pad(sec)}`}[lang]||'d';return `${new Intl.NumberFormat(locale()).format(d)}${unit} ${pad(h)}:${pad(m)}:${pad(sec)}`}
  function updateDeviceCountdown(){
    const now=new Date();const target=new Date(now.getFullYear()+1,0,1,0,0,0,0);$('#deviceTimer').textContent=formatDuration(target-now);$('#deviceZone').textContent=t('deviceTimeShort')+' · '+deviceZoneLabel();$('#drawerDeviceZone').textContent=deviceZoneLabel();$('#drawerDeviceYear').textContent=target.getFullYear();
  }
  function updateSelectedClock(){
    if(!selectedPlace)return;const now=new Date();const local=getZonedParts(now,selectedPlace.timeZone);if(!selectedPlace.target){selectedPlace.target=nextNewYear(selectedPlace.timeZone,now);selectedPlace.targetYear=getZonedParts(selectedPlace.target,selectedPlace.timeZone).year;}const target=selectedPlace.target;
    $('#placeLocalTime').textContent=new Intl.DateTimeFormat(locale(),{timeZone:selectedPlace.timeZone,hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).format(now);
    $('#placeTimer').textContent=formatDuration(target-now);
    $('#placeTarget').textContent=`${t('target')} ${selectedPlace.targetYear} · ${selectedPlace.timeZone}`;
    if(target.getTime()<=now.getTime() && !selectedPlace.notified){selectedPlace.notified=true;notify(t('selectedNewYear'),`${selectedPlace.name}. ${t('selectedNewYearText')}`)}
  }
  function showToast(message){const node=$('#toast');node.textContent=message;node.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>node.classList.remove('show'),3200)}
  function notify(title,message){$('#notificationTitle').textContent=title;$('#notificationText').textContent=message;$('#worldNotification').classList.add('show');clearTimeout(notificationTimer);notificationTimer=setTimeout(()=>$('#worldNotification').classList.remove('show'),6500);haptic('success')}
  function normalizeLng(lng){return ((lng+180)%360+360)%360-180}
  function coords(lat,lng){return `${Math.abs(lat).toFixed(3)}° ${lat>=0?'N':'S'} · ${Math.abs(lng).toFixed(3)}° ${lng>=0?'E':'W'}`}
  function sourceLabel(source){return source==='geo'?t('yourLocation'):source==='random'?t('random'):t('selected')}
  function zoneAt(lat,lng){if(typeof window.tzlookup!=='function')throw new Error(t('timezoneError'));return window.tzlookup(lat,lng)}
  async function reverseGeocode(lat,lng){
    const key=`${lat.toFixed(3)},${lng.toFixed(3)},${lang}`;if(reverseCache.has(key))return reverseCache.get(key);
    const delay=Math.max(0,1100-(Date.now()-lastReverseLookup));if(delay)await new Promise(r=>setTimeout(r,delay));lastReverseLookup=Date.now();
    const url=new URL('https://nominatim.openstreetmap.org/reverse');url.search=new URLSearchParams({lat:String(lat),lon:String(lng),format:'jsonv2',zoom:'10','accept-language':locale()}).toString();
    const response=await fetch(url,{headers:{Accept:'application/json'}});if(!response.ok)throw new Error('Reverse geocoder unavailable');const data=await response.json();const a=data.address||{};const name=a.city||a.town||a.village||a.municipality||a.hamlet||a.suburb||a.county||a.state||data.name||t('placeFallback');const country=a.country||'';const result={name,country};reverseCache.set(key,result);if(reverseCache.size>100)reverseCache.delete(reverseCache.keys().next().value);return result;
  }

  // Major-city New Year wave. The selected map point determines which city time zones are highlighted first.
  const newYearCities = [
    {name:'Окленд',en:'Auckland',zone:'Pacific/Auckland'},
    {name:'Сидней',en:'Sydney',zone:'Australia/Sydney'},
    {name:'Токио',en:'Tokyo',zone:'Asia/Tokyo'},
    {name:'Сеул',en:'Seoul',zone:'Asia/Seoul'},
    {name:'Пекин',en:'Beijing',zone:'Asia/Shanghai'},
    {name:'Сингапур',en:'Singapore',zone:'Asia/Singapore'},
    {name:'Бангкок',en:'Bangkok',zone:'Asia/Bangkok'},
    {name:'Дубай',en:'Dubai',zone:'Asia/Dubai'},
    {name:'Москва',en:'Moscow',zone:'Europe/Moscow'},
    {name:'Стамбул',en:'Istanbul',zone:'Europe/Istanbul'},
    {name:'Париж',en:'Paris',zone:'Europe/Paris'},
    {name:'Лондон',en:'London',zone:'Europe/London'},
    {name:'Рио-де-Жанейро',en:'Rio de Janeiro',zone:'America/Sao_Paulo'},
    {name:'Нью-Йорк',en:'New York',zone:'America/New_York'},
    {name:'Лос-Анджелес',en:'Los Angeles',zone:'America/Los_Angeles'},
    {name:'Гонолулу',en:'Honolulu',zone:'Pacific/Honolulu'}
  ];
  let cityTickerIndex = 0;
  let cityTickerLastAdvance = 0;
  function utcOffsetMinutes(zone, date=new Date()){
    const parts=new Intl.DateTimeFormat('en-US',{timeZone:zone,timeZoneName:'longOffset'}).formatToParts(date);
    const raw=(parts.find(p=>p.type==='timeZoneName')||{}).value||'GMT';
    const match=raw.match(/GMT([+-])(\d{2}):?(\d{2})?/);
    if(!match)return 0;
    return (match[1]==='-'?-1:1)*(Number(match[2])*60+Number(match[3]||0));
  }
  function updateCityTicker(){
    const now=new Date();
    const referenceZone=selectedPlace?.timeZone||Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC';
    let referenceOffset=0;try{referenceOffset=utcOffsetMinutes(referenceZone,now)}catch(_){}
    const cities=newYearCities.map(city=>{
      let offset=0,target=now;try{offset=utcOffsetMinutes(city.zone,now);target=nextNewYear(city.zone,now)}catch(_){}
      return {...city,offset,target,delta:Math.abs(offset-referenceOffset)};
    }).sort((a,b)=>a.delta-b.delta||a.target-b.target);
    if(!selectedPlace)cities.sort((a,b)=>a.target-b.target);
    if(Date.now()-cityTickerLastAdvance>5200){cityTickerIndex=(cityTickerIndex+1)%cities.length;cityTickerLastAdvance=Date.now()}
    const city=cities[cityTickerIndex%cities.length];
    const cityName=lang==='ru'?city.name:city.en;
    const label=lang==='ru'?'Новый год через':lang==='de'?'Neujahr in':lang==='fr'?'Nouvel An dans':lang==='es'?'Año Nuevo en':'New Year in';
    const meta=$('#cityTickerMeta');
    $('#cityTickerName').textContent=cityName;
    meta.textContent=`${label} ${formatDuration(city.target-now)}`;
    const ticker=$('.city-ticker');
    if(ticker){
      ticker.classList.toggle('is-same-zone',city.delta===0);
      ticker.title=`${city.zone} · ${referenceZone}`;
      const cityKey=`${city.zone}:${cityName}`;
      if(ticker.dataset.cityKey!==cityKey){
        ticker.dataset.cityKey=cityKey;
        ticker.classList.remove('city-swap');
        void ticker.offsetWidth;
        ticker.classList.add('city-swap');
      }
    }
  }

  function markerUpdate(){if(!globe)return;const points=[];if(userMarker)points.push({...userMarker,kind:'user'});if(selectedMarker)points.push({...selectedMarker,kind:'selected'});globe.pointsData(points).pointLat('lat').pointLng('lng').pointColor(p=>p.kind==='user'?'#68e4ed':'#d2aaff').pointRadius(p=>p.kind==='user'?.48:.62).pointAltitude(p=>p.kind==='user'?.045:.06).pointResolution(20)}
  async function selectLocation(lat,lng,source='globe'){
    lat=Math.max(-90,Math.min(90,Number(lat)));lng=normalizeLng(Number(lng));if(!Number.isFinite(lat)||!Number.isFinite(lng)){showToast(t('timezoneError'));return}
    let timeZone;try{timeZone=zoneAt(lat,lng)}catch(e){showToast(e.message||t('timezoneError'));return}
    selectedPlace={lat,lng,source,timeZone,name:sourceLabel(source),country:'',notified:false};cityTickerIndex=0;cityTickerLastAdvance=Date.now();updateCityTicker();selectedMarker={lat,lng};markerUpdate();
    $('#selectedBanner').hidden=false;$('#placeName').textContent=selectedPlace.name;$('#placeCountry').textContent=sourceLabel(source);$('#placeCoords').textContent=coords(lat,lng);$('#placeTimezone').textContent=timeZone;$('#placeLoading').hidden=false;updateSelectedClock();
    if(globe){globe.pointOfView({lat,lng,altitude:1.65},reduceMotion?0:850)}
    haptic();
    const current=selectedPlace;
    try{const place=await reverseGeocode(lat,lng);if(selectedPlace!==current)return;selectedPlace.name=place.name;selectedPlace.country=place.country;$('#placeName').textContent=place.name;$('#placeCountry').textContent=place.country||sourceLabel(source)}
    catch(_){if(selectedPlace===current){$('#placeName').textContent=source==='geo'?t('yourLocation'):t('placeFallback');$('#placeCountry').textContent=t('noPlace');showToast(t('lookupError'))}}
    finally{if(selectedPlace===current)$('#placeLoading').hidden=true}
  }
  function randomPoint(){const lng=Math.random()*360-180;const lat=Math.asin(Math.random()*2-1)*180/Math.PI;selectLocation(lat,lng,'random');showToast(t('randomChosen'))}
  function locateMe(){if(!navigator.geolocation){showToast(t('geoUnsupported'));return}$('#geoNudge').hidden=true;navigator.geolocation.getCurrentPosition(pos=>{userMarker={lat:pos.coords.latitude,lng:pos.coords.longitude};markerUpdate();selectLocation(userMarker.lat,userMarker.lng,'geo');showToast(t('geoSuccess'))},()=>showToast(t('geoDenied')),{enableHighAccuracy:false,timeout:12000,maximumAge:60000})}
  function clearSelection(){selectedPlace=null;cityTickerIndex=0;cityTickerLastAdvance=Date.now();updateCityTicker();selectedMarker=null;markerUpdate();$('#selectedBanner').hidden=true}

  // Crisp, high-resolution dark Earth texture. No glow filters over the map.
  function globeTexture(){
    return 'https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg';
  }
  function initializeGlobe(){
    const host=$('#globeViz');if(typeof window.Globe!=='function'){globeFailed();return}
    try{
      globe=new window.Globe(host,{animateIn:!reduceMotion,waitForGlobeReady:true,rendererConfig:{antialias:true,alpha:true,powerPreference:'high-performance'}})
        .globeImageUrl(globeTexture()).bumpImageUrl('https://unpkg.com/three-globe/example/img/earth-topology.png').backgroundColor('rgba(0,0,0,0)').showAtmosphere(true).atmosphereColor('#75c9ff').atmosphereAltitude(0.19).showGraticules(false).globeCurvatureResolution(2)
        .onGlobeClick(({lat,lng})=>selectLocation(lat,lng,'globe'))
        .onGlobeReady(()=>{globe.pointOfView({lat:18,lng:12,altitude:2.05},0);const c=globe.controls();if(c){c.autoRotate=true;c.autoRotateSpeed=.22;c.enableDamping=true;c.dampingFactor=.075;c.minDistance=145;c.maxDistance=440;c.rotateSpeed=.62}$('#globeStatus').textContent='✦  '+t('globeReady');finishLoading()});
      const c=globe.controls();if(c){c.autoRotate=true;c.autoRotateSpeed=.22;c.enableDamping=true;c.dampingFactor=.075;c.minDistance=145;c.maxDistance=440;c.rotateSpeed=.62}
      const resize=()=>{const r=host.getBoundingClientRect();if(globe&&r.width&&r.height)globe.width(r.width).height(r.height)};if('ResizeObserver' in window)new ResizeObserver(resize).observe(host);else window.addEventListener('resize',resize);resize();
    }catch(e){console.error(e);globeFailed()}
  }
  function globeFailed(){$('#globeFallback').hidden=false;$('#globeStatus').textContent=t('globeOffline');finishLoading()}
  async function finishLoading(){const loader=$('#loader');if(loader.dataset.finished)return;loader.dataset.finished='1';try{if(document.fonts&&document.fonts.ready)await Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,1400))])}catch(_){}loader.classList.add('done');setTimeout(()=>loader.remove(),650)}

  // Fireworks appear while at least one tracked world time zone is already on January 1.
  function setupFireworks(){
    const canvas=$('#fireworksCanvas');if(!canvas)return;
    const ctx=canvas.getContext('2d');if(!ctx)return;
    if(reduceMotion)return;
    let w=0,h=0,particles=[],lastBurst=0,raf=0;
    const palette=['#ffe7a3','#ff7b9c','#9eeaff','#c8a7ff','#ffffff','#7cf2c5'];
    function resize(){const dpr=Math.min(devicePixelRatio||1,2);w=canvas.clientWidth;h=canvas.clientHeight;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)}
    function anyZoneCelebrating(){
      const now=new Date();
      return newYearCities.some(city=>{try{const p=getZonedParts(now,city.zone);return p.month===1&&p.day===1}catch(_){return false}});
    }
    function burst(){
      // Keep bursts over the globe area, not over the fixed controls.
      const cx=w*(.24+Math.random()*.52),cy=h*(.22+Math.random()*.48);
      const color=palette[Math.floor(Math.random()*palette.length)];
      const count=48+Math.floor(Math.random()*22);
      for(let i=0;i<count;i++){const angle=Math.PI*2*i/count+(Math.random()-.5)*.12,speed=1.2+Math.random()*3.2;particles.push({x:cx,y:cy,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,life:55+Math.random()*28,max:80,size:1+Math.random()*1.8,color})}
    }
    function frame(time){
      ctx.clearRect(0,0,w,h);
      if(anyZoneCelebrating()){
        if(time-lastBurst>1050){burst();if(Math.random()>.45)burst();lastBurst=time}
      }else{particles=[]}
      particles=particles.filter(p=>p.life>0);
      for(const p of particles){p.x+=p.vx;p.y+=p.vy;p.vy+=.018;p.vx*=.985;p.vy*=.985;p.life--;ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle=p.color;ctx.shadowBlur=12;ctx.shadowColor=p.color;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill()}
      ctx.globalAlpha=1;ctx.shadowBlur=0;raf=requestAnimationFrame(frame);
    }
    resize();window.addEventListener('resize',resize,{passive:true});raf=requestAnimationFrame(frame);
  }
  function makeSnow(){if(reduceMotion)return;const layer=$('#snowLayer');const count=innerWidth<700?28:48;for(let i=0;i<count;i++){const f=document.createElement('span');f.className='snowflake';f.textContent=['·','✧','❄'][Math.floor(Math.random()*3)];f.style.left=Math.random()*100+'%';f.style.fontSize=(7+Math.random()*8)+'px';f.style.animationDuration=(13+Math.random()*18)+'s';f.style.animationDelay=(-Math.random()*25)+'s';f.style.setProperty('--drift',(Math.random()*100-50)+'px');layer.appendChild(f)}}

  function openDrawer(){showDrawerTab('about');const d=$('#infoDrawer');d.classList.add('open');d.setAttribute('aria-hidden','false');$('#drawerBackdrop').hidden=false;haptic()}
  function closeDrawer(){const d=$('#infoDrawer');d.classList.remove('open');d.setAttribute('aria-hidden','true');setTimeout(()=>$('#drawerBackdrop').hidden=true,380)}
  function setupTelegram(){if(!telegram)return;try{telegram.ready();telegram.expand();telegram.setHeaderColor('#090b18');telegram.setBackgroundColor('#090b18');if(telegram.disableVerticalSwipes)telegram.disableVerticalSwipes()}catch(e){console.info('Telegram WebApp bridge unavailable',e)}}

  function nextWorldMidnight(now=new Date()){
    let zones=[];try{zones=Intl.supportedValuesOf('timeZone')}catch(_){zones=['Pacific/Kiritimati','Pacific/Apia','Pacific/Auckland','Australia/Sydney','Asia/Tokyo','Asia/Kolkata','Asia/Dubai','Europe/Moscow','Europe/Paris','Europe/London','Atlantic/Azores','America/Sao_Paulo','America/New_York','America/Los_Angeles','Pacific/Honolulu','Etc/GMT+12']}
    zones=Array.from(new Set([...zones,'Etc/GMT+12','Pacific/Kiritimati','Pacific/Chatham','Asia/Kathmandu','Australia/Eucla','Pacific/Marquesas','Pacific/Norfolk','Pacific/Apia']));
    let min=Infinity,zoneAtMin='';for(const z of zones){try{const target=nextNewYear(z,now).getTime();if(target<min){min=target;zoneAtMin=z}}catch(_){}}
    return {time:min,zone:zoneAtMin};
  }
  let nextWorldEvent=nextWorldMidnight();
  function scheduleWorldNotification(){clearTimeout(worldEventTimer);const target=nextWorldEvent.time;const delay=Math.max(0,target-Date.now());if(!Number.isFinite(target))return;worldEventTimer=setTimeout(()=>{if(Date.now()<target-500){scheduleWorldNotification();return}const zone=nextWorldEvent.zone;notify(t('worldNewYear'),`${t('worldNewYearText')} · ${zone}`);lastWorldEvent=target;nextWorldEvent=nextWorldMidnight(new Date(Date.now()+1200));scheduleWorldNotification()},Math.min(delay,2147483000))}


  const newsFeeds=[
    {name:'Google News · Новый год',url:'https://news.google.com/rss/search?q=New+Year+celebrations+OR+New+Year+traditions+OR+holiday+season&hl=en-US&gl=US&ceid=US:en'},
    {name:'Google News · Новый год (RU)',url:'https://news.google.com/rss/search?q=%D0%9D%D0%BE%D0%B2%D1%8B%D0%B9+%D0%B3%D0%BE%D0%B4+OR+%D0%BD%D0%BE%D0%B2%D0%BE%D0%B3%D0%BE%D0%B4%D0%BD%D0%B5%D0%B5+%D0%BD%D0%B0%D1%81%D1%82%D1%80%D0%BE%D0%B5%D0%BD%D0%B8%D0%B5&hl=ru&gl=RU&ceid=RU:ru'},
    {name:'BBC · Culture',url:'https://feeds.bbci.co.uk/news/entertainment_and_arts/rss.xml'}
  ];
  let newsLoaded=false,newsBusy=false;
  function cleanNewsText(value){const d=document.createElement('div');d.innerHTML=value||'';return(d.textContent||'').replace(/\s+/g,' ').trim()}
  function newsDate(value){const d=new Date(value);return Number.isNaN(d.getTime())?'':new Intl.DateTimeFormat(locales[lang]||'en-US',{dateStyle:'medium',timeStyle:'short'}).format(d)}
  async function loadNews(force=false){
    if(newsBusy)return;newsBusy=true;const list=$('#newsList');if(!newsLoaded||force)list.innerHTML='<div class="news-loading">Ищем свежие публикации…</div>';
    const all=[];
    for(const feed of newsFeeds){
      try{
        const endpoint='https://api.rss2json.com/v1/api.json?rss_url='+encodeURIComponent(feed.url);
        const response=await fetch(endpoint,{cache:force?'no-store':'default',signal:AbortSignal.timeout(12000)});
        if(!response.ok)throw new Error('RSS proxy '+response.status);
        const payload=await response.json();if(payload.status!=='ok')throw new Error(payload.message||'RSS error');
        for(const item of (payload.items||[]).slice(0,12)){
          const title=cleanNewsText(item.title),description=cleanNewsText(item.description).slice(0,230);
          if(!title||!item.link)continue;
          all.push({title,description,url:item.link,source:feed.name,date:item.pubDate||''});
        }
      }catch(error){console.warn('News feed unavailable:',feed.name,error)}
    }
    const unique=Array.from(new Map(all.map(item=>[item.url,item])).values()).sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,18);
    if(unique.length){
      list.innerHTML=unique.map(item=>`<article class="news-item"><div class="news-meta"><span>${escapeHtml(item.source)}</span><time>${escapeHtml(newsDate(item.date))}</time></div><h4>${escapeHtml(item.title)}</h4>${item.description?`<p>${escapeHtml(item.description)}</p>`:''}<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">Читать у источника ↗</a></article>`).join('');
      newsLoaded=true;
    }else{
      list.innerHTML='<div class="news-empty">Сейчас не удалось получить RSS-ленты. Попробуйте обновить позже — сайт продолжит работать.</div>';
    }
    newsBusy=false;
  }
  function escapeHtml(value){return String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]))}
  function showDrawerTab(tab){
    const news=tab==='news';
    $('#aboutTab').classList.toggle('active',!news);$('#newsTab').classList.toggle('active',news);
    $('#aboutTab').setAttribute('aria-selected',String(!news));$('#newsTab').setAttribute('aria-selected',String(news));
    ['.device-card','.explainer-card','.calendar-note','.drawer-footer'].forEach(sel=>$(sel).hidden=news);
    $('#newsPanel').hidden=!news;if(news&&!newsLoaded)loadNews();
  }
  function setupEvents(){
    $('#languageSelect').addEventListener('change',e=>{applyLanguage(e.target.value);if(selectedPlace)selectLocation(selectedPlace.lat,selectedPlace.lng,selectedPlace.source)});
    $('#locateButton').addEventListener('click',locateMe);$('#geoNudgeAllow').addEventListener('click',locateMe);$('#geoNudgeClose').addEventListener('click',()=>$('#geoNudge').hidden=true);$('#randomButton').addEventListener('click',randomPoint);$('#clearPlace').addEventListener('click',clearSelection);
    $('#zoomIn').addEventListener('click',()=>{if(globe){const p=globe.pointOfView();globe.pointOfView({...p,altitude:Math.max(.7,p.altitude*.76)},350)}});
    $('#zoomOut').addEventListener('click',()=>{if(globe){const p=globe.pointOfView();globe.pointOfView({...p,altitude:Math.min(4.8,p.altitude*1.3)},350)}});
    $('#resetGlobe').addEventListener('click',()=>{if(globe)globe.pointOfView({lat:18,lng:12,altitude:2.05},550)});
    $('#openInfo').addEventListener('click',openDrawer);$('#aboutTab').addEventListener('click',()=>showDrawerTab('about'));$('#newsTab').addEventListener('click',()=>showDrawerTab('news'));$('#refreshNews').addEventListener('click',()=>loadNews(true));$('#closeInfo').addEventListener('click',closeDrawer);$('#drawerBackdrop').addEventListener('click',closeDrawer);
    $('#notificationClose').addEventListener('click',()=>$('#worldNotification').classList.remove('show'));
    $('#creatorLink').addEventListener('click',()=>{$('#secretOverlay').hidden=false;haptic()});$('#creatorLogo').addEventListener('error',()=>$('#creatorLogo').style.display='none');$('#closeSecret').addEventListener('click',()=>$('#secretOverlay').hidden=true);$('#secretOverlay').addEventListener('click',e=>{if(e.target===$('#secretOverlay'))$('#secretOverlay').hidden=true});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeDrawer();$('#secretOverlay').hidden=true;$('#geoNudge').hidden=true}});
  }
  function boot(){
    setupTelegram();makeSnow();setupFireworks();setupEvents();applyLanguage(lang);updateDeviceCountdown();updateCityTicker();initializeGlobe();
    setInterval(()=>{updateDeviceCountdown();updateSelectedClock();updateCityTicker()},1000);setInterval(()=>{if(newsLoaded&&!$('#newsPanel').hidden)loadNews(true)},300000);
    scheduleWorldNotification();
    setTimeout(()=>{let dismissed=false;try{dismissed=sessionStorage.getItem('nyg-geo-dismissed')==='1'}catch(_){}if(!dismissed)$('#geoNudge').hidden=false},2400);
    $('#geoNudgeClose').addEventListener('click',()=>{try{sessionStorage.setItem('nyg-geo-dismissed','1')}catch(_){}});
    setTimeout(()=>{if(!$('#loader').classList.contains('done')){globeFailed()}},11000);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
