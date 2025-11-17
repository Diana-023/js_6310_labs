import { describe, it, expect, jest, beforeAll, beforeEach } from '@jest/globals';

// Mock для Telegram Bot
const mockBot = {
  sendMessage: jest.fn(),
  answerCallbackQuery: jest.fn()
};

// Динамически импортируем функции
let botFunctions;

describe('Categories Functions', () => {
  beforeAll(async () => {
    botFunctions = await import('../src/server.js');
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('showCategories', () => {
    it('should export showCategories function', () => {
      expect(typeof botFunctions.showCategories).toBe('function');
    });

    it('should call bot.sendMessage with categories', () => {
      const chatId = 12345;

      botFunctions.showCategories(mockBot, chatId);

      expect(mockBot.sendMessage).toHaveBeenCalledWith(
        chatId,
        'Выберите категорию товаров:',
        expect.any(Object)
      );
    });

    it('should include all category buttons', () => {
      const chatId = 12345;

      botFunctions.showCategories(mockBot, chatId);

      const callArgs = mockBot.sendMessage.mock.calls[0];
      const inlineKeyboard = callArgs[2].reply_markup.inline_keyboard;

      expect(inlineKeyboard[0][0].callback_data).toBe('category_men');
      expect(inlineKeyboard[1][0].callback_data).toBe('category_women');
      expect(inlineKeyboard[2][0].callback_data).toBe('category_kids');
      expect(inlineKeyboard[3][0].callback_data).toBe('back_to_categories');
    });
  });
});

describe('showProducts', () => {
  it('should export showProducts function', () => {
    expect(typeof botFunctions.showProducts).toBe('function');
  });

  it('should call bot.sendMessage with products for valid category', () => {
    const chatId = 12345;
    const category = 'men';

    botFunctions.showProducts(mockBot, chatId, category);

    expect(mockBot.sendMessage).toHaveBeenCalledWith(
      chatId,
      expect.any(String),
      expect.any(Object)
    );
  });

  it('should handle empty products for invalid category', () => {
    const chatId = 12345;
    const category = 'invalid_category';

    botFunctions.showProducts(mockBot, chatId, category);

    expect(mockBot.sendMessage).toHaveBeenCalledWith(
      chatId,
      '<i>Товары в этой категории временно отсутствуют</i>',
      expect.any(Object)
    );
  });

  it('should include navigation buttons', () => {
    const chatId = 12345;
    const category = 'men';

    botFunctions.showProducts(mockBot, chatId, category);

    const callArgs = mockBot.sendMessage.mock.calls[0];
    const inlineKeyboard = callArgs[2].reply_markup.inline_keyboard;

    expect(inlineKeyboard.length).toBeGreaterThan(0);
  });
});

describe('showProductDetails', () => {
  it('should export showProductDetails function', () => {
    expect(typeof botFunctions.showProductDetails).toBe('function');
  });

  it('should call bot.sendMessage with product details', () => {
    const chatId = 12345;
    const category = 'men';
    const productId = 1;

    botFunctions.showProductDetails(mockBot, chatId, category, productId);

    expect(mockBot.sendMessage).toHaveBeenCalledWith(
      chatId,
      expect.any(String),
      expect.any(Object)
    );
  });

  it('should handle non-existent product', () => {
    const chatId = 12345;
    const category = 'men';
    const productId = 999;

    botFunctions.showProductDetails(mockBot, chatId, category, productId);

    expect(mockBot.sendMessage).toHaveBeenCalledWith(
      chatId,
      'Товар не найден'
    );
  });

  it('should include action buttons', () => {
    const chatId = 12345;
    const category = 'men';
    const productId = 1;

    botFunctions.showProductDetails(mockBot, chatId, category, productId);

    const callArgs = mockBot.sendMessage.mock.calls[0];
    const inlineKeyboard = callArgs[2].reply_markup.inline_keyboard;

    expect(inlineKeyboard.length).toBeGreaterThan(0);
  });
});

describe('showSizeTableSelection', () => {
  it('should export showSizeTableSelection function', () => {
    expect(typeof botFunctions.showSizeTableSelection).toBe('function');
  });

  it('should call bot.sendMessage with size table selection', () => {
    const chatId = 12345;

    botFunctions.showSizeTableSelection(mockBot, chatId);

    expect(mockBot.sendMessage).toHaveBeenCalledWith(
      chatId,
      expect.any(String),
      expect.any(Object)
    );
  });

  it('should include size type buttons', () => {
    const chatId = 12345;

    botFunctions.showSizeTableSelection(mockBot, chatId);

    const callArgs = mockBot.sendMessage.mock.calls[0];
    const inlineKeyboard = callArgs[2].reply_markup.inline_keyboard;

    expect(inlineKeyboard.length).toBeGreaterThan(0);
  });
});

describe('showSizeTable', () => {
  it('should export showSizeTable function', () => {
    expect(typeof botFunctions.showSizeTable).toBe('function');
  });

  it('should call bot.sendMessage with size table', () => {
    const chatId = 12345;
    const clothingType = 'tshirts';

    botFunctions.showSizeTable(mockBot, chatId, clothingType);

    expect(mockBot.sendMessage).toHaveBeenCalledWith(
      chatId,
      expect.any(String),
      expect.any(Object)
    );
  });

  it('should handle invalid clothing type', () => {
    const chatId = 12345;
    const clothingType = 'invalid_type';

    botFunctions.showSizeTable(mockBot, chatId, clothingType);

    expect(mockBot.sendMessage).toHaveBeenCalledWith(
      chatId,
      'Таблица размеров для этого типа одежды временно недоступна'
    );
  });

  it('should include navigation buttons', () => {
    const chatId = 12345;
    const clothingType = 'tshirts';

    botFunctions.showSizeTable(mockBot, chatId, clothingType);

    const callArgs = mockBot.sendMessage.mock.calls[0];
    const inlineKeyboard = callArgs[2].reply_markup.inline_keyboard;

    expect(inlineKeyboard.length).toBeGreaterThan(0);
  });
});

describe('offerSizeConsultation', () => {
  it('should export offerSizeConsultation function', () => {
    expect(typeof botFunctions.offerSizeConsultation).toBe('function');
  });

  it('should call bot.sendMessage with consultation info', () => {
    const chatId = 12345;

    botFunctions.offerSizeConsultation(mockBot, chatId);

    expect(mockBot.sendMessage).toHaveBeenCalledWith(
      chatId,
      expect.any(String),
      expect.any(Object)
    );
  });

  it('should include navigation buttons', () => {
    const chatId = 12345;

    botFunctions.offerSizeConsultation(mockBot, chatId);

    const callArgs = mockBot.sendMessage.mock.calls[0];
    const inlineKeyboard = callArgs[2].reply_markup.inline_keyboard;

    expect(inlineKeyboard.length).toBeGreaterThan(0);
  });
});

describe('Favorites Functions', () => {
  it('should export favorites functions', () => {
    expect(typeof botFunctions.addToFavorites).toBe('function');
    expect(typeof botFunctions.removeFromFavorites).toBe('function');
    expect(typeof botFunctions.getUserFavorites).toBe('function');
    expect(typeof botFunctions.clearFavorites).toBe('function');
  });

  it('should add and remove product from favorites', () => {
    const chatId = 12345;
    const productId = 1;

    botFunctions.addToFavorites(chatId, productId);
    expect(botFunctions.getUserFavorites(chatId).length).toBe(1);

    botFunctions.removeFromFavorites(chatId, productId);
    expect(botFunctions.getUserFavorites(chatId).length).toBe(0);
  });

  it('should clear favorites', () => {
    const chatId = 12345;

    botFunctions.addToFavorites(chatId, 1);
    botFunctions.clearFavorites(chatId);

    expect(botFunctions.getUserFavorites(chatId).length).toBe(0);
  });
});

describe('showFavorites', () => {
  it('should export showFavorites function', () => {
    expect(typeof botFunctions.showFavorites).toBe('function');
  });

  it('should show empty favorites message', () => {
    const chatId = 12345;

    botFunctions.showFavorites(mockBot, chatId);

    expect(mockBot.sendMessage).toHaveBeenCalledWith(
      chatId,
      expect.any(String),
      expect.any(Object)
    );
  });

  it('should show favorites list when there are favorites', () => {
    const chatId = 12345;

    botFunctions.addToFavorites(chatId, 1);
    botFunctions.showFavorites(mockBot, chatId);

    expect(mockBot.sendMessage).toHaveBeenCalledWith(
      chatId,
      expect.any(String),
      expect.any(Object)
    );
  });
});

describe('showFavoriteProductDetails', () => {
  it('should export showFavoriteProductDetails function', () => {
    expect(typeof botFunctions.showFavoriteProductDetails).toBe('function');
  });

  it('should show favorite product details', () => {
    const chatId = 12345;
    const productId = 1;

    botFunctions.showFavoriteProductDetails(mockBot, chatId, productId);

    expect(mockBot.sendMessage).toHaveBeenCalledWith(
      chatId,
      expect.any(String),
      expect.any(Object)
    );
  });

  it('should handle non-existent product', () => {
    const chatId = 12345;
    const productId = 999;

    botFunctions.showFavoriteProductDetails(mockBot, chatId, productId);

    expect(mockBot.sendMessage).toHaveBeenCalledWith(
      chatId,
      'Товар не найден'
    );
  });
});

describe('handleCatalogCallbacks', () => {
  it('should export handleCatalogCallbacks function', () => {
    expect(typeof botFunctions.handleCatalogCallbacks).toBe('function');
  });

  it('should handle category selection callback', () => {
    const mockOn = jest.fn();
    const mockBotWithOn = {
      ...mockBot,
      on: mockOn
    };

    botFunctions.handleCatalogCallbacks(mockBotWithOn);

    const callbackHandler = mockOn.mock.calls[0][1];
    const callbackQuery = {
      message: { chat: { id: 12345 } },
      data: 'category_men',
      id: 'test-callback-id'
    };

    callbackHandler(callbackQuery);

    expect(mockBot.sendMessage).toHaveBeenCalled();
    expect(mockBot.answerCallbackQuery).toHaveBeenCalledWith('test-callback-id');
  });

  it('should handle product selection callback', () => {
    const mockOn = jest.fn();
    const mockBotWithOn = {
      ...mockBot,
      on: mockOn
    };

    botFunctions.handleCatalogCallbacks(mockBotWithOn);

    const callbackHandler = mockOn.mock.calls[0][1];
    const callbackQuery = {
      message: { chat: { id: 12345 } },
      data: 'product_men_1',
      id: 'test-callback-id'
    };

    callbackHandler(callbackQuery);

    expect(mockBot.sendMessage).toHaveBeenCalled();
    expect(mockBot.answerCallbackQuery).toHaveBeenCalledWith('test-callback-id');
  });

  it('should handle back to categories callback', () => {
    const mockOn = jest.fn();
    const mockBotWithOn = {
      ...mockBot,
      on: mockOn
    };

    botFunctions.handleCatalogCallbacks(mockBotWithOn);

    const callbackHandler = mockOn.mock.calls[0][1];
    const callbackQuery = {
      message: { chat: { id: 12345 } },
      data: 'back_to_categories',
      id: 'test-callback-id'
    };

    callbackHandler(callbackQuery);

    expect(mockBot.sendMessage).toHaveBeenCalledWith(
      12345,
      expect.stringContaining('VoguePoint'),
      expect.any(Object)
    );
    expect(mockBot.answerCallbackQuery).toHaveBeenCalledWith('test-callback-id');
  });

  it('should handle back to products callback', () => {
    const mockOn = jest.fn();
    const mockBotWithOn = {
      ...mockBot,
      on: mockOn
    };

    botFunctions.handleCatalogCallbacks(mockBotWithOn);

    const callbackHandler = mockOn.mock.calls[0][1];
    const callbackQuery = {
      message: { chat: { id: 12345 } },
      data: 'back_to_products_men',
      id: 'test-callback-id'
    };

    callbackHandler(callbackQuery);

    expect(mockBot.sendMessage).toHaveBeenCalled();
    expect(mockBot.answerCallbackQuery).toHaveBeenCalledWith('test-callback-id');
  });

  it('should handle size table selection callback', () => {
    const mockOn = jest.fn();
    const mockBotWithOn = {
      ...mockBot,
      on: mockOn
    };

    botFunctions.handleCatalogCallbacks(mockBotWithOn);

    const callbackHandler = mockOn.mock.calls[0][1];
    const callbackQuery = {
      message: { chat: { id: 12345 } },
      data: 'size_tshirts',
      id: 'test-callback-id'
    };

    callbackHandler(callbackQuery);

    expect(mockBot.sendMessage).toHaveBeenCalled();
    expect(mockBot.answerCallbackQuery).toHaveBeenCalledWith('test-callback-id');
  });

  it('should handle size consultation callback', () => {
    const mockOn = jest.fn();
    const mockBotWithOn = {
      ...mockBot,
      on: mockOn
    };

    botFunctions.handleCatalogCallbacks(mockBotWithOn);

    const callbackHandler = mockOn.mock.calls[0][1];
    const callbackQuery = {
      message: { chat: { id: 12345 } },
      data: 'size_consult',
      id: 'test-callback-id'
    };

    callbackHandler(callbackQuery);

    expect(mockBot.sendMessage).toHaveBeenCalled();
    expect(mockBot.answerCallbackQuery).toHaveBeenCalledWith('test-callback-id');
  });

  it('should handle back to categories list callback', () => {
    const mockOn = jest.fn();
    const mockBotWithOn = {
      ...mockBot,
      on: mockOn
    };

    botFunctions.handleCatalogCallbacks(mockBotWithOn);

    const callbackHandler = mockOn.mock.calls[0][1];
    const callbackQuery = {
      message: { chat: { id: 12345 } },
      data: 'back_to_categories_list',
      id: 'test-callback-id'
    };

    callbackHandler(callbackQuery);

    expect(mockBot.sendMessage).toHaveBeenCalled();
    expect(mockBot.answerCallbackQuery).toHaveBeenCalledWith('test-callback-id');
  });

  it('should handle back to sizetable callback', () => {
    const mockOn = jest.fn();
    const mockBotWithOn = {
      ...mockBot,
      on: mockOn
    };

    botFunctions.handleCatalogCallbacks(mockBotWithOn);

    const callbackHandler = mockOn.mock.calls[0][1];
    const callbackQuery = {
      message: { chat: { id: 12345 } },
      data: 'back_to_sizetable',
      id: 'test-callback-id'
    };

    callbackHandler(callbackQuery);

    expect(mockBot.sendMessage).toHaveBeenCalled();
    expect(mockBot.answerCallbackQuery).toHaveBeenCalledWith('test-callback-id');
  });

  it('should handle add to favorites callback', () => {
    const mockOn = jest.fn();
    const mockBotWithOn = {
      ...mockBot,
      on: mockOn
    };

    botFunctions.handleCatalogCallbacks(mockBotWithOn);

    const callbackHandler = mockOn.mock.calls[0][1];
    const callbackQuery = {
      message: { chat: { id: 12345 } },
      data: 'add_to_fav_1',
      id: 'test-callback-id'
    };

    callbackHandler(callbackQuery);

    expect(mockBot.answerCallbackQuery).toHaveBeenCalledWith('test-callback-id', { text: 'Товар добавлен в избранное! ❤️' });
  });

  it('should handle remove from favorites callback', () => {
    const mockOn = jest.fn();
    const mockBotWithOn = {
      ...mockBot,
      on: mockOn
    };

    botFunctions.handleCatalogCallbacks(mockBotWithOn);

    const callbackHandler = mockOn.mock.calls[0][1];
    const callbackQuery = {
      message: { chat: { id: 12345 } },
      data: 'remove_fav_1',
      id: 'test-callback-id'
    };

    callbackHandler(callbackQuery);

    expect(mockBot.answerCallbackQuery).toHaveBeenCalledWith('test-callback-id', { text: 'Товар удален из избранного 💔' });
    expect(mockBot.sendMessage).toHaveBeenCalled();
  });

  it('should handle favorite product callback', () => {
    const mockOn = jest.fn();
    const mockBotWithOn = {
      ...mockBot,
      on: mockOn
    };

    botFunctions.handleCatalogCallbacks(mockBotWithOn);

    const callbackHandler = mockOn.mock.calls[0][1];
    const callbackQuery = {
      message: { chat: { id: 12345 } },
      data: 'fav_product_1',
      id: 'test-callback-id'
    };

    callbackHandler(callbackQuery);

    expect(mockBot.sendMessage).toHaveBeenCalled();
    expect(mockBot.answerCallbackQuery).toHaveBeenCalledWith('test-callback-id');
  });

  it('should handle clear favorites callback', () => {
    const mockOn = jest.fn();
    const mockBotWithOn = {
      ...mockBot,
      on: mockOn
    };

    botFunctions.handleCatalogCallbacks(mockBotWithOn);

    const callbackHandler = mockOn.mock.calls[0][1];
    const callbackQuery = {
      message: { chat: { id: 12345 } },
      data: 'clear_favorites',
      id: 'test-callback-id'
    };

    callbackHandler(callbackQuery);

    expect(mockBot.answerCallbackQuery).toHaveBeenCalledWith('test-callback-id', { text: 'Все товары удалены из избранного' });
    expect(mockBot.sendMessage).toHaveBeenCalled();
  });

  it('should handle back to favorites callback', () => {
    const mockOn = jest.fn();
    const mockBotWithOn = {
      ...mockBot,
      on: mockOn
    };

    botFunctions.handleCatalogCallbacks(mockBotWithOn);

    const callbackHandler = mockOn.mock.calls[0][1];
    const callbackQuery = {
      message: { chat: { id: 12345 } },
      data: 'back_to_favorites',
      id: 'test-callback-id'
    };

    callbackHandler(callbackQuery);

    expect(mockBot.sendMessage).toHaveBeenCalled();
    expect(mockBot.answerCallbackQuery).toHaveBeenCalledWith('test-callback-id');
  });
});

describe('Command Setup Functions', () => {
  it('should export command setup functions', () => {
    expect(typeof botFunctions.setupCatalogCommand).toBe('function');
    expect(typeof botFunctions.setupSizeTableCommand).toBe('function');
    expect(typeof botFunctions.setupHeartCommand).toBe('function');
  });

  it('should setup catalog command', () => {
    const mockOnText = jest.fn();
    const mockBot = { onText: mockOnText };

    botFunctions.setupCatalogCommand(mockBot);

    expect(mockOnText).toHaveBeenCalledWith(/\/catalog/, expect.any(Function));
  });

  it('should setup sizetable command', () => {
    const mockOnText = jest.fn();
    const mockBot = { onText: mockOnText };

    botFunctions.setupSizeTableCommand(mockBot);

    expect(mockOnText).toHaveBeenCalledWith(/\/sizetable/, expect.any(Function));
  });

  it('should setup heart command', () => {
    const mockOnText = jest.fn();
    const mockBot = { onText: mockOnText };

    botFunctions.setupHeartCommand(mockBot);

    expect(mockOnText).toHaveBeenCalledWith(/\/heart/, expect.any(Function));
  });
});