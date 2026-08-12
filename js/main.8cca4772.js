// DATA DEFINITION FOR TRANSLATIONS, MENU & REVIEWS

const translations = {
  sr: {
    navAbout: "O nama",
    navMenu: "Meni",
    navReviews: "Utisci",
    navContacts: "Kontakt",
    callUs: "Pozovite nas",
    orderGlovo: "Naručite na Glovo",
    reviewCount: "500+ ocjena",
    heroTitle: "More, ukus i mediteranski duh",
    heroSubtitle: "Sveži morski plodovi, autentični autorski burgeri i ekskluzivni ambijent u srcu Porto Montenegra.",
    viewMenu: "Istražite Meni",
    addressLabel: "Adresa",
    hoursLabel: "Radno vrijeme",
    hoursValue: "Pon - Ned: 09:00 - 00:30",
    hoursFull: "Ponedjeljak - Nedjelja: 09:00 - 00:30",
    vibeLabel: "Atmosfera",
    vibeValue: "Relaxed Coastal Chic & 80s Sound",
    aboutTag: "Gastro Iskustvo",
    aboutTitle: "Lokalni sastojci, nautička elegancija",
    show1Title: "Svježi Morski Ulov",
    show1Desc: "Pripremljeno na roštilju sa prirodnim začinima i domaćim maslinovim uljem.",
    show2Title: "Moderni Ambijent",
    show2Desc: "Minimalistički dizajn sa pogledom na marinu i opuštenom atmosferom.",
    show3Title: "Morski Burgeri",
    show3Desc: "Unikatni recepti u crnom pecivu sa sočnim odrescima tune, hobotnice i gambora.",
    show4Title: "Vrhunski Kvalitet",
    show4Desc: "Pažljivo birani plodovi mora prve kategorije svakog dana.",
    menuTag: "Naš Meni",
    menuTitle: "Gurmanske Morske & Kontinentalne Poslastice",
    reviewsTag: "Utisci Gostiju",
    reviewsTitle: "Šta kažu naši posjetioci",
    reviewsBasedOn: "na osnovu 500+ recenzija",
    contactsTag: "Gdje se nalazimo",
    contactsTitle: "Posjetite Il Pescatore",
    phoneLabel: "Telefon",
    deliveryLabel: "Dostava"
  },
  en: {
    navAbout: "About Us",
    navMenu: "Menu",
    navReviews: "Reviews",
    navContacts: "Contact",
    callUs: "Call Us",
    orderGlovo: "Order on Glovo",
    reviewCount: "500+ reviews",
    heroTitle: "Sea, Flavor & Mediterranean Spirit",
    heroSubtitle: "Fresh seafood, authentic craft burgers, and an exclusive coastal vibe in the heart of Porto Montenegro.",
    viewMenu: "Explore Menu",
    addressLabel: "Address",
    hoursLabel: "Working Hours",
    hoursValue: "Mon - Sun: 09:00 - 00:30",
    hoursFull: "Monday - Sunday: 09:00 - 00:30",
    vibeLabel: "Atmosphere",
    vibeValue: "Relaxed Coastal Chic & 80s Sound",
    aboutTag: "Gastronomic Experience",
    aboutTitle: "Local Ingredients, Nautical Elegance",
    show1Title: "Fresh Sea Catch",
    show1Desc: "Grilled to perfection with fresh herbs and local olive oil.",
    show2Title: "Modern Ambience",
    show2Desc: "Minimalist interior with marina views and a vibrant atmosphere.",
    show3Title: "Seafood Burgers",
    show3Desc: "Signature black bun burgers with tuna, octopus, and prawns.",
    show4Title: "Premium Quality",
    show4Desc: "Handpicked first-class seafood delivered fresh daily.",
    menuTag: "Our Menu",
    menuTitle: "Gourmet Seafood & Continental Delights",
    reviewsTag: "Guest Reviews",
    reviewsTitle: "What Our Guests Say",
    reviewsBasedOn: "based on 500+ reviews",
    contactsTag: "Find Us",
    contactsTitle: "Visit Il Pescatore",
    phoneLabel: "Phone",
    deliveryLabel: "Delivery"
  },
  ru: {
    navAbout: "О нас",
    navMenu: "Меню",
    navReviews: "Отзывы",
    navContacts: "Контакты",
    callUs: "Позвонить нам",
    orderGlovo: "Заказать на Glovo",
    reviewCount: "500+ отзывов",
    heroTitle: "Море, вкус и средиземноморский дух",
    heroSubtitle: "Свежие морепродукты, фирменные крафтовые бургеры и атмосфера яхтенной марины в Porto Montenegro.",
    viewMenu: "Изучить Меню",
    addressLabel: "Адрес",
    hoursLabel: "Часы работы",
    hoursValue: "Пн - Вс: 09:00 - 00:30",
    hoursFull: "Понедельник - Воскресенье: 09:00 - 00:30",
    vibeLabel: "Атмосфера",
    vibeValue: "Relaxed Coastal Chic & 80s Sound",
    aboutTag: "Гастрономический Опыт",
    aboutTitle: "Локальные ингредиенты, морская элегантность",
    show1Title: "Свежий Морской Улов",
    show1Desc: "Приготовлено на гриле с пряными травами и домашним оливковым маслом.",
    show2Title: "Современный Интерьер",
    show2Desc: "Минималистичный дизайн с видом на марину и расслабленной атмосферой.",
    show3Title: "Морские Бургеры",
    show3Desc: "Уникальные рецепты в черной булочке со стейком тунца, осьминогом и креветками.",
    show4Title: "Высочайшее Качество",
    show4Desc: "Тщательно отобранные морепродукты первой категории каждый день.",
    menuTag: "Наше Меню",
    menuTitle: "Морские И Континентальные Деликатесы",
    reviewsTag: "Отзывы Гостей",
    reviewsTitle: "Что говорят наши посетители",
    reviewsBasedOn: "на основе 500+ отзывов",
    contactsTag: "Где мы",
    contactsTitle: "Посетите Il Pescatore",
    phoneLabel: "Телефон",
    deliveryLabel: "Доставка"
  }
};

const menuCategoriesData = [
  {
    id: "fish_grill",
    names: { sr: "🐟 Riba sa Roštilja", en: "🐟 Fish from Grill", ru: "🐟 Рыба на Гриле" },
    items: [
      {
        names: { sr: "Tuna Ctek", en: "Tuna Steak", ru: "Стейк из Тунца" },
        descs: { 
          sr: "Grilovana tuna, krompir salata sa crvenim lukom, limun", 
          en: "Grilled tuna, potato salad with red onion, lemon", 
          ru: "Тунец на гриле, картофельный салат с красным луком, лимон" 
        },
        weight: "250gr", price: "18,50€"
      },
      {
        names: { sr: "File Lososa", en: "Salmon Fillet", ru: "Филе Лосося" },
        descs: { 
          sr: "Grilovani file lososa, krompir salata sa crvenim lukom, limun", 
          en: "Grilled salmon fillet, potato salad with red onion, lemon", 
          ru: "Филе лосося на гриле, картофельный салат с красным луком, лимон" 
        },
        weight: "250gr", price: "18,50€"
      },
      {
        names: { sr: "Hobotnica", en: "Octopus", ru: "Осьминог" },
        descs: { 
          sr: "Grilovana hobotnica, krompir salata sa crvenim lukom, limun", 
          en: "Grilled octopus, potato salad with red onion, lemon", 
          ru: "Осьминог на гриле, картофельный салат с красным луком, лимон" 
        },
        weight: "250gr", price: "26,50€"
      },
      {
        names: { sr: "Ulov Dana", en: "Catch of the Day", ru: "Улов Дня" },
        descs: { 
          sr: "Svježa riba I kategorije, krompir salata sa crvenim lukom, limun", 
          en: "Fresh fish 1st category, potato salad with red onion, lemon", 
          ru: "Свежая рыба 1-й категории, картофельный салат с красным луком, лимон" 
        },
        weight: "300gr", price: "18,50€"
      }
    ]
  },
  {
    id: "seafood_burgers",
    names: { sr: "🍔 Morski Burgeri", en: "🍔 Seafood Burgers", ru: "🍔 Морские Бургеры" },
    items: [
      {
        names: { sr: "Pescatore Wasaby", en: "Pescatore Wasaby", ru: "Pescatore Wasaby" },
        descs: { 
          sr: "Crno pecivo, vasabi majonez, karamelizovani luk, ajsberg, rukola, tuna odrezak, paradajz, parmezan, balzamiko", 
          en: "Black burger bun, wasabi mayonnaise, caramelized onions, iceberg, arugula, tuna steak, tomato, parmesan, balsamic cream", 
          ru: "Черная булочка, васаби майонез, карамелизованный лук, айсберг, руккола, стейк тунца, томат, пармезан, бальзамик" 
        },
        weight: "280gr", price: "14,50€"
      },
      {
        names: { sr: "Tonno Jalapeno", en: "Tonno Jalapeno", ru: "Tonno Jalapeno" },
        descs: { 
          sr: "Crno pecivo, crveni i bijeli kupus, soja sos, tuna odrezak, parmezan, čips od luka, rukola, halapenjo sos", 
          en: "Black burger bun, red & white cabbage, soy sauce, tuna steak, parmesan, onion chips, arugula, jalapeno sauce", 
          ru: "Черная булочка, капуста, соевый соус, стейк тунца, пармезан, луковые чипсы, руккола, халапеньо соус" 
        },
        weight: "280gr", price: "14,50€"
      },
      {
        names: { sr: "Premium Tartufato", en: "Premium Tartufato", ru: "Premium Tartufato" },
        descs: { 
          sr: "Burger pecivo, soja sos, tuna odrezak, parmezan, paradajz, čips od luka, ajsberg, rukola, krema od tartufa", 
          en: "Burger bun, soy sauce, tuna steak, parmesan, tomato, onion chips, iceberg, arugula, truffle cream", 
          ru: "Булочка, соевый соус, стейк тунца, пармезан, томат, луковые чипсы, айсберг, руккола, трюфельный крем" 
        },
        weight: "280gr", price: "14,50€"
      },
      {
        names: { sr: "Salmon Mamma Mia", en: "Salmon Mamma Mia", ru: "Salmon Mamma Mia" },
        descs: { 
          sr: "Crno pecivo, gvakamole, ajsberg, karamelizovani luk, odrezak lososa, parmezan, paradajz, rukola, halapenjo sos", 
          en: "Black burger bun, guacamole cream, iceberg, caramelized onions, salmon steak, parmesan, tomato, arugula, jalapeno sauce", 
          ru: "Черная булочка, гуакамоле, айсберг, карамелизованный лук, стейк лосося, пармезан, томат, руккола, халапеньо" 
        },
        weight: "280gr", price: "14,50€"
      },
      {
        names: { sr: "Octopus Mamula", en: "Octopus Mamula", ru: "Octopus Mamula" },
        descs: { 
          sr: "Crno pecivo, gvakamole, pesto od sušenog paradajza, grilovana hobotnica, rukola, rikota, bosiljak, čips od luka", 
          en: "Black burger bun, guacamole cream, sun-dried tomato pesto, grilled octopus, arugula, sun-dried tomatoes, ricotta cheese, basil, onion chips", 
          ru: "Черная булочка, гуакамоле, песто из сушеных томатов, осьминог на гриле, руккола, рикотта, базилик, луковые чипсы" 
        },
        weight: "280gr", price: "16,50€"
      },
      {
        names: { sr: "Burger Gambori", en: "Burger Gambori", ru: "Burger Gambori" },
        descs: { 
          sr: "Burger pecivo, vasabi majonez, ajsberg, karamelizovani luk, rukola, grilovani gambori, paradajz, halapenjo sos", 
          en: "Burger bun, wasabi mayonnaise, iceberg, caramelized onions, arugula, grilled gambori, tomato, jalapeno sauce", 
          ru: "Булочка, васаби майонез, айсберг, карамелизованный лук, руккола, креветки на гриле, томат, халапеньо соус" 
        },
        weight: "280gr", price: "14,50€"
      },
      {
        names: { sr: "Calamari Cataro", en: "Calamari Cataro", ru: "Calamari Cataro" },
        descs: { 
          sr: "Burger pecivo, tartar sos, ajsberg, krastavac, paradajz, pržene lignje, majonez sa bijelim lukom, rukola", 
          en: "Burger bun, tartar sauce, iceberg, cucumber, tomato, fried squid, garlic mayonnaise, arugula", 
          ru: "Булочка, тар-тар, айсберг, огурец, томат, жареные кальмары, чесночный майонез, руккола" 
        },
        weight: "280gr", price: "14,50€"
      },
      {
        names: { sr: "Vegan Pescatore", en: "Vegan Pescatore", ru: "Vegan Pescatore" },
        descs: { 
          sr: "Burger pecivo, vasabi majonez, ajsberg, karamelizovani luk, rukola, veganski odrezak, paradajz", 
          en: "Burger bun, wasabi mayonnaise, iceberg, caramelized onions, arugula, vegan cutlet, tomato", 
          ru: "Булочка, васаби майонез, айсберг, карамелизованный лук, руккола, веганская котлета, томат" 
        },
        weight: "280gr", price: "13,00€"
      }
    ]
  },
  {
    id: "not_fish",
    names: { sr: "🥩 Nije Riba", en: "🥩 Not Fish", ru: "🥩 Не Рыба" },
    items: [
      {
        names: { sr: "Black Angus Beef Burger", en: "Black Angus Beef Burger", ru: "Black Angus Beef Burger" },
        descs: { 
          sr: "Burger pecivo, halapenjo sos, dižon senf, Black Angus meso, čedar sir, marinirani krastavac, paradajz, ajsberg, čips od luka", 
          en: "Burger bun, jalapeno sauce, dijon mustard, black angus meat, cheddar cheese, marinated cucumber, tomato, iceberg, onion chips", 
          ru: "Булочка, халапеньо соус, дижонская горчица, говядина Black Angus, чеддер, маринованный огурец, томат, луковые чипсы" 
        },
        weight: "280gr", price: "15,00€"
      },
      {
        names: { sr: "Surf & Turf Burger", en: "Surf & Turf Burger", ru: "Surf & Turf Burger" },
        descs: { 
          sr: "Burger pecivo, halapenjo sos, ajsberg, Black Angus meso, gambori, mladu luk, češnjak ajoli, dižon senf", 
          en: "Burger bun, jalapeno sauce, iceberg, black angus meat, gambori, spring onions, garlic aioli, dijon mustard", 
          ru: "Булочка, халапеньо, айсберг, говядина Black Angus, креветки, зеленый лук, чесночный айоли, дижонская горчица" 
        },
        weight: "280gr", price: "17,80€"
      },
      {
        names: { sr: "Straccetti di Manzo", en: "Straccetti di Manzo", ru: "Straccetti di Manzo" },
        descs: { 
          sr: "Trake bifteka, rukola, spanać, sušeni paradajz, masline, kapar, čeri paradajz, parmezan", 
          en: "Beef steak strips, arugula, baby spinach, sun-dried tomatoes, olives, capers, cherry tomatoes, parmesan", 
          ru: "Полоски говяжьего стейка, руккола, шпинат, вяленые томаты, оливки, каперсы, черри, пармезан" 
        },
        weight: "320gr", price: "18,50€"
      },
      {
        names: { sr: "Crispy Chili Julienne Beef Steak", en: "Crispy Chili Julienne Beef Steak", ru: "Crispy Chili Julienne Beef Steak" },
        descs: { 
          sr: "Trake bifteka, jaje, kukuruzno brašno, crveni luk, đumbir, češnjak, čili, soja sos, susam, basmati riža", 
          en: "Beef steak strips, egg, corn flour, red onion, spring onion, paprika, ginger, garlic, chili pepper, soy sauce, parsley, sesame, basmati rice", 
          ru: "Полоски стейка, яйцо, кукурузная мука, лук, имбирь, чеснок, чили, соевый соус, кунжут, рис басмати" 
        },
        weight: "320gr", price: "20,00€"
      }
    ]
  },
  {
    id: "snack_chicchetti",
    names: { sr: "🥂 Zalogaji & Chicchetti", en: "🥂 Snack & Chicchetti", ru: "🥂 Закуски & Chicchetti" },
    items: [
      {
        names: { sr: "Antipasti di Pesce", en: "Antipasti di Pesce", ru: "Antipasti di Pesce" },
        descs: { 
          sr: "Tartar od tune sa sušenim paradajzom, tartar od lososa sa vasabi kremom", 
          en: "Tuna tartare with sun-dried tomatoes, Salmon tartare with wasabi cream", 
          ru: "Тартар из тунца с вялеными томатами, тартар из лосося с васаби кремом" 
        },
        weight: "180gr", price: "11,80€"
      },
      {
        names: { sr: "Porodični Morski Antipasti", en: "Family Seafood Antipasti", ru: "Семейный Морской Антипасти" },
        descs: { 
          sr: "Hrsjave pržene lignje, girice, gambori u tempuri sa čilijem, marinirani inćuni, dagnje u sosu od paradajza i belog luka", 
          en: "Crispy fried squids, Sand smelts, Gambori tempura with chili, Marinated anchovies, Mussels in tomato and garlic sauce", 
          ru: "Хрустящие кальмары, корюшка/гирицы, креветки в темпуре с чили, маринованные анчоусы, мидии в томатно-чесночном соусе" 
        },
        weight: "600gr", price: "35,00€"
      },
      {
        names: { sr: "Začinjeni Modri Patlidžan u Soja Sosu", en: "Spicy Eggplant in Soy Sauce", ru: "Пряный Баклажан в Соевом Соусе" },
        descs: { 
          sr: "Hrskavi i blago dimljeni patlidžan, čili, češnjak, đumbir, soja sos, med, susam", 
          en: "Crispy and slightly smoked eggplant, corn flour, chili pepper, garlic, ginger, soy sauce, honey, sesame, parsley", 
          ru: "Хрустящий баклажан с дымком, чили, чеснок, имбирь, соевый соус, мёд, кунжут" 
        },
        weight: "200gr", price: "11,80€"
      },
      {
        names: { sr: "Masline i Sušeni Paradajz", en: "Olives and Dried Tomatoes", ru: "Оливки и Вяленые Томаты" },
        descs: { 
          sr: "Domaće punjene masline, sušeni paradajz, maslinovo ulje, peršun, češnjak", 
          en: "Local stuffed olives, dried tomatoes, olive oil, parsley, garlic", 
          ru: "Местные фаршированные оливки, вяленые томаты, оливковое масло, петрушка, чеснок" 
        },
        weight: "180gr", price: "6,80€"
      }
    ]
  },
  {
    id: "fish_chips",
    names: { sr: "🍟 Riba & Krompirići", en: "🍟 Fish & Chips", ru: "🍟 Рыба и Картофель" },
    items: [
      {
        names: { sr: "Sand Smelts Castel Nuovo", en: "Sand Smelts Castel Nuovo", ru: "Girice Castel Nuovo" },
        descs: { 
          sr: "Pržene girice, prženi krompirići, limun, peršun, sos", 
          en: "Deep-fried sand smelts, fried potatoes, lemon, parsley, sauce", 
          ru: "Хрустящая мелкая рыбка (гирицы), картофель фри, лимон, петрушка, соус" 
        },
        weight: "300gr", price: "9,50€"
      },
      {
        names: { sr: "Squids Teodo", en: "Squids Teodo", ru: "Squids Teodo" },
        descs: { 
          sr: "Pržene lignje, prženi krompirići, limun, peršun, sos", 
          en: "Deep-fried squids, fried potatoes, lemon, parsley, sauce", 
          ru: "Жареные кальмары, картофель фри, лимон, соус" 
        },
        weight: "300gr", price: "13,80€"
      },
      {
        names: { sr: "Prawns Perast", en: "Prawns Perast", ru: "Prawns Perast" },
        descs: { 
          sr: "Gambori u prezlama, prženi krompirići, limun, peršun, sos", 
          en: "Gambori in breadcrumbs, fried potatoes, lemon, parsley, sauce", 
          ru: "Креветки в панировке, картофель фри, лимон, соус" 
        },
        weight: "300gr", price: "13,80€"
      },
      {
        names: { sr: "Shark Stoliv", en: "Shark Stoliv", ru: "Shark Stoliv" },
        descs: { 
          sr: "Ajkula u tempuri, prženi krompirići, limun, peršun, sosevi", 
          en: "Tempura shark, fried potatoes, lemon, parsley, sauces", 
          ru: "Акула в темпуре, картофель фри, лимон, соусы" 
        },
        weight: "300gr", price: "13,00€"
      },
      {
        names: { sr: "Pescatore Krompirići", en: "Pescatore Potatoes", ru: "Картофель Pescatore" },
        descs: { 
          sr: "Prženi krompir, sirni sos, čips od luka, halapenjo sos", 
          en: "Fried potatoes, cheese sauce, onion chips, jalapeno sauce", 
          ru: "Картофель фри, сырный соус, луковые чипсы, халапеньо" 
        },
        weight: "220gr", price: "4,50€"
      },
      {
        names: { sr: "Tartuf Krompirići", en: "Truffle Potatoes", ru: "Трюфельный Картофель" },
        descs: { 
          sr: "Prženi krompir, ulje od tartufa, parmezan", 
          en: "Fried potatoes, truffle oil, parmesan", 
          ru: "Картофель фри, трюфельное масло, пармезан" 
        },
        weight: "220gr", price: "4,50€"
      }
    ]
  },
  {
    id: "oriz_risotto_pasta",
    names: { sr: "🍝 Rižoto, Pasta & Oriz", en: "🍝 Risotto, Pasta & Rice", ru: "🍝 Ризотто, Паста & Рис" },
    items: [
      {
        names: { sr: "Crni Rižoto", en: "Black Risotto", ru: "Черный Ризотто" },
        descs: { 
          sr: "Sa hobotnicom i gamborima pripremljen na tradicionalni bokeljski način", 
          en: "With octopus and gambori prepared in the traditional Boka way", 
          ru: "С осьминогом и креветками по традиционному бока-которскому рецепту" 
        },
        weight: "250gr", price: "15,80€"
      },
      {
        names: { sr: "Crveni Rižoto", en: "Red Risotto", ru: "Красный Ризотто" },
        descs: { 
          sr: "Sa dagnjama u domaćem sosu od paradajza i bosiljka", 
          en: "With mussels prepared in homemade tomato and basil sauce", 
          ru: "С мидиями в домашнем томатно-базиликовом соусе" 
        },
        weight: "250gr", price: "14,80€"
      },
      {
        names: { sr: "Aglio e Olio sa Dagnjama", en: "Aglio e Olio with Mussels", ru: "Aglio e Olio с Мидиями" },
        descs: { 
          sr: "Špageti sa dagnjama, belim lukom i maslinovim uljem", 
          en: "Spaghetti with mussels, garlic and olive oil", 
          ru: "Спагетти с мидиями, чесноком и оливковым маслом" 
        },
        weight: "250gr", price: "14,50€"
      },
      {
        names: { sr: "Pasta sa Tikvicama i Gamborima", en: "Pasta with Zucchini and Shrimps", ru: "Паста с Цукини и Креветками" },
        descs: { 
          sr: "U laganom kremu od ostriga i gorganzola sira", 
          en: "In a light oyster and gorgonzola cheese cream", 
          ru: "В легком соусе из устричного крема и горгонзолы" 
        },
        weight: "250gr", price: "16,50€"
      },
      {
        names: { sr: "Oriz Ankora", en: "Oriz Ankora", ru: "Рис Ankora" },
        descs: { 
          sr: "Tuna odrezak, pržena riža, susamovo ulje, soja sos, marinirani đumbir, grilovane tikvice, svježi krastavac", 
          en: "Tuna steak, fried rice, sesame oil, soy sauce, marinated ginger, grilled zucchini, fresh cucumber, sesame", 
          ru: "Стейк тунца, жареный рис, кунжутное масло, соевый соус, имбирь, цукини, огурец" 
        },
        weight: "280gr", price: "15,50€"
      },
      {
        names: { sr: "Oriz Jadran", en: "Oriz Jadran", ru: "Рис Jadran" },
        descs: { 
          sr: "Odrezak lososa, pržena riža, kupus, čeri paradajz, marinirani đumbir, balzamiko", 
          en: "Salmon steak, fried rice, red and white cabbage, cherry tomatoes, marinated ginger, balsamic cream", 
          ru: "Стейк лосося, жареный рис, капуста, черри, маринованный имбирь, бальзамик" 
        },
        weight: "280gr", price: "15,50€"
      }
    ]
  },
  {
    id: "salads",
    names: { sr: "🥗 Salate", en: "🥗 Salads", ru: "🥗 Салаты" },
    items: [
      {
        names: { sr: "Salata sa Hobotnicom", en: "Octopus Salad", ru: "Салат с Осьминогом" },
        descs: { 
          sr: "Hobotnica, rukola, luk, krompir, paradajz, bosiljak, maslinovo ulje, limun", 
          en: "Octopus, arugula, onion, potato, tomato, basil, olive oil, lemon juice", 
          ru: "Осьминог, руккола, лук, картофель, томат, базилик, оливковое масло, лимон" 
        },
        weight: "250gr", price: "16,80€"
      },
      {
        names: { sr: "Salata sa Tunom", en: "Tuna Salad", ru: "Салат с Тунцом" },
        descs: { 
          sr: "Tuna taljata, ajsberg, rukola, kupus, čeri paradajz, maslinovo ulje, balzamiko", 
          en: "Tuna steak tagliata, iceberg, arugula, red and white cabbage, cherry tomatoes, olive oil, lemon juice, balsamic cream", 
          ru: "Тальята из тунца, айсберг, руккола, капуста, черри, оливковое масло, лимон" 
        },
        weight: "250gr", price: "14,50€"
      },
      {
        names: { sr: "Salata sa Gamborima", en: "Gambori Salad", ru: "Салат с Креветками" },
        descs: { 
          sr: "Gambori, ajsberg, rukola, čeri, dresing od meda, kapar, masline, hrskavi luk", 
          en: "Gambori, iceberg, arugula, cherry tomatoes, honey dressing, capers, black olives, crispy onions", 
          ru: "Креветки, айсберг, руккола, черри, медовый дрессинг, каперсы, оливки, луковые чипсы" 
        },
        weight: "250gr", price: "14,50€"
      },
      {
        names: { sr: "Grčka Salata", en: "Greek Salad", ru: "Греческий Салат" },
        descs: { 
          sr: "Krastavac, paradajz, paprika, luk, masline, feta sir, origano, maslinovo ulje", 
          en: "Cucumber, tomato, pepper, onion, olives, feta cheese, oregano, olive oil", 
          ru: "Огурец, томат, перец, лук, оливки, сыр фета, орегано, оливковое масло" 
        },
        weight: "250gr", price: "9,00€"
      }
    ]
  },
  {
    id: "desserts",
    names: { sr: "🍰 Deserti i Palačinke", en: "🍰 Desserts & Pancakes", ru: "🍰 Десерты и Блины" },
    items: [
      {
        names: { sr: "Kotorska Krempita", en: "Kotor Krempita", ru: "Которская Кремпита" },
        descs: { 
          sr: "Tradicionalna kremasta torta", 
          en: "Traditional local vanilla cream cake", 
          ru: "Традиционный кремовый ванильный десерт Котора" 
        },
        weight: "200gr", price: "5,50€"
      },
      {
        names: { sr: "Kotorska Krempita sa Jagodama", en: "Kotor Krempita with Strawberries", ru: "Которская Кремпита с Клубникой" },
        descs: { 
          sr: "Tradicionalna krempita sa svežim jagodama", 
          en: "Traditional krempita served with fresh strawberries", 
          ru: "Традиционная кремпита со свежей клубникой" 
        },
        weight: "200gr", price: "6,00€"
      },
      {
        names: { sr: "Tiramisu", en: "Tiramisu", ru: "Тирамису" },
        descs: { 
          sr: "Klasičan italijanski desert sa kafom", 
          en: "Classic Italian coffee dessert", 
          ru: "Классический итальянский десерт с кофе" 
        },
        weight: "220gr", price: "6,50€"
      },
      {
        names: { sr: "Palačinke sa Pistaćima i Čokoladom", en: "Pistachio & Chocolate Pancakes", ru: "Блины с Фисташкой и Шоколадом" },
        descs: { 
          sr: "Domaće palačinke sa kremom od pistaća i čokoladom", 
          en: "Homemade pancakes with pistachio cream and chocolate", 
          ru: "Домашние блинчики с фисташковым кремом и шоколадом" 
        },
        weight: "170gr", price: "4,50€"
      },
      {
        names: { sr: "Sorbe Limun i Nana", en: "Lemon & Mint Sorbet", ru: "Сорбет Лимон и Мята" },
        descs: { 
          sr: "Osvežavajući voćni sorbe", 
          en: "Refreshing citrus mint sorbet", 
          ru: "Освежающий цитрусовый сорбет с мятой" 
        },
        weight: "70gr", price: "4,00€"
      }
    ]
  },
  {
    id: "cocktails_drinks",
    names: { sr: "🍸 Kokteli i Pića", en: "🍸 Cocktails & Drinks", ru: "🍸 Коктейли и Напитки" },
    items: [
      {
        names: { sr: "Aperol Spritz", en: "Aperol Spritz", ru: "Aperol Spritz" },
        descs: { 
          sr: "Aperol, pjenušavo vino, kisjela voda", 
          en: "Aperol, prosecco, sparkling water", 
          ru: "Апероль, игристое вино, газированная вода" 
        },
        weight: "200ml", price: "9,00€"
      },
      {
        names: { sr: "Limoncello Spritz", en: "Limoncello Spritz", ru: "Limoncello Spritz" },
        descs: { 
          sr: "Limoncello, pjenušavo vino, kisjela voda", 
          en: "Limoncello, prosecco, sparkling water", 
          ru: "Лимончелло, игристое вино, газированная вода" 
        },
        weight: "200ml", price: "9,00€"
      },
      {
        names: { sr: "Espresso Martini", en: "Espresso Martini", ru: "Espresso Martini" },
        descs: { 
          sr: "Vodka, liker od kafe, espreso, smeđi šećer", 
          en: "Vodka, coffee liqueur, espresso, brown sugar", 
          ru: "Водка, кофейный ликер, эспрессо, тростниковый сахар" 
        },
        weight: "200ml", price: "11,00€"
      },
      {
        names: { sr: "Rustico Prosecco (Nino Franco)", en: "Rustico Prosecco (Glass)", ru: "Rustico Prosecco (Бокал)" },
        descs: { 
          sr: "Pjenušavo vino na čašu, Italija", 
          en: "Sparkling wine by the glass, Italy", 
          ru: "Игристое вино по бокалам, Италия" 
        },
        weight: "150ml", price: "9,00€"
      },
      {
        names: { sr: "Malvazija Medea (Istra)", en: "Malvazija Medea (Glass)", ru: "Malvazija Medea (Бокал)" },
        descs: { 
          sr: "Belo vino na čašu, Hrvatska", 
          en: "White wine by the glass, Croatia", 
          ru: "Белое вино по бокалам, Хорватия" 
        },
        weight: "150ml", price: "8,00€"
      },
      {
        names: { sr: "Somersby Cider", en: "Somersby Cider", ru: "Сидр Somersby" },
        descs: { 
          sr: "Jabuka, Kruška, Borovnica, Mango", 
          en: "Apple, Pear, Blueberry, Mango", 
          ru: "Яблоко, Груша, Черника, Манго" 
        },
        weight: "0.25l", price: "5,00€"
      }
    ]
  }
];

const reviewsData = [
  {
    author: "Sagnak Doker",
    rating: 5,
    texts: {
      sr: "Odličan riblji restoran u Porto Montenegru. Morski plodovi su bili sjajni, ali ono što me oduševilo je usluga. Konobari su izuzetno ljubazni i iskreni. Svakako vredi posetiti!",
      en: "Nice fish restaurant in Porto Montenegro. The seafood was very good, but what really stood out was the service. The waiters were incredibly sincere and friendly, making the whole experience highly enjoyable.",
      ru: "Отличный рыбный ресторан в Porto Montenegro. Морепродукты были великолепны, но особенно порадовало обслуживание. Официанты невероятно искренние и дружелюбные."
    }
  },
  {
    author: "Dee Roberts",
    rating: 5,
    texts: {
      sr: "Definitivno najbolja usluga u Crnoj Gori! Hrana je bila fantastična i vrlo razumne cijene s obzirom na ekskluzivnu lokaciju u marini. Osoblje je pun pogodak!",
      en: "This place hands down has the best service in Montenegro! The food was fantastic and reasonable value considering its location in the expensive marina. Outstanding experience!",
      ru: "Без сомнений, лучшая сервисная команда в Черногории! Еда была фантастической, а цены вполне разумными для такой роскошной марины."
    }
  },
  {
    author: "Valentina Radulovic",
    rating: 5,
    texts: {
      sr: "Savršeno iskustvo! Predivan ambijent. Toplo preporučujem pastu sa škampima i tikvicama — skuvana do savršenstva. Konobar Toni je bio fantastičan sa preporukama!",
      en: "Perfect experience! Located in a scenic part of Porto Montenegro. I highly recommend the shrimp and zucchini pasta; it was cooked to perfection. Waiter Toni gave us excellent recommendations!",
      ru: "Идеальный вечер! Красивое место, прекрасная атмосфера. Настоятельно рекомендую пасту с креветками и цукини. Официант Тони сделал наш вечер незабываемым!"
    }
  },
  {
    author: "Amiel Barrimond",
    rating: 5,
    texts: {
      sr: "Il Pescatore... kakav dragulj! Čim uđete, dočeka vas sjajan muzički izbor 80-ih. Brzina usluge je nevjerovatna, hrana ukusna i obimna. Vasabi majonez zaslužuje svoj klub obožavalaca!",
      en: "Il Pescatore... what a gem. The moment you walk in, you’re hit with an awesome 80s soundtrack. Service is lightning fast and the food is TASTY! The wasabi mayonnaise deserves its own fan club.",
      ru: "Il Pescatore... настоящая жемчужина! Отличная музыка 80-х, молниеносный сервис и невероятно вкусная еда. Васаби майонез заслуживает отдельной похвалы!"
    }
  }
];

// STATE
let currentLang = 'sr';
let currentCategory = 'fish_grill';

// DOM INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
  setupLanguageSwitcher();
  setupMobileMenu();
  renderCategories();
  renderMenuItems();
  renderReviews();
  setYear();
});

function setYear() {
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
}

function setupLanguageSwitcher() {
  const buttons = document.querySelectorAll('.lang-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentLang = btn.getAttribute('data-lang');
      updatePageLanguage();
    });
  });
}

function updatePageLanguage() {
  // Static elements
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[currentLang] && translations[currentLang][key]) {
      el.textContent = translations[currentLang][key];
    }
  });

  // Dynamic elements
  renderCategories();
  renderMenuItems();
  renderReviews();
}

function setupMobileMenu() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const navOverlay = document.getElementById('mobileNav');
  const links = document.querySelectorAll('.mobile-nav-link');

  if (toggleBtn && navOverlay) {
    toggleBtn.addEventListener('click', () => {
      navOverlay.classList.toggle('open');
    });

    links.forEach(l => {
      l.addEventListener('click', () => {
        navOverlay.classList.remove('open');
      });
    });
  }
}

function renderCategories() {
  const tabsContainer = document.getElementById('menuTabs');
  if (!tabsContainer) return;

  tabsContainer.innerHTML = '';
  menuCategoriesData.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = `menu-cat-btn ${cat.id === currentCategory ? 'active' : ''}`;
    btn.textContent = cat.names[currentLang] || cat.names.sr;
    btn.addEventListener('click', () => {
      currentCategory = cat.id;
      renderCategories();
      renderMenuItems();
    });
    tabsContainer.appendChild(btn);
  });
}

function renderMenuItems() {
  const container = document.getElementById('menuItemsContainer');
  if (!container) return;

  const activeCategoryObj = menuCategoriesData.find(c => c.id === currentCategory);
  if (!activeCategoryObj) return;

  container.innerHTML = '';

  activeCategoryObj.items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'menu-item-card';

    const title = item.names[currentLang] || item.names.sr;
    const desc = item.descs[currentLang] || item.descs.sr;

    card.innerHTML = `
      <div>
        <div class="menu-item-header">
          <h3 class="menu-item-title">${title}</h3>
          <span class="menu-item-price">${item.price}</span>
        </div>
        <p class="menu-item-desc">${desc}</p>
      </div>
      <div class="menu-item-footer">
        <span>Porcija / Portion</span>
        <strong>${item.weight}</strong>
      </div>
    `;

    container.appendChild(card);
  });
}

function renderReviews() {
  const container = document.getElementById('reviewsContainer');
  if (!container) return;

  container.innerHTML = '';

  reviewsData.forEach(rev => {
    const card = document.createElement('div');
    card.className = 'review-card';

    const text = rev.texts[currentLang] || rev.texts.sr;

    card.innerHTML = `
      <div>
        <div class="review-author">
          <span class="review-author-name">${rev.author}</span>
          <span class="review-stars">★★★★★</span>
        </div>
        <p class="review-text">"${text}"</p>
      </div>
    `;

    container.appendChild(card);
  });
}