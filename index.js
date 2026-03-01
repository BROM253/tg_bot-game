const TelegramApi = require('node-telegram-bot-api')

const {gameOptions, againOptions} = require('./options')

const token ='8693719307:AAFECCfU5-opDLW4ZZThrZRsBxT0RY-iFms'

const bot = new TelegramApi(token, {polling: true})

const chats = {}


const startGame = async (chatId) => {
     await bot.sendMessage(chatId, 'Сейчас я загадаю цифру от 0 до 9, а ты должен её отгадать!)')
     const randomNumber = Math.floor(Math.random() * 10)
     chats[chatId] = randomNumber;
     await bot.sendMessage(chatId, 'Отгадывай)', gameOptions);
}

const start = () => {
    bot.setMyCommands([
    {command: '/start', description: 'Начальное приветствие'},
    {command: '/info', description: 'Получить информацию о пользователе'},
    {command: '/game', description: 'игра отгадай цифру'},
    ])

    bot.on('message', async msg => { 
        const text = msg.text;
        const chatId = msg.chat.id;

    if (text === '/start') {
        await bot.sendSticker(chatId, 'https://tlgrm.ru/_/stickers/5a7/cb3/5a7cb3d0-bca6-3459-a3f0-5745d95d54b7/1.webp');
        return bot.sendMessage(chatId, `добро пожаловать а телеграм бота Чёрного и Рыбки`);
    }
    if (text === '/info') {
        return bot.sendMessage(chatId, `тебя зовут ${msg.from.first_name} ${msg.from.last_name}`);
    }

    if (text === '/game'){
       return startGame(chatId);
    }
    return bot.sendMessage(chatId, 'я тебя не понимаю(')
    })

    bot.on('callback_query', async msg => {
        const data = msg.data;
        const chatId = msg.message.chat.id;
        if (data === '/again') {
            return startGame (chatId);
        }
        if(Number(data) === chats[chatId]) {
            return await bot.sendMessage(chatId, `Поздравляю, ты отгадал цифру ${chats[chatId]}`, againOptions)
        } else {
            return await bot.sendMessage(chatId, `К сожалению ты не отгадал, я загадал цифру ${chats[chatId]}`, againOptions)
        }
    })
}

start ()