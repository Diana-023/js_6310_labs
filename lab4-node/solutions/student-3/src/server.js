import TelegramBot from 'node-telegram-bot-api'
import dotenv from 'dotenv'

// Хранилище избранных товаров
const favoritesStorage = new Map(); // chatId -> Set(productIds)

// Данные товаров (в реальном приложении это могло бы быть из БД)
const productsData = {
  'men': [
    { id: 1, name: 'рубашка', dop_name: 'Мужская рубашка', description: 'Элегантная мужская рубашка из высококачественного хлопка с идеальной посадкой по фигуре, которая подчеркнет ваш стиль и обеспечит комфорт в течение всего дня', price: 5999 },
    { id: 2, name: 'брюки', dop_name: 'Мужские брюки', description: 'Классические мужские брюки премиум-класса, созданные из итальянской ткани с идеальной посадкой. Сохраняют безупречный вид в течение всего дня, подчеркивая элегантность и деловой стиль', price: 7999 },
    { id: 3, name: 'джинсы', dop_name: 'Мужские джинсы', description: 'Универсальные мужские джинсы из прочного денима с оптимальной эластичностью. Идеальная посадка по фигуре обеспечивает свободу движений, делая их perfect choice для повседневной носки', price: 6499 },
    { id: 4, name: 'куртка', dop_name: 'Мужская куртка', description: 'Стильная демисезонная куртка с современным кроем и инновационными мембранными технологиями. Защищает от ветра и легкого дождя, сохраняя комфортный микроклимат в любую погоду', price: 10499 }
  ],
  'women': [
    { id: 5, name: 'блузка', dop_name: 'Женская блузка', description: 'Шелковая блузка с изящными деталями и благородным блеском натурального шелка. Легкая и воздушная, она создает образ утонченной женственности и безупречного вкуса', price: 4499 },
    { id: 6, name: 'юбка', dop_name: 'Женская юбка', description: 'Безупречная классическая юбка-карандаш из костюмной ткани с идеальной посадкой. Универсальная модель, которая подчеркивает женственность и добавляет шарм любому образу - от офиса до вечернего выхода', price: 3999 },
    { id: 7, name: 'платье', dop_name: 'Женское платье', description: 'Великолепное элегантное платье с филигранным кроем и роскошной текстурой ткани. Идеально сидит по фигуре, создавая эффектный силуэт для особых мероприятий и романтических вечеров', price: 9999 },
    { id: 8, name: 'джинсы', dop_name: 'Женские джинсы', description: 'Стильные женские джинсы с ультра-стрейч тканью и флиртирующим кроем. Идеальная посадка по фигуре подчеркивает достоинства, обеспечивая невероятный комфорт в течение всего дня', price: 5499 }
  ],
  'kids': [
    { id: 9, name: 'комбинезон', dop_name: 'Детский комбинезон', description: 'Уютный теплый комбинезон из гипоаллергенных материалов с влагозащитной пропиткой. Продуманный крой обеспечивает полную свободу движений для активных игр, а надежные застежки позволяют легко переодеть малыша', price: 7999 },
    { id: 10, name: 'штаны', dop_name: 'Детские штаны', description: 'Невероятно удобные детские штаны с эластичными манжетами и укрепленными коленями. Мягкая дышащая ткань не раздражает нежную кожу, а практичный дизайн выдерживает самые активные игры и приключения', price: 4499 },
    { id: 11, name: 'кофта', dop_name: 'Детская кофта', description: 'Нежная мягкая кофта из высококачественного хлопка с деликатной структурой. Теплая, но дышащая, она обеспечивает идеальный комфорт для ребенка в прохладную погоду, не сковывая движений', price: 4999 }
  ]
};

// Данные таблиц размеров
const sizeTables = {
  'tshirts': {
    title: 'Таблица размеров: верх',
    description: 'Для определения размера верха (футболки, топы, блузки) измерьте обхват груди',
    table: `
<b>Размер</b> | <b>Российский размер</b> | <b>Обхват груди (см)</b> 
S | 44-46 | 86-91
M | 46-48 | 91-99
L | 48-50 | 99-104
XL | 50-52 | 104-111
XXL | 52-54 | 111-119
    `,
    tips: '<i>💫Совет: если вы находитесь между размерами, выбирайте больший размер для более свободного покроя или меньший для облегающего силуэта</i>'
  },
  'pants': {
    title: 'Таблица размеров: низ',
    description: 'Для определения размера низа (брюки, джинсы, шорты, юбки) измерьте обхват талии и бедер',
    table: `
<b>Размер</b> | <b>Российский размер</b> | <b>Талия (см)</b> | <b>Бедра (см)</b>
S | 44 | 70-74 | 94-98
M | 46 | 74-78 | 98-102
L | 48 | 78-82 | 102-106
XL | 50 | 82-86 | 106-110
XXL | 52 | 86-90 | 110-114
    `,
    tips: '<i>💫Совет: учитывайте модель брюк - зауженные модели могут требовать большего размера для комфортной посадки</i>'
  },
  'shoes': {
    title: 'Таблица размеров: обувь',
    description: 'Для определения размера обуви измерьте длину стопы',
    table: `
<b>Размер</b> | <b>Длина стопы (см)</b>
36 | 23.0
37 | 23.5
38 | 24.0
39 | 24.5
40 | 25.0
41 | 25.5
42 | 26.0
43 | 26.5
44 | 27.0
    `,
    tips: '<i>💫Совет: измеряйте стопу вечером, когда она немного увеличена, чтобы обувь была комфортной в течение всего дня</i>'
  }
};

// Функция для отображения категорий
const showCategories = (bot, chatId) => {
  const options = {
    reply_markup: {
      inline_keyboard: [
        [
          { text: '🙉 men', callback_data: 'category_men' }
        ],
        [
          { text: '🙈 women', callback_data: 'category_women' }
        ],
        [
          { text: '🙊 kids', callback_data: 'category_kids' }
        ],
        [
          { text: 'в главное меню', callback_data: 'back_to_categories' }
        ]
        
      ]
    }
  };

  bot.sendMessage(chatId, 'Выберите категорию товаров:', options);
};

// Функция для отображения товаров в категории
const showProducts = (bot, chatId, category) => {
  const products = productsData[category];
  const categoryNames = {
    'men': `⚡️ Для него: стиль, который говорит за вас 

<i>Наша мужская коллекция создана для тех, кто ценит качество и элегантность</i>`,
    'women': `🎀 Для неё: коллекция мечты

<i>Подчеркните свою женственность и неповторимость</i>`, 
    'kids': `👼 Маленькие мечты в большом мире

<i>Создано с любовью для ваших малышей</i>`
  };

  if (!products || products.length === 0) {
    bot.sendMessage(chatId, '<i>Товары в этой категории временно отсутствуют</i>', {
      parse_mode: 'HTML'
    });
    return;
  }

  // Создаем инлайн-кнопки для товаров
  const productButtons = products.map(product => [
    { 
      text: `${product.name}`, 
      callback_data: `product_${category}_${product.id}`
    }
  ]);

  // Добавляем кнопку "Назад к категориям"
  productButtons.push(
    [
      { text: '📞 консультация', callback_data: 'size_consult' }   
    ],
    [
      { text: '🔙', callback_data: 'back_to_categories_list' },
      { text: 'в главное меню', callback_data: 'back_to_categories' }
    ]
  );

  const options = {
    reply_markup: {
      inline_keyboard: productButtons
    },
    parse_mode: 'HTML'
  };

  bot.sendMessage(chatId, categoryNames[category], options);
};

// Функция для отображения детальной информации о товаре
const showProductDetails = (bot, chatId, category, productId) => {
  const products = productsData[category];
  const product = products.find(p => p.id === parseInt(productId));
  
  if (!product) {
    bot.sendMessage(chatId, 'Товар не найден');
    return;
  }

  const message = `
*${product.dop_name}*

${product.description}

*Price: ${product.price} ₽*
  `;

  const options = {
    reply_markup: {
      inline_keyboard: [
        [
          { text: '❤️ в избранное', callback_data: `add_to_fav_${product.id}` }
        ],
        [
          { text: '📞 консультация', callback_data: 'size_consult' }   
        ],
        [
          { text: '🔙', callback_data: `back_to_products_${category}` },
          { text: 'в главное меню', callback_data: 'back_to_categories' }
        ]
      ]
    },
    parse_mode: 'Markdown'
  };

  bot.sendMessage(chatId, message, options);
};

// Функция для отображения выбора типа одежды для таблицы размеров
const showSizeTableSelection = (bot, chatId) => {
  const options = {
    reply_markup: {
      inline_keyboard: [
        [
          { text: 'верх', callback_data: 'size_tshirts' }
        ],
        [
          { text: 'низ', callback_data: 'size_pants' }
        ],
        [
          { text: 'обувь', callback_data: 'size_shoes' }
        ],
        [
          { text: '📞 консультация', callback_data: 'size_consult' },
          { text: 'в главное меню', callback_data: 'back_to_categories' }
        ]
      ]
    },
    parse_mode: 'HTML'
  };

  const message = `
Выберите тип одежды для просмотра таблицы размеров 🗒️:

<b>Верх</b> - размерная сетка для футболок и топов
<b>Низ</b> - размеры брюк, джинсов, шорт и юбок
<b>Обувь</b> - размерная сетка обуви

<i>Нужна помощь с выбором размера? Нажмите "Консультация"</i> 
  `;

  bot.sendMessage(chatId, message, options);
};

// Функция для отображения таблицы размеров
const showSizeTable = (bot, chatId, clothingType) => {
  const sizeData = sizeTables[clothingType];
  
  if (!sizeData) {
    bot.sendMessage(chatId, 'Таблица размеров для этого типа одежды временно недоступна');
    return;
  }

  const message = `
${sizeData.title}

${sizeData.description}
${sizeData.table}
${sizeData.tips}
  `;

  const options = {
    reply_markup: {
      inline_keyboard: [
        [
          { text: '📞 консультация', callback_data: 'size_consult' }
          
        ],
        [
          { text: '🔙', callback_data: 'back_to_sizetable' },
          { text: 'в главное меню', callback_data: 'back_to_categories' }
        ]
      ]
    },
    parse_mode: 'HTML'
  };

  bot.sendMessage(chatId, message, options);
};

// Функция для предложения консультации по размерам
const offerSizeConsultation = (bot, chatId) => {
  const message = `
<b>Консультация по подбору размера</b>

Наши Fashion Assistants помогут вам подобрать идеальный размер!

✔️ <b>Как это работает:</b>
• Опишите ваши параметры (рост, вес, обычный размер)
• Укажите интересующую модель
• Получите персональную рекомендацию

📞 <b>Свяжитесь с нами:</b>
Телефон: +7 (917) 915-28-12
WhatsApp: +7 (917) 915-28-12
Telegram: @berixzis

🕑 <b>Время работы консультантов:</b>
Пн-Пт: 9:00-21:00
Сб-Вс: 10:00-20:00
  `;

  const options = {
    reply_markup: {
      inline_keyboard: [
        [
          { text: 'в главное меню', callback_data: 'back_to_categories' }
        ]
      ]
    },
    parse_mode: 'HTML'
  };

  bot.sendMessage(chatId, message, options);
};

// Функции для работы с избранным
const addToFavorites = (chatId, productId) => {
  if (!favoritesStorage.has(chatId)) {
    favoritesStorage.set(chatId, new Set());
  }
  const userFavorites = favoritesStorage.get(chatId);
  userFavorites.add(parseInt(productId));
  return true;
};

const removeFromFavorites = (chatId, productId) => {
  if (!favoritesStorage.has(chatId)) {
    return false;
  }
  const userFavorites = favoritesStorage.get(chatId);
  return userFavorites.delete(parseInt(productId));
};

const getUserFavorites = (chatId) => {
  if (!favoritesStorage.has(chatId)) {
    return [];
  }
  const userFavorites = favoritesStorage.get(chatId);
  const allProducts = Object.values(productsData).flat();
  return allProducts.filter(product => userFavorites.has(product.id));
};

const clearFavorites = (chatId) => {
  if (favoritesStorage.has(chatId)) {
    favoritesStorage.delete(chatId);
  }
};

// Функция для отображения избранных товаров
const showFavorites = (bot, chatId) => {
  const favorites = getUserFavorites(chatId);
  
  if (favorites.length === 0) {
    const options = {
      reply_markup: {
        inline_keyboard: [
          [
            { text: '🔙', callback_data: 'back_to_categories' }
          ]
        ]
      },
      parse_mode: 'HTML'
    };
    
    bot.sendMessage(chatId, '💔 У вас пока нет избранных товаров\n\nДобавьте товары в избранное, нажимая на ❤️ в карточке товара', options);
    return;
  }

  const message = `❤️ <b>Ваши избранные товары (${favorites.length}):</b>`;

  const favoriteButtons = favorites.map(product => [
    { 
      text: `${product.dop_name || product.name} - ${product.price} ₽`, 
      callback_data: `fav_product_${product.id}`
    }
  ]);

  favoriteButtons.push([
    { text: '🗑️ очистить избранное', callback_data: 'clear_favorites' }
  ]);

  favoriteButtons.push([
    { text: '🔙', callback_data: 'back_to_categories' }
  ]);

  const options = {
    reply_markup: {
      inline_keyboard: favoriteButtons
    },
    parse_mode: 'HTML'
  };

  bot.sendMessage(chatId, message, options);
};

// Функция для отображения деталей избранного товара
const showFavoriteProductDetails = (bot, chatId, productId) => {
  const allProducts = Object.values(productsData).flat();
  const product = allProducts.find(p => p.id === parseInt(productId));
  
  if (!product) {
    bot.sendMessage(chatId, 'Товар не найден');
    return;
  }

  const message = `
*${product.dop_name || product.name}*

${product.description}

*Price: ${product.price} ₽*
  `;

  const options = {
    reply_markup: {
      inline_keyboard: [
        [
          { text: '🗑️ удалить из избранного', callback_data: `remove_fav_${product.id}` }
        ],
        [
          { text: '📞 консультация', callback_data: 'size_consult' }   
        ],
        [
          { text: '🔙', callback_data: 'back_to_favorites' },
          { text: 'в главное меню', callback_data: 'back_to_categories' }
        ]
      ]
    },
    parse_mode: 'Markdown'
  };

  bot.sendMessage(chatId, message, options);
};

// Функция для обработки callback запросов (нажатий на инлайн-кнопки)
const handleCatalogCallbacks = (bot) => {
  bot.on('callback_query', (callbackQuery) => {
    const message = callbackQuery.message;
    const data = callbackQuery.data;

    // Обработка выбора категории
    if (data.startsWith('category_')) {
      const category = data.replace('category_', '');
      showProducts(bot, message.chat.id, category);
    }
    
    // Обработка выбора товара
    else if (data.startsWith('product_')) {
      const parts = data.replace('product_', '').split('_');
      const category = parts[0];
      const productId = parts[1];
      showProductDetails(bot, message.chat.id, category, productId);
    }
    
    // Обработка возврата 
    else if (data === 'back_to_categories') {
      const welcomeMessage = `
Добро пожаловать в <b>VoguePoint!</b>
Я ваш персональный Fashion Assistant 🫦

<b>Доступные команды:</b>
/catalog - Посмотреть каталог товаров
/sizetable - Таблицы размеров и консультация
/heart - Посмотреть избранные товары

<i>Начните с /catalog чтобы посмотреть весь ассортимент магазина</i>
      `;
      bot.sendMessage(message.chat.id, welcomeMessage, {
        parse_mode: 'HTML'
      });
    }

    // Обработка возврата к товарам категории
    else if (data.startsWith('back_to_products_')) {
      const category = data.replace('back_to_products_', '');
      showProducts(bot, message.chat.id, category);
    }
    
    // Обработка таблиц размеров
    else if (data.startsWith('size_')) {
      const sizeType = data.replace('size_', '');
      
      if (sizeType === 'tshirts' || sizeType === 'pants' || sizeType === 'shoes') {
        showSizeTable(bot, message.chat.id, sizeType);
      } else if (sizeType === 'consult') {
        offerSizeConsultation(bot, message.chat.id);
      }
    }

    // back_to_categories_list
    else if (data === 'back_to_categories_list') {
      showCategories(bot, message.chat.id);
    }
    
    // Обработка возврата к выбору типа одежды
    else if (data === 'back_to_sizetable') {
      showSizeTableSelection(bot, message.chat.id);
    }

    // Обработка добавления в избранное
    else if (data.startsWith('add_to_fav_')) {
      const productId = data.replace('add_to_fav_', '');
      const added = addToFavorites(message.chat.id, productId);
      if (added) {
        bot.answerCallbackQuery(callbackQuery.id, { text: 'Товар добавлен в избранное! ❤️' });
      }
    }
    
    // Обработка удаления из избранного
    else if (data.startsWith('remove_fav_')) {
      const productId = data.replace('remove_fav_', '');
      const removed = removeFromFavorites(message.chat.id, productId);
      if (removed) {
        bot.answerCallbackQuery(callbackQuery.id, { text: 'Товар удален из избранного 💔' });
        showFavorites(bot, message.chat.id);
      }
    }
    
    // Обработка просмотра избранного товара
    else if (data.startsWith('fav_product_')) {
      const productId = data.replace('fav_product_', '');
      showFavoriteProductDetails(bot, message.chat.id, productId);
    }
    
    // Обработка очистки избранного
    else if (data === 'clear_favorites') {
      clearFavorites(message.chat.id);
      bot.answerCallbackQuery(callbackQuery.id, { text: 'Все товары удалены из избранного' });
      showFavorites(bot, message.chat.id);
    }
    
    // Обработка возврата к избранному
    else if (data === 'back_to_favorites') {
      showFavorites(bot, message.chat.id);
    }

    // Подтверждаем обработку callback
    bot.answerCallbackQuery(callbackQuery.id);
  });
};

// Функция для обработки команды /catalog
const setupCatalogCommand = (bot) => {
  bot.onText(/\/catalog/, (msg) => {
    const chatId = msg.chat.id;
    showCategories(bot, chatId);
  });
};

// Функция для обработки команды /sizetable
const setupSizeTableCommand = (bot) => {
  bot.onText(/\/sizetable/, (msg) => {
    const chatId = msg.chat.id;
    showSizeTableSelection(bot, chatId);
  });
};

// Функция для обработки команды /heart
const setupHeartCommand = (bot) => {
  bot.onText(/\/heart/, (msg) => {
    const chatId = msg.chat.id;
    showFavorites(bot, chatId);
  });
};

const runServer = () => {
  dotenv.config(); 
  const token = process.env.TELEGRAM_BOT_TOKEN;

  // Создаем экземпляр бота
  const bot = new TelegramBot(token, { polling: true });

  // Настраиваем команды
  setupCatalogCommand(bot);
  setupSizeTableCommand(bot);
  setupHeartCommand(bot);
  
  // Настраиваем обработку callback запросов для каталога
  handleCatalogCallbacks(bot);

  // Обрабатываем команду /start
  bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    const welcomeMessage = `
Добро пожаловать в <b>VoguePoint!</b>
Я ваш персональный Fashion Assistant 🫦

<b>Доступные команды:</b>
/catalog - Посмотреть каталог товаров
/sizetable - Таблицы размеров и консультация
/heart - Посмотреть избранные товары

<i>Начните с /catalog чтобы посмотреть весь ассортимент магазина</i>
    `;
    bot.sendMessage(chatId, welcomeMessage, {
      parse_mode: 'HTML'  // Чтобы жирный и крусив были
    });
  });

  // Обрабатываем текстовые сообщения
  bot.on('message', (msg) => {
    const chatId = msg.chat.id;
    const text = msg.text;    
    if (text !== '/start' && text !== '/catalog' && text !== '/sizetable' && text !== '/heart') {
      bot.sendMessage(chatId, `По-моему вы ошиблись 💔
Используйте /catalog для просмотра товаров
/sizetable для таблиц размеров
/heart для просмотра избранных товаров     
        `);
    }
  });

  console.log('Бот запущен...');
}

export default runServer;


export {
  showCategories,
  showProducts,
  showProductDetails,
  showSizeTableSelection,
  showSizeTable,
  offerSizeConsultation,
  setupCatalogCommand,
  setupSizeTableCommand,
  setupHeartCommand,
  handleCatalogCallbacks,
  addToFavorites,
  removeFromFavorites,
  getUserFavorites,
  clearFavorites,
  showFavorites,
  showFavoriteProductDetails
};