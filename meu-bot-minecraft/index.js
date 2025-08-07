// ========================
// DEPENDÊNCIAS
// ========================
const mineflayer = require('mineflayer');
const express = require('express');

// ========================
// CONFIGURAÇÕES DO BOT
// ========================
const botConfig = {
  host: 'Dudustr10-E1xD.aternos.me',
  port: 44259,
  username: 'Anime_last_stand',
  version: '1.21.5',
  checkTimeoutInterval: 30000,
  hideErrors: false
};

// ========================
// SERVIDOR WEB (keep-alive)
// ========================
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('✅ Bot está online!');
});

app.listen(port, () => {
  console.log(`🟢 Servidor web rodando na porta ${port}`);
});

// ========================
// FUNÇÃO DE TEMPO ATÉ 22H
// ========================
function calcularTempoAte22() {
  const agora = new Date();
  const agoraBrasil = new Date(agora.getTime() - (3 * 60 * 60 * 1000));
  const hoje22h = new Date(agoraBrasil);
  hoje22h.setHours(22, 0, 0, 0);

  if (agoraBrasil >= hoje22h) {
    hoje22h.setDate(hoje22h.getDate() + 1);
  }

  return hoje22h - agora;
}

// ========================
// CRIAÇÃO DO BOT
// ========================
function criarBot() {
  console.log('🤖 Criando bot...');
  const bot = mineflayer.createBot(botConfig);

  bot.once('login', () => {
    console.log('✅ Bot conectado!');
    const tempo = calcularTempoAte22();
    const horas = Math.floor(tempo / 3600000);
    const mins = Math.floor((tempo % 3600000) / 60000);
    console.log(`⏰ Ficará online por: ${horas}h ${mins}min`);

    setTimeout(() => {
      console.log('⏰ 22:00! Desconectando...');
      bot.quit('Horário limite');
      process.exit(0);
    }, tempo);
  });

  bot.on('spawn', () => {
    console.log('🎮 Bot entrou no mundo!');
    setTimeout(() => bot.chat('Bot conectado até 22:00!'), 2000);
  });

  bot.on('error', (err) => {
    console.error('❌ Erro:', err.message);
    setTimeout(criarBot, 5000);
  });

  bot.on('end', () => {
    const agora = new Date();
    const hora = (agora.getTime() - (3 * 60 * 60 * 1000)) / 1000 / 60 / 60 % 24;
    if (!(hora >= 22 || hora < 6)) {
      setTimeout(criarBot, 5000);
    }
  });

  // Anti-AFK
  setInterval(() => {
    if (bot?.entity) {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 200);
    }
  }, 120000);

  return bot;
}

// ========================
// INICIAR TUDO
// ========================
console.log('🚀 Iniciando bot...');
criarBot();