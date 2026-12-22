(() => {
  "use strict";

  const skills = {
    etl: [
      "#ffa45c",
      "I move raw data from its source to the destination and transform it where it makes sense.",
      "Ich übertrage Rohdaten von der Quelle zum Ziel und transformiere sie dort, wo es sinnvoll ist.",
      "بنقل البيانات الخام من المصدر للوجهة، وبحوّلها بالمكان الأنسب.",
      "Przenoszę surowe dane do miejsca docelowego i przekształcam je na odpowiednim etapie.",
      "Je transfère les données brutes vers leur destination et je les transforme au moment opportun.",
      "Ham verileri kaynaktan hedefe taşır, uygun aşamada dönüştürürüm.",
      "Переношу сырые данные из источника в целевую систему и преобразую их на подходящем этапе."
    ],
    "batch-streaming": [
      "#f9a86c",
      "I process scheduled batches and handle live events as they arrive.",
      "Ich verarbeite geplante Datenpakete und Live-Ereignisse, sobald sie eintreffen.",
      "بعالج دفعات البيانات حسب جدول، وبعالج الأحداث المباشرة أول ما توصل.",
      "Przetwarzam zaplanowane partie danych oraz zdarzenia w miarę ich napływu.",
      "Je traite les lots planifiés et les événements au fil de leur arrivée.",
      "Planlı veri gruplarını ve anlık olayları geldikçe işlerim.",
      "Обрабатываю запланированные пакеты данных и события по мере их поступления."
    ],
    "data-modelling": [
      "#c4a4ff",
      "I design tables and relationships that make data easy to query and reuse.",
      "Ich entwerfe Tabellen und Beziehungen, damit Daten leicht abfragbar und wiederverwendbar sind.",
      "بصمّم الجداول والعلاقات حتى يسهل الاستعلام عن البيانات وإعادة استخدامها.",
      "Projektuję tabele i relacje, które ułatwiają zapytania i ponowne wykorzystanie danych.",
      "Je conçois des tables et des relations qui simplifient les requêtes et la réutilisation des données.",
      "Sorgulamayı ve verilerin yeniden kullanımını kolaylaştıran tablolar ve ilişkiler tasarlarım.",
      "Проектирую таблицы и связи, упрощающие запросы и повторное использование данных."
    ],
    "data-lakes": [
      "#59caff",
      "I organize raw data in a lake so multiple pipelines can work from the same source.",
      "Ich organisiere Rohdaten in einem Data Lake als gemeinsame Quelle für mehrere Pipelines.",
      "بنظّم البيانات الخام ببحيرة بيانات لتشتغل أكتر من بايبلاين من نفس المصدر.",
      "Porządkuję surowe dane w jeziorze danych, żeby kilka potoków mogło korzystać z jednego źródła.",
      "J’organise les données brutes dans un lac de données qui sert de source commune à plusieurs pipelines.",
      "Ham verileri, birden çok işlem hattının aynı kaynağı kullanabilmesi için veri gölünde düzenlerim.",
      "Организую сырые данные в озере данных, чтобы несколько конвейеров могли работать с одним источником."
    ],
    lakehouse: [
      "#79bfff",
      "I combine open lake storage with dependable tables for analytics.",
      "Ich verbinde offenen Data-Lake-Speicher mit verlässlichen Tabellen für Analysen.",
      "بجمع التخزين المفتوح ببحيرة البيانات مع جداول موثوقة للتحليل.",
      "Łączę otwartą pamięć jeziora danych z niezawodnymi tabelami do analiz.",
      "Je combine le stockage ouvert d’un lac de données avec des tables fiables pour l’analyse.",
      "Veri gölünün açık depolamasını analiz için güvenilir tablolarla birleştiririm.",
      "Совмещаю открытое хранилище озера данных с надёжными аналитическими таблицами."
    ],
    "data-quality": [
      "#75e0a1",
      "I check schemas, missing values, and duplicates before data reaches reports.",
      "Ich prüfe Schemata, fehlende Werte und Duplikate, bevor Daten in Berichte gelangen.",
      "بفحص بنية البيانات والقيم الناقصة والتكرار قبل ما توصل للتقارير.",
      "Sprawdzam schematy, braki i duplikaty, zanim dane trafią do raportów.",
      "Je vérifie les schémas, les valeurs manquantes et les doublons avant la création des rapports.",
      "Veriler raporlara girmeden önce şemaları, eksik değerleri ve tekrarları kontrol ederim.",
      "Проверяю схемы, пропуски и дубликаты до попадания данных в отчёты."
    ],
    parquet: [
      "#b4d96e",
      "I store data by column so queries can read just what they need.",
      "Ich speichere Daten spaltenweise, damit Abfragen nur die benötigten Spalten lesen.",
      "بخزّن البيانات بالأعمدة حتى الاستعلام يقرأ بس الأعمدة اللي بيحتاجها.",
      "Zapisuję dane kolumnowo, żeby zapytania odczytywały tylko potrzebne kolumny.",
      "Je stocke les données par colonne pour que les requêtes lisent uniquement celles dont elles ont besoin.",
      "Verileri sütun bazında saklarım. Böylece sorgular yalnızca gerekli sütunları okur.",
      "Храню данные по столбцам, чтобы запросы читали только нужные столбцы."
    ],
    "analysis-fundamentals": [
      "#6dd7fd",
      "I turn a question into measurable criteria and choose how to analyze the results.",
      "Ich leite messbare Kriterien aus einer Frage ab und wähle eine passende Analysemethode.",
      "بحوّل السؤال لمعايير قابلة للقياس وبختار طريقة مناسبة لتحليل النتائج.",
      "Przekładam pytania na mierzalne kryteria i dobieram metodę analizy.",
      "Je traduis une question en critères mesurables et je choisis une méthode d’analyse adaptée.",
      "Soruyu ölçülebilir ölçütlere dönüştürür ve uygun analiz yöntemini seçerim.",
      "Преобразую вопрос в измеримые критерии и подбираю подходящий метод анализа."
    ],
    "data-preparation": [
      "#65dcca",
      "I clean values, align formats, and join sources before analysis.",
      "Ich bereinige Werte, vereinheitliche Formate und verknüpfe Quellen vor der Analyse.",
      "بنظّف القيم، بوحّد الصيغ، وبدمج المصادر قبل التحليل.",
      "Czyszczę wartości, ujednolicam formaty i łączę źródła przed analizą.",
      "Je nettoie les valeurs, j’harmonise les formats et je relie les sources avant l’analyse.",
      "Analizden önce değerleri temizler, biçimleri standartlaştırır ve kaynakları birleştiririm.",
      "Перед анализом очищаю значения, привожу форматы к единому виду и объединяю источники."
    ],
    statistics: [
      "#a6acff",
      "I compare distributions and check how much uncertainty is behind a result.",
      "Ich vergleiche Verteilungen und prüfe, wie viel Unsicherheit hinter einem Ergebnis steckt.",
      "بقارن توزيعات البيانات وبشوف قديش في عدم يقين بالنتيجة.",
      "Porównuję rozkłady i sprawdzam, z jaką niepewnością wiąże się wynik.",
      "Je compare les distributions et j’évalue l’incertitude associée aux résultats.",
      "Dağılımları karşılaştırır ve sonucun ne kadar belirsizlik içerdiğini değerlendiririm.",
      "Сравниваю распределения и оцениваю неопределённость результатов."
    ],
    querying: [
      "#53c7de",
      "I pull the records and summaries that answer a specific question.",
      "Ich ermittle die Datensätze und Zusammenfassungen, die eine konkrete Frage beantworten.",
      "بستخرج السجلات والملخّصات اللي بتجاوب على سؤال محدد.",
      "Pobieram rekordy i podsumowania potrzebne do odpowiedzi na konkretne pytanie.",
      "J’extrais les enregistrements et les synthèses qui répondent à une question précise.",
      "Belirli bir soruyu yanıtlayan kayıtları ve özetleri çıkarırım.",
      "Извлекаю записи и сводки, которые отвечают на конкретный вопрос."
    ],
    "ai-analysis": [
      "#bd9bfa",
      "I use AI to explore patterns and verify its suggestions against the source data.",
      "Ich nutze KI, um Muster zu erkunden, und prüfe ihre Vorschläge anhand der Quelldaten.",
      "بستخدم الذكاء الاصطناعي لاستكشاف الأنماط وبراجع اقتراحاته مع البيانات الأصلية.",
      "Używam AI do szukania wzorców i weryfikuję jej sugestie w danych źródłowych.",
      "J’utilise l’IA pour explorer les tendances et je vérifie ses suggestions dans les données sources.",
      "Örüntüleri keşfetmek için yapay zekâ kullanır, önerilerini kaynak verilerle doğrularım.",
      "Использую ИИ для поиска закономерностей и сверяю его предложения с исходными данными."
    ],
    "data-culture": [
      "#81d8ac",
      "I document data and metrics so teammates can use them with confidence.",
      "Ich dokumentiere Daten und Kennzahlen, damit das Team sie sicher nutzen kann.",
      "بوثّق البيانات والمؤشرات حتى الفريق يقدر يستخدمها بثقة.",
      "Dokumentuję dane i wskaźniki, żeby zespół mógł im ufać.",
      "Je documente les données et les indicateurs pour que l’équipe puisse les utiliser en confiance.",
      "Ekibin güvenle kullanabilmesi için verileri ve göstergeleri belgelerim.",
      "Документирую данные и показатели, чтобы команда могла уверенно ими пользоваться."
    ],
    spark: [
      "#fa885c",
      "I use Spark to process large datasets in parallel.",
      "Ich verwende Spark, um große Datensätze parallel zu verarbeiten.",
      "بستخدم Spark لمعالجة مجموعات بيانات كبيرة بالتوازي.",
      "Za pomocą Sparka przetwarzam duże zbiory danych równolegle.",
      "J’utilise Spark pour traiter de grands jeux de données en parallèle.",
      "Büyük veri kümelerini Spark ile paralel işlerim.",
      "Параллельно обрабатываю большие наборы данных с помощью Spark."
    ],
    pyspark: [
      "#fbb374",
      "I build distributed Spark transformations in Python.",
      "Ich entwickle verteilte Spark-Transformationen in Python.",
      "بكتب تحويلات Spark الموزّعة بلغة Python.",
      "Tworzę rozproszone transformacje Spark w Pythonie.",
      "Je développe des transformations Spark distribuées en Python.",
      "Python ile dağıtık Spark dönüşümleri geliştiririm.",
      "Пишу распределённые преобразования Spark на Python."
    ],
    "structured-streaming": [
      "#ff9a76",
      "I use Spark to process events as they arrive, with windows and checkpoints.",
      "Ich verarbeite eintreffende Ereignisse mit Spark, Zeitfenstern und Checkpoints.",
      "بعالج الأحداث بـSpark أول ما توصل، مع نوافذ زمنية ونقاط استئناف.",
      "Przetwarzam napływające zdarzenia w Sparku z użyciem okien czasowych i punktów kontrolnych.",
      "Je traite les événements à leur arrivée dans Spark, avec des fenêtres temporelles et des points de reprise.",
      "Spark ile olayları geldikçe, zaman pencereleri ve kontrol noktaları kullanarak işlerim.",
      "Обрабатываю поступающие события в Spark с помощью временных окон и контрольных точек."
    ],
    kafka: [
      "#cbd5e1",
      "I stream events through topics that consumers can read independently.",
      "Ich streame Ereignisse über Topics, die Consumer unabhängig voneinander lesen können.",
      "بمرّر الأحداث عبر مواضيع Kafka، وكل مستهلك بيقراها بشكل مستقل.",
      "Przesyłam zdarzenia przez tematy, które odbiorcy mogą odczytywać niezależnie.",
      "Je transmets les événements via des topics que chaque consommateur peut lire indépendamment.",
      "Olayları, tüketicilerin birbirinden bağımsız okuyabildiği konular üzerinden aktarırım.",
      "Передаю события через топики, которые потребители могут читать независимо."
    ],
    delta: [
      "#76c2ff",
      "I add reliable updates and version history to data-lake tables.",
      "Ich ergänze Data-Lake-Tabellen um verlässliche Updates und einen Versionsverlauf.",
      "بضيف تحديثات موثوقة وسجل إصدارات لجداول بحيرة البيانات.",
      "Dodaję niezawodne aktualizacje i historię wersji do tabel w jeziorze danych.",
      "J’ajoute des mises à jour fiables et un historique des versions aux tables du lac de données.",
      "Veri gölü tablolarına güvenilir güncellemeler ve sürüm geçmişi eklerim.",
      "Добавляю к таблицам озера данных надёжные обновления и историю версий."
    ],
    iceberg: [
      "#a2e3ff",
      "I use open lake tables that support snapshots and schema changes.",
      "Ich nutze offene Lake-Tabellen mit Snapshots und Schemaänderungen.",
      "بستخدم جداول مفتوحة بتدعم اللقطات وتغييرات بنية البيانات.",
      "Korzystam z otwartych tabel, które obsługują migawki i zmiany schematu.",
      "J’utilise des tables ouvertes qui prennent en charge les instantanés et les évolutions de schéma.",
      "Anlık görüntüleri ve şema değişikliklerini destekleyen açık tablolar kullanırım.",
      "Использую открытые таблицы с поддержкой снимков и изменений схемы."
    ],
    airflow: [
      "#64e1ae",
      "I schedule workflows and define which tasks must finish first.",
      "Ich plane Workflows und lege fest, welche Aufgaben zuerst abgeschlossen sein müssen.",
      "بجدول سير العمل وبحدّد أي مهمة لازم تخلص قبل غيرها.",
      "Planuję przebiegi pracy i określam zależności między zadaniami.",
      "Je planifie les workflows et je définis les dépendances entre les tâches.",
      "İş akışlarını planlar ve görevler arasındaki bağımlılıkları tanımlarım.",
      "Планирую рабочие процессы и определяю зависимости между задачами."
    ],
    dagster: [
      "#b4a1ff",
      "I organize a pipeline around the datasets it produces and their dependencies.",
      "Ich organisiere Pipelines nach den erzeugten Datensätzen und ihren Abhängigkeiten.",
      "بنظّم البايبلاين حسب مجموعات البيانات اللي بتنتجها والعلاقات بينها.",
      "Organizuję potoki wokół tworzonych zbiorów danych i ich zależności.",
      "J’organise les pipelines autour des jeux de données qu’ils produisent et de leurs dépendances.",
      "İşlem hatlarını ürettikleri veri kümelerine ve bağımlılıklarına göre düzenlerim.",
      "Организую конвейеры вокруг создаваемых наборов данных и их зависимостей."
    ],
    scheduling: [
      "#65e0c3",
      "I run workflows on a schedule and retry failed tasks where appropriate.",
      "Ich starte Workflows nach Zeitplan und wiederhole fehlgeschlagene Aufgaben bei Bedarf.",
      "بشغّل سير العمل بوقته وبعيد تشغيل المهام اللي فشلت عند الحاجة.",
      "Uruchamiam zadania według harmonogramu i w razie potrzeby ponawiam nieudane próby.",
      "J’exécute les tâches selon un planning et je relance celles qui ont échoué lorsque c’est pertinent.",
      "Görevleri zamanlamaya göre çalıştırır ve gerektiğinde başarısız olanları yeniden denerim.",
      "Запускаю задачи по расписанию и при необходимости повторяю неудачные попытки."
    ],
    monitoring: [
      "#fbba6d",
      "I watch for stale data, slow jobs, and failed pipeline runs.",
      "Ich überwache veraltete Daten, langsame Jobs und fehlgeschlagene Pipelines.",
      "براقب البيانات اللي تأخرت والمهام البطيئة وتشغيلات البايبلاين اللي فشلت.",
      "Wykrywam nieaktualne dane, wolne zadania i błędy uruchomień potoków.",
      "Je surveille les données obsolètes, les tâches lentes et les échecs des pipelines.",
      "Güncelliğini yitirmiş verileri, yavaş görevleri ve başarısız işlem hattı çalıştırmalarını izlerim.",
      "Отслеживаю устаревшие данные, медленные задачи и сбои конвейеров."
    ],
    python: [
      "var(--python)",
      "I use Python for data pipelines, analysis, and automation.",
      "Ich nutze Python für Datenpipelines, Analysen und Automatisierung.",
      "بستخدم Python لشغل البايبلاين وتحليل البيانات والأتمتة.",
      "Używam Pythona do budowania potoków danych, analiz i automatyzacji.",
      "J’utilise Python pour les pipelines de données, l’analyse et l’automatisation.",
      "Python’ı veri işlem hatları, analiz ve otomasyon için kullanırım.",
      "Использую Python для конвейеров данных, анализа и автоматизации."
    ],
    sql: [
      "var(--sql)",
      "I join, filter, and aggregate data directly in the database.",
      "Ich verknüpfe, filtere und aggregiere Daten direkt in der Datenbank.",
      "بربط البيانات وبفلترها وبحسب ملخّصاتها جوّا قاعدة البيانات.",
      "Łączę, filtruję i agreguję dane bezpośrednio w bazie danych.",
      "Je joins, filtre et agrège les données directement dans la base.",
      "Verileri doğrudan veri tabanında birleştirir, filtreler ve özetlerim.",
      "Объединяю, фильтрую и агрегирую данные прямо в базе."
    ],
    java: [
      "var(--java)",
      "I write typed backend code and build application logic in Java.",
      "Ich schreibe typisierten Backend-Code und entwickle Anwendungslogik in Java.",
      "بكتب كود الباك إند ومنطق التطبيق بلغة Java.",
      "Piszę typowany kod backendu i tworzę logikę aplikacji w Javie.",
      "J’écris du code serveur typé et je développe la logique applicative en Java.",
      "Java ile tür güvenli arka uç kodu ve uygulama mantığı geliştiririm.",
      "Пишу типизированный серверный код и реализую логику приложений на Java."
    ],
    spring: [
      "var(--spring)",
      "I build backend services and expose their features through APIs.",
      "Ich entwickle Backend-Dienste und stelle ihre Funktionen über APIs bereit.",
      "ببني خدمات الباك إند وبخلّي التطبيقات توصل لوظائفها عبر API.",
      "Buduję usługi backendowe i udostępniam ich funkcje za pomocą API.",
      "Je développe des services serveur et j’expose leurs fonctionnalités via des API.",
      "Arka uç servisleri geliştirir, işlevlerini API’ler üzerinden sunarım.",
      "Разрабатываю серверные сервисы и открываю доступ к их функциям через API."
    ],
    rest: [
      "#64d7fb",
      "I design HTTP endpoints with consistent responses and errors.",
      "Ich gestalte HTTP-Endpunkte mit einheitlichen Antworten und Fehlermeldungen.",
      "بصمّم نقاط اتصال HTTP بردود ورسائل أخطاء متناسقة.",
      "Projektuję punkty końcowe HTTP ze spójnymi odpowiedziami i komunikatami błędów.",
      "Je conçois des points d’accès HTTP dont les réponses et les erreurs sont cohérentes.",
      "Tutarlı yanıt ve hata mesajlarına sahip HTTP uç noktaları tasarlarım.",
      "Проектирую HTTP-эндпоинты с согласованными ответами и сообщениями об ошибках."
    ],
    jdbc: [
      "#fca87d",
      "I connect Java to relational databases and run parameterized queries.",
      "Ich verbinde Java mit relationalen Datenbanken und führe parametrisierte Abfragen aus.",
      "بوصل Java بقواعد البيانات العلائقية وبشغّل استعلامات بمعاملات.",
      "Łączę Javę z relacyjnymi bazami danych i wykonuję zapytania parametryzowane.",
      "Je connecte Java aux bases relationnelles et j’exécute des requêtes paramétrées.",
      "Java’yı ilişkisel veri tabanlarına bağlar ve parametreli sorgular çalıştırırım.",
      "Подключаю Java к реляционным базам и выполняю параметризованные запросы."
    ],
    hibernate: [
      "#d6c48f",
      "I map Java objects to relational tables and manage how they are saved.",
      "Ich bilde Java-Objekte auf relationale Tabellen ab und steuere ihre Speicherung.",
      "بربط كائنات Java بجداول علائقية وبدير كيف بتنحفظ.",
      "Odwzorowuję obiekty Javy na tabele relacyjne i zarządzam ich zapisem.",
      "Je mappe les objets Java vers des tables relationnelles et je gère leur enregistrement.",
      "Java nesnelerini ilişkisel tablolara eşler ve nasıl kaydedildiklerini yönetirim.",
      "Сопоставляю объекты Java с реляционными таблицами и управляю их сохранением."
    ],
    postgres: [
      "#72b7f4",
      "I use PostgreSQL to store, query, and index structured data.",
      "Ich nutze PostgreSQL, um strukturierte Daten zu speichern, abzufragen und zu indizieren.",
      "بستخدم PostgreSQL لتخزين البيانات المنظّمة وعمل استعلامات وفهارس عليها.",
      "Używam PostgreSQL do przechowywania, odpytywania i indeksowania danych strukturalnych.",
      "J’utilise PostgreSQL pour stocker, interroger et indexer des données structurées.",
      "Yapılandırılmış verileri depolamak, sorgulamak ve dizinlemek için PostgreSQL kullanırım.",
      "Храню, индексирую и запрашиваю структурированные данные в PostgreSQL."
    ],
    mysql: [
      "#6ebbd1",
      "I use MySQL to store and query relational application data.",
      "Ich speichere und frage relationale Anwendungsdaten mit MySQL ab.",
      "بستخدم MySQL لتخزين بيانات التطبيقات العلائقية والاستعلام عنها.",
      "Przechowuję i odpytuję relacyjne dane aplikacji w MySQL.",
      "Je stocke et j’interroge les données relationnelles des applications dans MySQL.",
      "Uygulamaların ilişkisel verilerini MySQL’de depolar ve sorgularım.",
      "Храню и запрашиваю реляционные данные приложений в MySQL."
    ],
    "advanced-sql": [
      "#57ccdf",
      "I use window functions and common table expressions to answer more complex questions.",
      "Ich verwende Fensterfunktionen und Common Table Expressions für komplexere Abfragen.",
      "بستخدم دوال النوافذ وعبارات CTE لأجاوب على أسئلة أعقد بالبيانات.",
      "Stosuję funkcje okienkowe i wyrażenia CTE w bardziej złożonych zapytaniach.",
      "J’utilise les fonctions de fenêtrage et les expressions CTE pour les requêtes complexes.",
      "Daha karmaşık sorgularda pencere işlevlerini ve CTE ifadelerini kullanırım.",
      "Для сложных запросов использую оконные функции и общие табличные выражения."
    ],
    optimization: [
      "#9cd9f1",
      "I read query plans to decide where indexes or rewrites can help.",
      "Ich analysiere Ausführungspläne, um sinnvolle Indizes oder Änderungen an Abfragen zu finden.",
      "بقرأ خطط تنفيذ الاستعلامات لأعرف وين الفهرسة أو تعديل الاستعلام بيساعد.",
      "Analizuję plany zapytań i sprawdzam, gdzie pomogą indeksy lub zmiany w zapytaniu.",
      "J’analyse les plans d’exécution pour repérer les index utiles ou les requêtes à réécrire.",
      "Sorgu planlarını inceler, dizinlerin veya sorgu değişikliklerinin nerede işe yarayacağını belirlerim.",
      "Анализирую планы запросов, чтобы найти полезные индексы и способы переписать запрос."
    ],
    aws: [
      "#ffb65c",
      "I work with cloud services for data storage and processing on AWS.",
      "Ich arbeite mit AWS-Clouddiensten für Datenspeicherung und Verarbeitung.",
      "بشتغل مع خدمات AWS السحابية لتخزين البيانات ومعالجتها.",
      "Korzystam z usług AWS do przechowywania i przetwarzania danych w chmurze.",
      "J’utilise les services AWS pour stocker et traiter des données dans le cloud.",
      "Bulutta veri depolamak ve işlemek için AWS servislerini kullanırım.",
      "Использую сервисы AWS для хранения и обработки данных в облаке."
    ],
    gcp: [
      "#78adff",
      "I work with Google Cloud services for data storage and analytics.",
      "Ich arbeite mit Google-Cloud-Diensten für Datenspeicherung und Analysen.",
      "بشتغل مع خدمات Google Cloud لتخزين البيانات وتحليلها.",
      "Korzystam z usług Google Cloud do przechowywania i analizy danych.",
      "J’utilise les services Google Cloud pour stocker et analyser les données.",
      "Veri depolama ve analiz için Google Cloud servislerini kullanırım.",
      "Использую сервисы Google Cloud для хранения и анализа данных."
    ],
    docker: [
      "#63bbfa",
      "I package applications and dependencies so they run consistently in containers.",
      "Ich verpacke Anwendungen samt Abhängigkeiten, damit sie in Containern einheitlich laufen.",
      "بحزّم التطبيق مع اعتماداته حتى يشتغل بنفس الطريقة ضمن الحاويات.",
      "Pakuję aplikacje z zależnościami, aby działały spójnie w kontenerach.",
      "Je regroupe les applications et leurs dépendances pour qu’elles s’exécutent de façon cohérente en conteneur.",
      "Uygulamaları bağımlılıklarıyla paketlerim. Böylece konteynerlerde tutarlı biçimde çalışırlar.",
      "Упаковываю приложения вместе с зависимостями, чтобы они одинаково работали в контейнерах."
    ],
    cicd: [
      "#b49aff",
      "I automate builds, tests, and delivery when code changes.",
      "Ich automatisiere Builds, Tests und die Auslieferung bei Codeänderungen.",
      "بأتمت البناء والاختبارات والتسليم لما يتغيّر الكود.",
      "Automatyzuję kompilację, testy i dostarczanie przy zmianach w kodzie.",
      "J’automatise les builds, les tests et la livraison à chaque modification du code.",
      "Kod değiştiğinde derleme, test ve teslim süreçlerini otomatikleştiririm.",
      "Автоматизирую сборку, тестирование и поставку при изменениях кода."
    ],
    git: [
      "#ff9069",
      "I track changes and use branches to work on features independently.",
      "Ich verfolge Änderungen und nutze Branches, um unabhängig an Funktionen zu arbeiten.",
      "بتتبّع تغييرات الكود وبستخدم فروع لأشتغل على الميزات بشكل مستقل.",
      "Śledzę zmiany i korzystam z gałęzi, aby niezależnie rozwijać poszczególne funkcje.",
      "Je suis les modifications et j’utilise des branches pour développer les fonctionnalités séparément.",
      "Değişiklikleri takip eder, özellikleri bağımsız geliştirmek için dallar kullanırım.",
      "Отслеживаю изменения и использую ветки для независимой разработки функций."
    ],
    github: [
      "#d6d3f0",
      "I organize repositories, review changes, and run automated checks.",
      "Ich verwalte Repositories, prüfe Änderungen und führe automatisierte Checks aus.",
      "بنظّم المستودعات وبراجع التغييرات وبشغّل الفحوصات الآلية.",
      "Organizuję repozytoria, przeglądam zmiany i uruchamiam automatyczne kontrole.",
      "J’organise les dépôts, j’examine les modifications et je lance les vérifications automatisées.",
      "Depoları düzenler, değişiklikleri inceler ve otomatik kontrolleri çalıştırırım.",
      "Организую репозитории, проверяю изменения и запускаю автоматические проверки."
    ],
    pytest: [
      "#f2cd71",
      "I write focused tests for Python code and reuse setup through fixtures.",
      "Ich schreibe gezielte Tests für Python-Code und verwende Fixtures für wiederkehrende Setups.",
      "بكتب اختبارات مركّزة لكود Python وبعيد استخدام تجهيزها عبر fixtures.",
      "Piszę testy kodu w Pythonie i używam fixture do wspólnej konfiguracji.",
      "J’écris des tests ciblés pour Python et je réutilise leur configuration grâce aux fixtures.",
      "Python kodu için odaklı testler yazar ve ortak hazırlıkları fixture’larla yeniden kullanırım.",
      "Пишу целевые тесты для Python и повторно использую настройку через фикстуры."
    ],
    junit: [
      "#9ed88a",
      "I verify Java behavior with automated tests and clear assertions.",
      "Ich prüfe das Verhalten von Java-Code mit automatisierten Tests und klaren Assertions.",
      "بتأكّد من سلوك كود Java باختبارات آلية وتوقّعات واضحة.",
      "Weryfikuję zachowanie kodu w Javie za pomocą testów automatycznych i jasnych asercji.",
      "Je vérifie le comportement du code Java avec des tests automatisés et des assertions claires.",
      "Java kodunun davranışını otomatik testler ve açık doğrulamalarla kontrol ederim.",
      "Проверяю поведение кода Java автоматическими тестами с понятными утверждениями."
    ],
    mockito: [
      "#aada7e",
      "I replace dependencies with mocks to test one behavior at a time.",
      "Ich ersetze Abhängigkeiten durch Mocks, um Verhalten einzeln zu testen.",
      "بستبدل الاعتمادات بنُسخ وهمية لحتى اختبر كل سلوك لحاله.",
      "Zastępuję zależności atrapami, żeby testować poszczególne zachowania osobno.",
      "Je remplace les dépendances par des objets simulés pour tester un comportement à la fois.",
      "Her davranışı ayrı ayrı test etmek için bağımlılıkların yerine taklit nesneler kullanırım.",
      "Заменяю зависимости моками, чтобы тестировать отдельные сценарии изолированно."
    ],
    mlflow: [
      "#7fcfff",
      "I record parameters and metrics so experiments are easier to compare.",
      "Ich protokolliere Parameter und Metriken, damit Experimente leichter vergleichbar sind.",
      "بسجّل المعاملات والمقاييس لحتى تسهل مقارنة التجارب.",
      "Zapisuję parametry i metryki, żeby łatwiej porównywać eksperymenty.",
      "J’enregistre les paramètres et les métriques pour faciliter la comparaison des expériences.",
      "Deneyleri karşılaştırmayı kolaylaştırmak için parametreleri ve metrikleri kaydederim.",
      "Записываю параметры и метрики, чтобы было проще сравнивать эксперименты."
    ],
    expectations: [
      "#ff9a78",
      "I express data-quality rules as checks that can run inside pipelines.",
      "Ich formuliere Datenqualitätsregeln als Prüfungen, die in Pipelines laufen können.",
      "بحوّل قواعد جودة البيانات لفحوصات بتشتغل جوّا البايبلاين.",
      "Przekształcam reguły jakości danych w kontrole wykonywane w potokach.",
      "Je transforme les règles de qualité des données en contrôles exécutables dans les pipelines.",
      "Veri kalitesi kurallarını işlem hatlarında çalıştırılabilen kontrollere dönüştürürüm.",
      "Преобразую правила качества данных в проверки, запускаемые внутри конвейеров."
    ]
  };

  const reactionsBySkill = {
    etl: "glide",
    "batch-streaming": "roll",
    "data-modelling": "scan",
    "data-lakes": "wave",
    lakehouse: "nod",
    "data-quality": "pulse",
    parquet: "nod",
    "analysis-fundamentals": "scan",
    "data-preparation": "glide",
    statistics: "nod",
    querying: "scan",
    "ai-analysis": "pulse",
    "data-culture": "wave",
    spark: "roll",
    pyspark: "wave",
    "structured-streaming": "glide",
    kafka: "pulse",
    delta: "nod",
    iceberg: "scan",
    airflow: "roll",
    dagster: "wave",
    scheduling: "nod",
    monitoring: "scan",
    python: "wave",
    sql: "scan",
    java: "nod",
    spring: "pulse",
    rest: "glide",
    jdbc: "nod",
    hibernate: "wave",
    postgres: "scan",
    mysql: "wave",
    "advanced-sql": "scan",
    optimization: "glide",
    aws: "roll",
    gcp: "glide",
    docker: "roll",
    cicd: "glide",
    git: "nod",
    github: "wave",
    pytest: "pulse",
    junit: "nod",
    mockito: "wave",
    mlflow: "glide",
    expectations: "scan",
  };

  const moves = {
    roll: {
      duration: 1820,
      frames: [
        { transform: "translateY(0)" },
        { transform: "translateY(4px)", offset: 0.11, easing: "cubic-bezier(.15,.64,.25,1)" },
        { transform: "translateY(-32px)", offset: 0.31 },
        { transform: "translateY(-29px)", offset: 0.69, easing: "cubic-bezier(.46,0,.68,.45)" },
        { transform: "translateY(3px)", offset: 0.94 },
        { transform: "translateY(0)" },
      ],
    },
    glide: {
      duration: 1460,
      frames: [
        { transform: "translate(0, 0) rotate(0deg)" },
        { transform: "translate(0, -7px) rotate(0deg)", offset: 0.15 },
        { transform: "translate(-13px, -7px) rotate(-8deg)", offset: 0.36 },
        { transform: "translate(13px, -7px) rotate(8deg)", offset: 0.67 },
        { transform: "translate(0, -7px) rotate(0deg)", offset: 0.88 },
        { transform: "translate(0, 0) rotate(0deg)" },
      ],
    },
    wave: {
      duration: 1060,
      frames: [
        { transform: "rotate(-17deg)" },
        { transform: "rotate(-106deg)", offset: 0.25 },
        { transform: "rotate(-107deg)", offset: 0.73 },
        { transform: "rotate(-17deg)" },
      ],
    },
    scan: {
      duration: 1220,
      frames: [
        { transform: "rotateY(0deg)" },
        { transform: "rotateY(-34deg)", offset: 0.26 },
        { transform: "rotateY(-34deg)", offset: 0.35 },
        { transform: "rotateY(34deg)", offset: 0.65 },
        { transform: "rotateY(34deg)", offset: 0.74 },
        { transform: "rotateY(0deg)" },
      ],
    },
    nod: {
      duration: 920,
      frames: [
        { transform: "translateX(-50%) rotateX(0deg)" },
        { transform: "translate(-50%, 4px) rotateX(29deg)", offset: 0.26 },
        { transform: "translate(-50%, -2px) rotateX(-13deg)", offset: 0.48 },
        { transform: "translate(-50%, 3px) rotateX(22deg)", offset: 0.68 },
        { transform: "translateX(-50%) rotateX(0deg)" },
      ],
    },
    pulse: {
      duration: 980,
      frames: [
        { transform: "translateY(0)" },
        { transform: "translateY(3px)", offset: 0.2 },
        { transform: "translateY(-3px)", offset: 0.49 },
        { transform: "translateY(1px)", offset: 0.71 },
        { transform: "translateY(0)" },
      ],
    },
  };

  const guide = document.querySelector(".skills-guide");
  if (!guide) return;

  const container = guide.closest(".skills-container");
  const educationList = guide.closest(".about-content")?.querySelector(".education-list");
  const educationCards = [...(educationList?.children ?? [])];
  const skillCategories = [...container.querySelectorAll(".skills-grid > .skill-category")];
  let educationArrow;
  let guidedSkillRow = -1;
  let educationCardAnimations = [];

  function educationCardPositions() {
    const listTop = educationList.getBoundingClientRect().top;
    return educationCards.map((card) => card.getBoundingClientRect().top - listTop);
  }

  function animateEducationCards(previousPositions) {
    educationCardAnimations.forEach((animation) => animation.cancel());
    educationCardAnimations = [];
    if (!previousPositions) return;

    educationCardPositions().forEach((position, index) => {
      const offset = previousPositions[index] - position;
      if (Math.abs(offset) < 1) return;
      educationCardAnimations.push(
        educationCards[index].animate(
          [{ translate: `0 ${offset}px` }, { translate: "0 0" }],
          { duration: 360, easing: "cubic-bezier(.22,.7,.25,1)" },
        ),
      );
    });
  }

  const controls = [...container.querySelectorAll("li[data-skill]")].map((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "skill-guide-trigger";
    button.dataset.skill = item.dataset.skill;
    button.dataset.reaction = reactionsBySkill[item.dataset.skill] ?? "nod";
    button.setAttribute("aria-controls", "skills-guide-message");
    button.setAttribute("aria-pressed", "false");
    button.append(...item.childNodes);
    item.append(button);
    return button;
  });
  const title = guide.querySelector(".skills-guide-name");
  const description = guide.querySelector(".skills-guide-description");
  const avatar = guide.querySelector(".skills-guide-avatar");
  const orbit = avatar.querySelector(".skills-guide-orbit");
  const robot = document.createElement("div");
  robot.className = "skills-guide-robot";
  const chassis = document.createElement("div");
  chassis.className = "skills-guide-chassis";
  chassis.append(...[...avatar.children].filter((part) => part !== orbit));
  const aft = document.createElement("div");
  aft.className = "skills-guide-aft";
  chassis.append(aft);
  robot.append(chassis);
  avatar.prepend(robot);

  const arms = ["left", "right"].map((side) => {
    const arm = document.createElement("div");
    arm.className = `skills-guide-arm skills-guide-arm-${side}`;
    const forearm = document.createElement("span");
    forearm.className = "skills-guide-forearm";
    arm.append(forearm);
    chassis.append(arm);
    return arm;
  });

  const legs = ["left", "right"].map((side) => {
    const leg = document.createElement("div");
    leg.className = `skills-guide-leg skills-guide-leg-${side}`;
    const shin = document.createElement("span");
    shin.className = "skills-guide-shin";
    leg.append(shin);
    chassis.append(leg);
    return leg;
  });
  const forearms = arms.map((arm) => arm.firstElementChild);
  const shins = legs.map((leg) => leg.firstElementChild);

  const thrust = document.createElement("div");
  thrust.className = "skills-guide-thrust";
  robot.append(thrust);

  const helmet = robot.querySelector(".skills-guide-helmet");
  const antenna = robot.querySelector(".skills-guide-antenna");
  const head = document.createElement("div");
  head.className = "skills-guide-head";
  helmet.before(head);
  head.append(antenna, helmet);
  const neck = document.createElement("div");
  neck.className = "skills-guide-neck";
  head.before(neck);

  const mouth = robot.querySelector(".skills-guide-mouth");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const descriptionIndex = { en: 1, de: 2, ar: 3, pl: 4, fr: 5, tr: 6, ru: 7 };
  let active;
  let reactions = [];

  function updateMessage(button) {
    const skill = skills[button.dataset.skill];
    const pageLanguage = document.documentElement.lang;
    const language = Object.hasOwn(descriptionIndex, pageLanguage)
      ? pageLanguage
      : "en";

    if (active !== button) {
      active?.setAttribute("aria-pressed", "false");
      active = button;
      active.setAttribute("aria-pressed", "true");
      active.style.setProperty("--skill-color", skill[0]);
    }

    guide.style.setProperty("--skill-color", skill[0]);
    title.textContent = button.querySelector(".skill-name").textContent;
    description.lang = language;
    description.textContent = skill[descriptionIndex[language]];
  }

  function react() {
    reactions.forEach((animation) => animation.cancel());
    if (reduceMotion.matches) return;

    const name = active.dataset.reaction;
    const move = moves[name];
    const target = { wave: arms[1], scan: head, nod: helmet }[name] ?? robot;
    const timing = { duration: move.duration, easing: "ease-in-out" };
    reactions = [target.animate(move.frames, timing)];

    if (name === "scan") {
      reactions.push(
        neck.animate(
          [
            { opacity: 0 },
            { opacity: 1, offset: 0.08 },
            { opacity: 1, offset: 0.92 },
            { opacity: 0 },
          ],
          timing,
        ),
      );
    }

    if (name === "roll") {
      reactions.push(
        chassis.animate(
          [
            { transform: "rotateY(0deg)" },
            { transform: "rotateY(0deg)", offset: 0.25, easing: "cubic-bezier(.45,.05,.55,.95)" },
            { transform: "rotateY(360deg)", offset: 0.73 },
            { transform: "rotateY(360deg)" },
          ],
          { duration: move.duration },
        ),
      );
    }

    if (name === "roll" || name === "glide" || name === "pulse") {
      for (const [index, leg] of legs.entries()) {
        const side = index === 0 ? 1 : -1;
        const bend = name === "roll" ? 22 : 14;
        reactions.push(
          leg.animate(
            [
              { transform: `rotate(${side * 6}deg)` },
              { transform: `rotate(${side * bend}deg)`, offset: 0.13 },
              { transform: `rotate(${side * (index ? 10 : 4)}deg)`, offset: 0.37 },
              { transform: `rotate(${side * bend}deg)`, offset: 0.91 },
              { transform: `rotate(${side * 6}deg)` },
            ],
            timing,
          ),
          shins[index].animate(
            [
              { transform: "none" },
              { transform: `rotate(${-side * bend}deg)`, offset: 0.14 },
              { transform: `rotate(${-side * 8}deg)`, offset: 0.38 },
              { transform: `rotate(${-side * bend}deg)`, offset: 0.92 },
              { transform: "none" },
            ],
            timing,
          ),
          arms[index].animate(
            [
              { transform: `rotate(${side * 17}deg)` },
              { transform: `rotate(${side * (index ? 42 : 29)}deg)`, offset: 0.27 },
              { transform: `rotate(${side * 21}deg)`, offset: 0.73 },
              { transform: `rotate(${side * 17}deg)` },
            ],
            timing,
          ),
        );
      }
    }

    if (name === "wave") {
      reactions.push(
        forearms[1].animate(
          [
            { transform: "none" },
            { transform: "rotate(-43deg)", offset: 0.28 },
            { transform: "rotate(-17deg)", offset: 0.4 },
            { transform: "rotate(-56deg)", offset: 0.53 },
            { transform: "rotate(-23deg)", offset: 0.66 },
            { transform: "none" },
          ],
          timing,
        ),
      );
    }

    if (name === "roll" || name === "glide") {
      const isRoll = name === "roll";
      const glow = isRoll ? 0.9 : 0.38;
      reactions.push(
        thrust.animate(
          [
            { opacity: 0, scale: "0.8 0.25" },
            { opacity: glow, scale: isRoll ? "1 1" : "0.75 0.45", offset: 0.24 },
            { opacity: glow * 0.65, scale: "0.85 0.55", offset: 0.72 },
            { opacity: 0, scale: "0.8 0.25" },
          ],
          timing,
        ),
      );
    }

    if (name === "pulse" || name === "roll") {
      reactions.push(
        orbit.animate(
          [
            { opacity: 1 },
            { opacity: name === "pulse" ? 0.87 : 0.8, offset: 0.49 },
            { opacity: 1 },
          ],
          timing,
        ),
      );
    }

    reactions.push(
      mouth.animate(
        [{ scale: "1 1" }, { scale: "1 1.65" }, { scale: "1 1" }],
        { duration: 155, iterations: 3, easing: "ease-in-out" },
      ),
    );
  }

  let revealCardFrame;

  function revealCardBottom(card, details) {
    cancelAnimationFrame(revealCardFrame);
    revealCardFrame = requestAnimationFrame(() => {
      if (details && !details.getClientRects().length) return;

      const viewport = window.visualViewport;
      const visibleBottom = viewport ? viewport.offsetTop + viewport.height : window.innerHeight;
      const cardBottom = card.getBoundingClientRect().bottom;
      const scrollDistance = Math.ceil(cardBottom + 20 - visibleBottom);

      if (scrollDistance > 0) {
        window.scrollBy({ top: scrollDistance, behavior: "instant" });
      }
    });
  }

  function showSkill(button, animated = false) {
    const category = button.closest(".skill-category");
    const buttonTop = button.getBoundingClientRect().top;
    const previousEducationPositions = animated && !reduceMotion.matches && educationArrow?.getClientRects().length
      ? educationCardPositions()
      : null;

    if (guide.parentElement !== category) category.append(guide);
    updateMessage(button);
    guide.hidden = false;

    const row = Math.floor(skillCategories.indexOf(category) / 2);
    const destination = educationCards[Math.min(row + 1, educationCards.length - 1)];
    if (educationCards.length > 1 && destination && guidedSkillRow !== row) {
      guidedSkillRow = row;
      educationArrow?.remove();
      educationArrow = document.createElement("li");
      educationArrow.className = "education-active-arrow";
      educationArrow.setAttribute("aria-hidden", "true");
      destination.before(educationArrow);
    }
    animateEducationCards(previousEducationPositions);

    if (!animated) return;

    const layoutShift = button.getBoundingClientRect().top - buttonTop;
    if (layoutShift) window.scrollBy({ top: layoutShift, behavior: "instant" });

    revealCardBottom(category);
    react();
  }

  const initialReaction = new IntersectionObserver(([entry], observer) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    react();
  }, { threshold: 0.55 });

  container.addEventListener("click", (event) => {
    const button = event.target.closest(".skill-guide-trigger");
    if (!button) return;
    initialReaction.disconnect();
    showSkill(button, true);
  });

  educationList?.addEventListener("click", (event) => {
    const button = event.target.closest(".toggle-details");
    const details = button?.nextElementSibling;
    if (!details?.matches(".education-detail") || !details.getClientRects().length) return;
    revealCardBottom(button.closest("li"), details);
  });

  showSkill(controls[0]);
  initialReaction.observe(guide);
  const languageObserver = new MutationObserver(() => updateMessage(active));
  languageObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"],
  });
})();
