export type DishId =
  | 'stripsy-semgi'
  | 'ikra-gorbushi'
  | 'kotlety-gorbusha'
  | 'gyoza'
  | 'fish-cake'
  | 'file-mintaya'
  | 'seld-matias'
  | 'moyva';

export type ProductCategory = 'fish_caviar' | 'fish_craft';
export type CookMethod = 'boil' | 'steam' | 'skillet' | 'hearth' | 'kazan' | 'board';
export type StageKey = 'pack' | 'cook' | 'plated';

export interface RecipeStep {
  stepNumber: number;
  stage: StageKey;
  title: string;
  instruction: string;
  tempBadge: string;
  calloutLabel: string;
  calloutSub: string;
  calloutAnchor: 'pack' | 'cookware' | 'food' | 'garnish' | 'plate';
}

export interface DishRecipe {
  servings: string;
  difficulty: string;
  ingredients: string[];
  chefTip: string;
  steps: [RecipeStep, RecipeStep, RecipeStep, RecipeStep];
}

export interface DishProduct {
  id: DishId;
  category: ProductCategory;
  name: string;
  shortName: string;
  kzName: string;
  price: number;
  weight: string;
  piecesNote: string;
  cookTime: string;
  cookTemp: string;
  cookMethod: CookMethod;
  cookMethodLabel: string;
  tagline: string;
  composition: string;
  image: string;
  pouchColorHex: string;
  pouchAccentHex: string;
  pouchWindowBgHex: string;
  foodMeshName: string;
  plateMeshName: 'Plate_Bowl' | 'Plate_Flat' | 'Plate_Board';
  pieceCount: number;
  pieceScale?: number;
  garnishType:
    | 'butter_dill'
    | 'herb_pepper'
    | 'berries_honey'
    | 'onion_butter'
    | 'sesame_steam'
    | 'broth_herb'
    | 'sorpa_onion';
  recipe: DishRecipe;
}

export interface StoreHighlight {
  id: string;
  tag: string;
  title: string;
  summary: string;
  ctaLabel: string;
}

export const SHOP_INFO = {
  brandName: 'И РЫБА И МЯСО',
  taglineKz: 'Уральск · Курмангазы, 208',
  handle: '@iribaimyasouralsk',
  followers: '9 600+',
  productsCount: '45+ видов',
  founders: 'Семейный маркет рыбы и деликатесов «И Рыба И Мясо»',
  legalSeller: 'Магазин «И Рыба И Мясо» · Уральск (Орал)',
  city: 'Уральск',
  address: 'г. Уральск, ул. Курмангазы, 208 (вход с ул. Привокзальная, 100 м от ЖД Вокзала)',
  postalCode: '090000',
  lat: 51.226835,
  lng: 51.370857,
  hours: 'Ежедневно без выходных: 10:00–17:00',
  halalBadge: 'Заказ без предоплаты · Опт от 2 кг',
  freeDeliveryNote: 'Заказ в Direct и WhatsApp без предоплаты',
  paymentNote: 'Скидки от 2 кг и на мелкий опт от 4 тушек',
  loyaltyNote: 'Выгодные цены от 2 кг · Свежие поставки 2 раза в неделю',
  sisterShop: {
    name: 'Море продуктов · Астана',
    handle: '@more_produktovastana',
    url: 'https://tagiriskaliev18-hash.github.io/more-produktov-astana/',
  },
  phones: {
    orders: { display: '+7 (701) 757-82-68', raw: '77017578268', label: 'Заказы без предоплаты' },
  },
  links: {
    instagram: 'https://www.instagram.com/iribaimyasouralsk',
    whatsapp: 'https://wa.me/77017578268',
    twoGis: 'https://2gis.kz/oral/geo/70030076177541373',
    yandexMaps: 'https://yandex.kz/maps/?pt=51.370857,51.226835&z=17&l=map',
  },
} as const;

export const DISHES: DishProduct[] = [
  {
    id: 'stripsy-semgi',
    category: 'fish_caviar',
    name: 'Стрипсы и мясо сёмги',
    shortName: 'Стрипсы сёмги',
    kzName: 'Албырт тілімдері · 5 130 ₸/кг',
    price: 5130,
    weight: '1 кг',
    piecesNote: 'Без костей · филе',
    cookTime: '7 мин',
    cookTemp: '190 °C',
    cookMethod: 'skillet',
    cookMethodLabel: 'Обжарка на сковороде',
    tagline: 'Сочные нежные полоски чистой сёмги — идеальны для сковороды, запекания и сливочной пасты.',
    composition: 'Филе сёмги атлантической свежемороженой без шкуры и костей',
    image: '/images/stripsy-semgi.jpg',
    pouchColorHex: '#C82829',
    pouchAccentHex: '#117A82',
    pouchWindowBgHex: '#FFFFFF',
    foodMeshName: 'Seafood_SalmonFillet',
    plateMeshName: 'Plate_Board',
    pieceCount: 5,
    garnishType: 'herb_pepper',
    recipe: {
      servings: '4–5 порций',
      difficulty: 'Быстро · 7 мин',
      ingredients: [
        'Стрипсы сёмги «И Рыба И Мясо» — 500–1000 г',
        'Сливочное масло — 25 г, 1 зубчик чеснока',
        'Свежая зелень и лимон',
      ],
      chefTip:
        'Выкладывайте стрипсы на сильно разогретую сковороду со сливочным маслом на 2–3 минуты с каждой стороны — снаружи румяная корочка, внутри нежнейшее мясо.',
      steps: [
        {
          stepNumber: 1,
          stage: 'pack',
          title: 'Достаём охлаждённые стрипсы сёмги',
          instruction: 'Открываем упаковку чистейших порционных ломтиков без единой косточки.',
          tempBadge: '1 кг · 5 130 ₸',
          calloutLabel: 'Стрипсы сёмги 5 130 ₸/кг',
          calloutSub: '100% чистое нежное филе',
          calloutAnchor: 'pack',
        },
        {
          stepNumber: 2,
          stage: 'cook',
          title: 'Обжариваем на сливочном масле',
          instruction: 'Кладём ломтики на разогретую сковороду до нежного карамельного аромата.',
          tempBadge: '190 °C · Сковорода',
          calloutLabel: 'Румяная глазурь',
          calloutSub: 'По 3 минуты с каждой стороны',
          calloutAnchor: 'cookware',
        },
        {
          stepNumber: 3,
          stage: 'cook',
          title: 'Доводим со специями до сочности',
          instruction: 'Перчим белым или чёрным перцем и сбрызгиваем лимонным соком.',
          tempBadge: '7 мин · Сочное филе',
          calloutLabel: 'Мраморная сёмга',
          calloutSub: 'Тает во рту за 7 минут',
          calloutAnchor: 'food',
        },
        {
          stepNumber: 4,
          stage: 'plated',
          title: 'Подаём на дубовой доске со свежим укропом',
          instruction: 'Выкладываем горячие стрипсы горкой, украшаем укропом и подаём с печёными овощами.',
          tempBadge: 'Подача · Горячим',
          calloutLabel: 'Укроп и перец',
          calloutSub: 'Без костей — любят и дети',
          calloutAnchor: 'garnish',
        },
      ],
    },
  },
  {
    id: 'ikra-gorbushi',
    category: 'fish_caviar',
    name: 'Икра горбуши зернистая',
    shortName: 'Икра горбуши',
    kzName: 'Горбуша уылдырығы · 9 700 ₸',
    price: 9700,
    weight: '100 г',
    piecesNote: 'Отборная малосольная',
    cookTime: '3 мин',
    cookTemp: 'Охлажд.',
    cookMethod: 'board',
    cookMethodLabel: 'Холодная сервировка',
    tagline: 'Нежнейшая икра горбуши малосольного посола — без консервантов и лишней жидкости.',
    composition: 'Икра горбуши дальневосточной отборная, соль пищевая',
    image: '/images/ikra-gorbushi.jpg',
    pouchColorHex: '#B61D22',
    pouchAccentHex: '#F0B642',
    pouchWindowBgHex: '#FFF6E8',
    foodMeshName: 'Seafood_Caviar',
    plateMeshName: 'Plate_Flat',
    pieceCount: 5,
    garnishType: 'butter_dill',
    recipe: {
      servings: '5–8 канапе',
      difficulty: 'Фуршет · 3 мин',
      ingredients: [
        'Икра горбуши «И Рыба И Мясо» — 100 г',
        'Тёплые тосты бриошь — 5 шт.',
        'Масло сливочное и свежий укроп',
      ],
      chefTip:
        'Перед подачей смажьте горячие ломтики багета сливочным маслом, остудите 1 минуту и сверху выложите горку икры — идеальный баланс вкуса.',
      steps: [
        {
          stepNumber: 1,
          stage: 'pack',
          title: 'Открываем баночку свежей икры горбуши',
          instruction: 'Ровные яркие икринки с насыщенным морским вкусом без горечи.',
          tempBadge: '100 г · 9 700 ₸',
          calloutLabel: 'Икра горбуши 9 700 ₸',
          calloutSub: 'Прямой привоз в Уральск',
          calloutAnchor: 'pack',
        },
        {
          stepNumber: 2,
          stage: 'cook',
          title: 'Подготавливаем хрустящие гренки с маслом',
          instruction: 'Наносим мягкое сливочное масло на подрумяненные кружочки бриоши.',
          tempBadge: 'Тосты бриошь · Масло',
          calloutLabel: 'Сливочная основа',
          calloutSub: 'Подчёркивает нежность икры',
          calloutAnchor: 'cookware',
        },
        {
          stepNumber: 3,
          stage: 'cook',
          title: 'Накладываем щедрую горку янтарной икры',
          instruction: 'Аккуратно раскладываем икру, сохраняя форму и глянец каждой икринки.',
          tempBadge: 'Малосольный посол · Хит',
          calloutLabel: 'Зернистая икра горбуши',
          calloutSub: 'Без консервантов и горечи',
          calloutAnchor: 'food',
        },
        {
          stepNumber: 4,
          stage: 'plated',
          title: 'Украшаем укропом и подаём к празднику',
          instruction: 'Выкладываем на светлую тарелку со свежим укропом прямо перед подачей.',
          tempBadge: 'Подача · Охлаждённой',
          calloutLabel: 'Свежий укроп',
          calloutSub: 'К завтраку и праздничному столу',
          calloutAnchor: 'garnish',
        },
      ],
    },
  },
  {
    id: 'kotlety-gorbusha',
    category: 'fish_craft',
    name: 'Котлеты из 100% филе горбуши',
    shortName: 'Котлеты горбуша',
    kzName: 'Горбуша филе котлеттері',
    price: 3800,
    weight: '1 кг',
    piecesNote: '100% филе в кляре',
    cookTime: '12 мин',
    cookTemp: '185 °C',
    cookMethod: 'skillet',
    cookMethodLabel: 'Жарка без разморозки',
    tagline: 'Сочные рыбные котлеты из чистого рубленого филе горбуши в воздушной хрустящей корочке.',
    composition: 'Филе горбуши 100%, лук репчатый, хрустящий кляр, специи',
    image: '/images/kotlety-gorbusha.jpg',
    pouchColorHex: '#D85A28',
    pouchAccentHex: '#117A82',
    pouchWindowBgHex: '#FFFFFF',
    foodMeshName: 'Seafood_Cutlet',
    plateMeshName: 'Plate_Flat',
    pieceCount: 6,
    garnishType: 'butter_dill',
    recipe: {
      servings: '3–4 ужина',
      difficulty: 'Легко · 12 мин',
      ingredients: [
        'Котлеты из горбуши «И Рыба И Мясо» — 6 шт.',
        'Масло для обжарки — 2 ст. л.',
        'Укроп, долька лимона и тартар или сметана',
      ],
      chefTip:
        'Жарьте замороженные котлеты сначала по 4 минуты до румянца, а потом убавьте огонь и накройте крышкой на 3 минуты — они станут невероятно сочными.',
      steps: [
        {
          stepNumber: 1,
          stage: 'pack',
          title: 'Достаём котлеты из 100% филе горбуши',
          instruction: 'Ровные порционные котлеты в золотистой хрустящей панировке.',
          tempBadge: '−18 °C · Без разморозки',
          calloutLabel: '100% филе горбуши',
          calloutSub: 'Никаких лишних добавок',
          calloutAnchor: 'pack',
        },
        {
          stepNumber: 2,
          stage: 'cook',
          title: 'Выкладываем на горячую сковороду',
          instruction: 'Разогреваем масло на среднем огне и обжариваем котлеты до плотной корочки.',
          tempBadge: '185 °C · Золотистая панировка',
          calloutLabel: 'Хрустящий кляр',
          calloutSub: 'Не разваливаются при жарке',
          calloutAnchor: 'cookware',
        },
        {
          stepNumber: 3,
          stage: 'cook',
          title: 'Переворачиваем и доводим до хруста',
          instruction: 'Переворачиваем лопаткой и жарим ещё 5–6 минут до аппетитного янтарного цвета.',
          tempBadge: '12 мин · Средний жар',
          calloutLabel: 'Румяный кляр',
          calloutSub: 'Сочное филе внутри',
          calloutAnchor: 'food',
        },
        {
          stepNumber: 4,
          stage: 'plated',
          title: 'Подаём с маслом, укропом и лимоном',
          instruction: 'Раскладываем горячие котлеты на тарелку и добавляем свежий укроп.',
          tempBadge: 'Подача · Горячими',
          calloutLabel: 'Свежий укроп',
          calloutSub: 'Вкусно с картофельным пюре',
          calloutAnchor: 'garnish',
        },
      ],
    },
  },
  {
    id: 'gyoza',
    category: 'fish_craft',
    name: 'Гёдза с горбушей и кальмаром',
    shortName: 'Гёдза с рыбой',
    kzName: 'Азия гёдзалары · 12 дана',
    price: 1700,
    weight: '360 г',
    piecesNote: '12 шт (горбуша / кимчи)',
    cookTime: '7 мин',
    cookTemp: '190 °C',
    cookMethod: 'skillet',
    cookMethodLabel: 'Жарка-выпаривание в сковороде',
    tagline: 'Японские полумесяцы в ультратонком тесте — снизу хрустящая корочка, сверху нежный пар.',
    composition: 'Горбуша / кальмар с пикантной кимчи, имбирь, тонкое пшеничное тесто',
    image: '/images/gyoza.jpg',
    pouchColorHex: '#1A2228',
    pouchAccentHex: '#C82829',
    pouchWindowBgHex: '#FFFFFF',
    foodMeshName: 'Seafood_Gyoza',
    plateMeshName: 'Plate_Flat',
    pieceCount: 7,
    garnishType: 'herb_pepper',
    recipe: {
      servings: '2–3 порции (12 шт.)',
      difficulty: 'Ресторан дома · 7 мин',
      ingredients: [
        'Гёдза «И Рыба И Мясо» — 1 пачка (12 шт.)',
        'Вода — 60 мл, кунжутное/растительное масло — 1 ст. л.',
        'Зелёный лук, соевый соус для макания',
      ],
      chefTip:
        'Главный секрет гёдза: обжарьте донышки 2 минуты на масле, плесните 60 мл воды и сразу накройте крышкой на 4 минуты — тесто получится хрустящим снизу и шелковистым сверху.',
      steps: [
        {
          stepNumber: 1,
          stage: 'pack',
          title: 'Достаём замороженные гёдза (12 шт.)',
          instruction: 'Открываем пачку с ажурно защипанными гёдза (с горбушей или кальмаром и кимчи).',
          tempBadge: '12 шт · 1 700 ₸',
          calloutLabel: 'Гёдза «И Рыба И Мясо»',
          calloutSub: 'Горбуша или кальмар с кимчи',
          calloutAnchor: 'pack',
        },
        {
          stepNumber: 2,
          stage: 'cook',
          title: 'Обжариваем до хрустящего донышка',
          instruction: 'Выкладываем гёдза плоской стороной на сковороду с горячим маслом на 2 минуты.',
          tempBadge: '190 °C · Хрустящий низ',
          calloutLabel: 'Аппетитная корочка',
          calloutSub: 'Быстрая азиатская техника',
          calloutAnchor: 'cookware',
        },
        {
          stepNumber: 3,
          stage: 'cook',
          title: 'Пропариваем под крышкой 4 минуты',
          instruction: 'Доливаем немного воды и выпариваем — начинка становится сочной и ароматной.',
          tempBadge: '7 мин · С паром',
          calloutLabel: 'Идеальные защипы гёдза',
          calloutSub: 'Тончайшее азиатское тесто',
          calloutAnchor: 'food',
        },
        {
          stepNumber: 4,
          stage: 'plated',
          title: 'Подаём с зелёным луком и соевым соусом',
          instruction: 'Выкладываем 7 румяных гёдза на блюдо и украшаем свежими колечками лука.',
          tempBadge: 'Подача · С соевым соусом',
          calloutLabel: 'Зелёный лук и соус',
          calloutSub: 'Готово за 7 минут!',
          calloutAnchor: 'garnish',
        },
      ],
    },
  },
  {
    id: 'fish-cake',
    category: 'fish_craft',
    name: 'Фиш-кейк с рыбой, брокколи и сыром',
    shortName: 'Фиш-кейк',
    kzName: 'Ірімшік пен брокколи қосылған фиш-кейк',
    price: 3600,
    weight: '1 кг',
    piecesNote: 'Хит для детей и ЗОЖ',
    cookTime: '14 мин',
    cookTemp: '195 °C',
    cookMethod: 'hearth',
    cookMethodLabel: 'Духовка или аэрогриль',
    tagline: 'Нежное белое рыбное филе, брокколи и тянущийся сыр внутри золотистой хрустящей крошки.',
    composition: 'Филе минтая и горбуши, брокколи, сыр моцарелла/чеддер, панировка панко',
    image: '/images/fish-cake.jpg',
    pouchColorHex: '#117A82',
    pouchAccentHex: '#F0B642',
    pouchWindowBgHex: '#FFFFFF',
    foodMeshName: 'Seafood_Cutlet',
    plateMeshName: 'Plate_Board',
    pieceCount: 5,
    garnishType: 'butter_dill',
    recipe: {
      servings: '4–5 порций',
      difficulty: 'В духовке · 14 мин',
      ingredients: [
        'Фиш-кейки «И Рыба И Мясо» — 5–6 шт.',
        'Пергамент или аэрогриль (масло не требуется)',
        'Сметанно-укропный дип для подачи',
      ],
      chefTip:
        'Запекайте фиш-кейки в аэрогриле при 195 °C всего 12 минут без капли лишнего масла — внутри расплавится нежный сыр!',
      steps: [
        {
          stepNumber: 1,
          stage: 'pack',
          title: 'Достаём фиш-кейки с брокколи и сыром',
          instruction: 'Достаём аккуратные медальоны без разморозки — любимое блюдо детей в Уральске.',
          tempBadge: '3 600 ₸/кг · С сыром',
          calloutLabel: 'Фиш-кейк 3 600 ₸/кг',
          calloutSub: 'Рыба · брокколи · тянущийся сыр',
          calloutAnchor: 'pack',
        },
        {
          stepNumber: 2,
          stage: 'cook',
          title: 'Выкладываем на противень или в аэрогриль',
          instruction: 'Раскладываем в один слой с небольшим шагом для циркуляции горячего воздуха.',
          tempBadge: '195 °C · Духовка / Гриль',
          calloutLabel: 'Без лишнего масла',
          calloutSub: 'Запекаются равномерно со всех сторон',
          calloutAnchor: 'cookware',
        },
        {
          stepNumber: 3,
          stage: 'cook',
          title: 'Запекаем 14 минут до тянущегося сыра',
          instruction: 'Панировка панко становится золотисто-хрустящей, а сыр внутри мягко плавится.',
          tempBadge: '14 мин · Золотой хруст',
          calloutLabel: 'Хрустящие фиш-кейки',
          calloutSub: 'Сочное филе и нежная начинка',
          calloutAnchor: 'food',
        },
        {
          stepNumber: 4,
          stage: 'plated',
          title: 'Подаём на доске со свежим укропом',
          instruction: 'Перекладываем на деревянную доску и подаём со сливочно-чесночным соусом.',
          tempBadge: 'Подача · Горячими',
          calloutLabel: 'Свежий укроп',
          calloutSub: 'Идеально с любым гарниром',
          calloutAnchor: 'garnish',
        },
      ],
    },
  },
  {
    id: 'file-mintaya',
    category: 'fish_caviar',
    name: 'Филе минтая (порционные кубики)',
    shortName: 'Филе минтая',
    kzName: 'Минтай филесі · 4 500 ₸/кг',
    price: 4500,
    weight: '1 кг',
    piecesNote: 'Без льда · чистые кубики',
    cookTime: '9 мин',
    cookTemp: '185 °C',
    cookMethod: 'skillet',
    cookMethodLabel: 'Жарка или припускание',
    tagline: 'Белоснежные ровные кубики чистого филе минтая без костей и ледяной глазури — максимум белка.',
    composition: '100% филе дальневосточного минтая без костей и шкуры, сухая заморозка',
    image: '/images/file-mintaya.jpg',
    pouchColorHex: '#155C7A',
    pouchAccentHex: '#4ED3E6',
    pouchWindowBgHex: '#FFFFFF',
    foodMeshName: 'Seafood_WhiteFillet',
    plateMeshName: 'Plate_Flat',
    pieceCount: 7,
    garnishType: 'butter_dill',
    recipe: {
      servings: '4 порции',
      difficulty: 'Легко · 9 мин',
      ingredients: [
        'Кубики филе минтая «И Рыба И Мясо» — 500 г',
        'Сливочное масло — 25 г, щепотка лимонного перца',
        'Свежий укроп для подачи',
      ],
      chefTip:
        'После 3 минут обжарки добавьте кусочек сливочного масла и зелень прямо в сковороду — диетический минтай станет нежнее судака.',
      steps: [
        {
          stepNumber: 1,
          stage: 'pack',
          title: 'Берём порционные кубики минтая',
          instruction: 'Никакой глазури и костей — ровные брусочки белоснежного филе готовы к готовке.',
          tempBadge: '1 кг · 4 500 ₸',
          calloutLabel: 'Филе минтая 4 500 ₸/кг',
          calloutSub: 'Сухая заморозка без лишней воды',
          calloutAnchor: 'pack',
        },
        {
          stepNumber: 2,
          stage: 'cook',
          title: 'Обжариваем в сливочном масле',
          instruction: 'Кладём филе на разогретую сковороду по 4 минуты с каждой стороны.',
          tempBadge: '185 °C · Сливочное масло',
          calloutLabel: 'Нежная корочка',
          calloutSub: 'Быстро схватывается без распадания',
          calloutAnchor: 'cookware',
        },
        {
          stepNumber: 3,
          stage: 'cook',
          title: 'Прогреваем с травами и лимоном',
          instruction: 'Доводим 3 минуты до рассыпчатой нежной текстуры с ароматом свежего укропа.',
          tempBadge: '9 мин · Чистый белок',
          calloutLabel: 'Белоснежное слоистое филе',
          calloutSub: 'Минимум калорий, максимум пользы',
          calloutAnchor: 'food',
        },
        {
          stepNumber: 4,
          stage: 'plated',
          title: 'Подаём со сливочным маслом и укропом',
          instruction: 'Выкладываем на тёплую тарелку, добавляем укроп и свежий перец.',
          tempBadge: 'Подача · Горячим',
          calloutLabel: 'Укроп и сливочное масло',
          calloutSub: 'Диетический ужин за 9 минут',
          calloutAnchor: 'garnish',
        },
      ],
    },
  },
  {
    id: 'seld-matias',
    category: 'fish_caviar',
    name: 'Сельдь слабосолёная «Матиас»',
    shortName: 'Сельдь Матиас',
    kzName: 'Матиас майшабағы · 3 370 ₸/кг',
    price: 3370,
    weight: '1 кг',
    piecesNote: 'Нежное жирное филе',
    cookTime: '3 мин',
    cookTemp: 'Охлажд.',
    cookMethod: 'board',
    cookMethodLabel: 'Закуска с луком и укропом',
    tagline: 'Тающее слабосолёное филе отборной селёдочки с золотистым луком и ароматным маслом.',
    composition: 'Сельдь атлантическая слабосолёная (филе), растительное масло, пряности',
    image: '/images/seld-matias.jpg',
    pouchColorHex: '#254C6C',
    pouchAccentHex: '#F3B844',
    pouchWindowBgHex: '#FFFFFF',
    foodMeshName: 'Seafood_WhiteFillet',
    plateMeshName: 'Plate_Board',
    pieceCount: 8,
    garnishType: 'onion_butter',
    recipe: {
      servings: '5–6 порций',
      difficulty: 'Элементарно · 3 мин',
      ingredients: [
        'Сельдь «Матиас» «И Рыба И Мясо» — 400 г филе',
        'Тонкие кольца репчатого или красного лука',
        'Ароматное масло, укроп и отварной картофель',
      ],
      chefTip:
        'Нарежьте филе «Матиас» под углом 45°, сбрызните нерафинированным маслом и пересыпьте сладким луком — классика домашнего застолья.',
      steps: [
        {
          stepNumber: 1,
          stage: 'pack',
          title: 'Достаём жирное слабосолёное филе «Матиас»',
          instruction: 'Сельдь уже очищена от костей — мягкое и нежное мясо пряного малосольного посола.',
          tempBadge: '3 370 ₸/кг · Малосольная',
          calloutLabel: 'Сельдь «Матиас»',
          calloutSub: 'Нежное филе с высоким Омега-3',
          calloutAnchor: 'pack',
        },
        {
          stepNumber: 2,
          stage: 'cook',
          title: 'Нарезаем красивыми ломтиками на доске',
          instruction: 'Выкладываем на сервировочную доску веером, добавляя ароматное масло.',
          tempBadge: 'Сервировка · На дубовой доске',
          calloutLabel: 'Порционная нарезка',
          calloutSub: 'Аккуратные кусочки без костей',
          calloutAnchor: 'cookware',
        },
        {
          stepNumber: 3,
          stage: 'cook',
          title: 'Маринуем с тонкими кольцами лука',
          instruction: 'Даём настояться 2 минуты, чтобы сельдь пропиталась сладостью лука.',
          tempBadge: '3 мин · Готово к подаче',
          calloutLabel: 'Филе «Матиас» в масле',
          calloutSub: 'Нежная кремовая текстура',
          calloutAnchor: 'food',
        },
        {
          stepNumber: 4,
          stage: 'plated',
          title: 'Подаём на доске с золотистым луком и укропом',
          instruction: 'Украшаем колечками лука и укропом — идеально к отварному картофелю!',
          tempBadge: 'Подача · С тёплой картошкой',
          calloutLabel: 'Лук и свежий укроп',
          calloutSub: 'Хит продаж в Уральске',
          calloutAnchor: 'garnish',
        },
      ],
    },
  },
  {
    id: 'moyva',
    category: 'fish_caviar',
    name: 'Мойва золотистая свежемороженая',
    shortName: 'Мойва',
    kzName: 'Алтын мойва · 2 650 ₸/кг',
    price: 2650,
    weight: '1 кг',
    piecesNote: 'Акция · Крупная отборная',
    cookTime: '12 мин',
    cookTemp: '200 °C',
    cookMethod: 'hearth',
    cookMethodLabel: 'Хрустящее запекание на противне',
    tagline: 'Крупная северная мойва с хрустящей золотой шкуркой — в духовке без запаха и брызг масла.',
    composition: 'Мойва атлантическая отборная (икряная самочка и самец, сухая заморозка)',
    image: '/images/moyva.jpg',
    pouchColorHex: '#C46A1A',
    pouchAccentHex: '#117A82',
    pouchWindowBgHex: '#FFFFFF',
    foodMeshName: 'Seafood_WholeFish',
    plateMeshName: 'Plate_Flat',
    pieceCount: 5,
    pieceScale: 0.46,
    garnishType: 'butter_dill',
    recipe: {
      servings: '4–5 порций',
      difficulty: 'В духовке · 12 мин',
      ingredients: [
        'Мойва «И Рыба И Мясо» — 500–1000 г',
        'Кукурузная мука или панировка — 2 ст. л., соль',
        'Сливочное масло, укроп и долька лимона',
      ],
      chefTip:
        'Обваляйте мойву прямо с солью в пакете, разложите на пергаменте с перцем и запекайте 12 минут при 200 °C — вкусно как семечки и без дыма на кухне!',
      steps: [
        {
          stepNumber: 1,
          stage: 'pack',
          title: 'Достаём крупную отборную мойву',
          instruction: 'Рыбка к рыбке, целая с блестящей чешуёй без помятых боков.',
          tempBadge: '2 650 ₸/кг · Акция',
          calloutLabel: 'Мойва золотистая',
          calloutSub: 'Отборная северная рыбка',
          calloutAnchor: 'pack',
        },
        {
          stepNumber: 2,
          stage: 'cook',
          title: 'Раскладываем в один слой на противне',
          instruction: 'Слегка смазываем маслом и посыпаем солью с перцем.',
          tempBadge: '200 °C · Духовка на пергаменте',
          calloutLabel: 'Запекание без брызг',
          calloutSub: 'Минимум усилий и никакого запаха',
          calloutAnchor: 'cookware',
        },
        {
          stepNumber: 3,
          stage: 'cook',
          title: 'Запекаем 12 минут до золотого хруста',
          instruction: 'Хвостики становятся хрустящими, а мягкая спинка наполняется нежным вкусом.',
          tempBadge: '12 мин · Румяная корочка',
          calloutLabel: 'Золотистая запечённая мойва',
          calloutSub: 'Нежная и сочная внутри',
          calloutAnchor: 'food',
        },
        {
          stepNumber: 4,
          stage: 'plated',
          title: 'Подаём со свежим укропом и лимоном',
          instruction: 'Перекладываем горкой на блюдо и сбрызгиваем лимоном к горячему ужину.',
          tempBadge: 'Подача · С хрустом',
          calloutLabel: 'Укроп и лимон',
          calloutSub: 'Любимое блюдо к ужину',
          calloutAnchor: 'garnish',
        },
      ],
    },
  },
];

export const STORE_HIGHLIGHTS: StoreHighlight[] = [
  {
    id: 'uralsk-nobilling',
    tag: 'Без предоплаты',
    title: 'Бронь в Direct и WhatsApp при получении',
    summary:
      'Выбирайте свежую рыбу, икру и рыбные полуфабрикаты на витрине в Уральске и оплачивайте заказ только после получения.',
    ctaLabel: 'Написать в WhatsApp без предоплаты',
  },
  {
    id: 'uralsk-wholesale',
    tag: 'Скидки от 2 кг',
    title: 'Выгодные цены от 2 кг и мелкий опт',
    summary:
      'Специальные цены для семейных закупок от 2 кг (рыба и деликатесы) и оптовые условия от 4 тушек с нашей витрины у ЖД Вокзала.',
    ctaLabel: 'Узнать оптовую цену',
  },
  {
    id: 'uralsk-fresh',
    tag: '2 привоза в неделю',
    title: 'Актуальные позиции по витрине',
    summary:
      'Акционная мойва 2 650 ₸/кг, икра горбуши 9 700 ₸, стрипсы сёмги 5 130 ₸/кг и котлеты из 100% филе горбуши без льда.',
    ctaLabel: 'Уточнить свежий привоз',
  },
];

export const RECIPE_SPOTLIGHTS = DISHES;

export function formatTenge(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ₸`;
}

export function buildWhatsAppDishOrderUrl(dish: DishProduct): string {
  const msg = `Здравствуйте! Пишу с сайта «И Рыба И Мясо» (Уральск). Подскажите, пожалуйста, по наличию без предоплаты: ${dish.name} (${formatTenge(dish.price)}).`;
  return `${SHOP_INFO.links.whatsapp}?text=${encodeURIComponent(msg)}`;
}

export function buildWhatsAppInquiryUrl(dish?: DishProduct): string {
  if (dish) return buildWhatsAppDishOrderUrl(dish);
  const msg =
    'Здравствуйте! Подскажите по свежему привозу и заказу без предоплаты в магазине «И Рыба И Мясо» (ул. Курмангазы, 208).';
  return `${SHOP_INFO.links.whatsapp}?text=${encodeURIComponent(msg)}`;
}
