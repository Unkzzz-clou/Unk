console.log('🔥 VERSION CORREGIDA DEL BOT CARGADA 🔥');

const {
  Client,
  GatewayIntentBits,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  EmbedBuilder
} = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers
  ]
});

// --- CONFIGURACIÓN ---
const ROLE_ID = '1465581105389371443';
const LOG_CHANNEL_ID = '1465596127977013342';
const ROLE_ACEPTO = '1465873616922087558';
const ROLE_MM_INFO = '1465831159123677304';

// --- BASE DE DATOS DE PRECIOS Y ALIAS ---
const brainlots = {
  sis: { name: 'Las sis', baseM: 17.5, basePrice: 1, multiplier: 0.02 },
  taco: { name: 'Tacorita bicicleta', baseM: 16.5, basePrice: 2, multiplier: 0.01 },
  dino: { name: 'Nuclearo dinossauro', baseM: 15, basePrice: 3, multiplier: 0.01 },
  bros: { name: 'Los bros', baseM: 24, basePrice: 3, multiplier: 0.01 },
  hots: { name: 'Los hotspotsitos', baseM: 20, basePrice: 5, multiplier: 0.01 },
  kepat: { name: 'Ketupat kepat', baseM: 35, basePrice: 4, multiplier: 0.01 },
  tral: { name: 'Tralaledon', baseM: 27.5, basePrice: 6, multiplier: 0.02 },
  mustu: { name: 'Ketchuru and musturu', baseM: 42.5, basePrice: 6.5, multiplier: 0.02 },
  sup: { name: 'La supreme combinasion', baseM: 40, basePrice: 32, multiplier: 0.11 },
  ext: { name: 'La extinct grande', baseM: 23.5, basePrice: 2, multiplier: 0.01 },
  spag: { name: 'Spaghetti tualetti', baseM: 60, basePrice: 2.5, multiplier: 0.01 },
  vicio: { name: 'Celularcini viciosini', baseM: 22.5, basePrice: 2.5, multiplier: 0.02 },
  worl: { name: 'W or L', baseM: 30, basePrice: 3, multiplier: 0.01 },
  evil: { name: 'Eviledon', baseM: 31.5, basePrice: 3, multiplier: 0.01 },
  taco2: { name: 'Los tacoritas', baseM: 32, basePrice: 5, multiplier: 0.01 },
  prim: { name: 'Los primos', baseM: 31, basePrice: 5, multiplier: 0.01 },
  sahur: { name: 'Tictac sahur', baseM: 37.5, basePrice: 5, multiplier: 0.02 },
  gara: { name: 'Garama and madundung', baseM: 50, basePrice: 12, multiplier: 0.03 },
  drag: { name: 'Dragon cannelloni', baseM: 250, basePrice: 80, multiplier: 0.04 },
  pug: { name: 'Los puggies', baseM: 30, basePrice: 1, multiplier: 0.01 },
  mmp: { name: 'Money money puggy', baseM: 21, basePrice: 1.5, multiplier: 0.01 },
  orca: { name: 'Orcaledon', baseM: 40, basePrice: 2, multiplier: 0.01 },
  spook: { name: 'La spooky grande', baseM: 24.5, basePrice: 2, multiplier: 0.01 },
  tang: { name: 'Tang tang kelentang', baseM: 33.5, basePrice: 3, multiplier: 0.02 },
  chili: { name: 'Chillin chili', baseM: 25, basePrice: 5, multiplier: 0.01 },
  sec: { name: 'La secret combinasion', baseM: 125, basePrice: 7, multiplier: 0.01 },
  fra: { name: 'Fragrama and chocrama', baseM: 100, basePrice: 12, multiplier: 0.01 },
  bf: { name: 'Burguro and fryuro', baseM: 150, basePrice: 18, multiplier: 0.01 },
  eleph: { name: 'Strawberry elephant', baseM: 350, basePrice: 700, multiplier: 0.30 },
  spags: { name: 'Los spaghettis', baseM: 70, basePrice: 3, multiplier: 0.01 },
  queso: { name: 'Chipso and queso', baseM: 25, basePrice: 3.5, multiplier: 0.02 },
  ltc: { name: 'La taco combinasion', baseM: 35, basePrice: 4, multiplier: 0.01 },
  fish: { name: 'Fishino clownino', baseM: 15.5, basePrice: 10, multiplier: 0.01 },
  spump: { name: 'Spooky and pumpky', baseM: 80, basePrice: 12, multiplier: 0.01 },
  casa: { name: 'La casa boo', baseM: 100, basePrice: 14, multiplier: 0.03 },
  moby: { name: 'Capitano moby', baseM: 160, basePrice: 28, multiplier: 0.02 },
  head: { name: 'Headless horseman', baseM: 175, basePrice: 460, multiplier: 0.25 },
  meow: { name: 'Meowl', baseM: 400, basePrice: 500, multiplier: 0.30 },
  jolly: { name: 'La jolly grande', baseM: 30, basePrice: 2, multiplier: 0.01 },
  swaggy: { name: 'Swaggy bros', baseM: 40, basePrice: 3, multiplier: 0.01 },
  lavado: { name: 'Lavadorito spinito', baseM: 45, basePrice: 6, multiplier: 0.02 },
  ginger: { name: 'La ginger sekolah', baseM: 75, basePrice: 5, multiplier: 0.02 },
  f67: { name: 'Festive 67', baseM: 67, basePrice: 14, multiplier: 0.01 },
  jsahur: { name: 'Jolly jolly sahur', baseM: 45, basePrice: 10, multiplier: 0.01 },
  gerat: { name: 'Ginger gerat', baseM: 75, basePrice: 18, multiplier: 0.03 },
  rein: { name: 'Reinito sleiguito', baseM: 140, basePrice: 30, multiplier: 0.02 },
  cooki: { name: 'Cooki and milki', baseM: 155, basePrice: 25, multiplier: 0.01 },
  dgin: { name: 'Dragon Gingerini', baseM: 300, basePrice: 100, multiplier: 0.04 }
};

const alias = {
  'lassis': 'sis', 'ls': 'sis', 'sis': 'sis', 'lasi': 'sis',
  'tacoritabicicleta': 'taco', 'tb': 'taco', 'taco': 'taco', 'bici': 'taco',
  'nuclearodinossauro': 'dino', 'nd': 'dino', 'nuclear': 'dino', 'dino': 'dino',
  'losbros': 'bros', 'lb': 'bros', 'bros': 'bros', 'br': 'bros',
  'loshotspositos': 'hots', 'lhp': 'hots', 'hots': 'hots', 'positos': 'hots',
  'ketupatkepat': 'kepat', 'kk': 'kepat', 'ketupat': 'kepat', 'kepat': 'kepat',
  'tralaledon': 'tral', 'tr': 'tral', 'tralale': 'tral', 'tral': 'tral',
  'ketchuruandmusturu': 'mustu', 'km': 'mustu', 'musturu': 'mustu', 'ketchuru': 'mustu',
  'lasupremecombinasion': 'sup', 'lsc': 'sup', 'supreme': 'sup', 'sup': 'sup',
  'laextinctgrande': 'ext', 'leg': 'ext', 'extinct': 'ext', 'ext': 'ext',
  'spaghettitualetti': 'spag', 'st': 'spag', 'spaghetti': 'spag', 'tua': 'spag',
  'celularciniviciosini': 'vicio', 'ccv': 'vicio', 'celular': 'vicio', 'vicio': 'vicio',
  'worl': 'worl', 'w': 'worl',
  'eviledon': 'evil', 'ev': 'evil', 'evil': 'evil', 'edon': 'evil',
  'lostacoritas': 'taco2', 'lt': 'taco2', 'tacoritas': 'taco2', 'taco2': 'taco2',
  'losprimos': 'prim', 'lp': 'prim', 'primos': 'prim', 'prim': 'prim',
  'tictacsahur': 'sahur', 'ts': 'sahur', 'tictac': 'sahur', 'sahur': 'sahur',
  'garamaandmadundung': 'gara', 'gm': 'gara', 'garama': 'gara', 'madundung': 'gara',
  'dragoncannelloni': 'drag', 'dc': 'drag', 'dragon': 'drag', 'drag': 'drag',
  'puggies': 'pug', 'lospuggies': 'pug', 'pug': 'pug',
  'moneymoneypuggy': 'mmp', 'mmp': 'mmp', 'puggy': 'mmp', 'money': 'mmp',
  'orcaledon': 'orca', 'orca': 'orca',
  'laspookygrande': 'spook', 'spooky': 'spook', 'spook': 'spook', 'spookygrande': 'spook', 'lsg': 'spook',
  'tangtangkelentang': 'tang', 'ttk': 'tang', 'kelentang': 'tang', 'tang': 'tang',
  'chillinchili': 'chili', 'cc': 'chili', 'chili': 'chili', 'chill': 'chili',
  'lassecretcombinasion': 'sec', 'lsec': 'sec', 'secret': 'sec', 'sec': 'sec',
  'fragrama': 'fra', 'fac': 'fra', 'chocrama': 'fra', 'fc': 'fra',
  'burguroandfryuro': 'bf', 'bf': 'bf', 'burguro': 'bf', 'fryuro': 'bf',
  'strawberryelephant': 'eleph', 'se': 'eleph', 'straw': 'eleph', 'elephant': 'eleph',
  'spaghettis': 'spags', 'losspaghettis': 'spags', 'spag': 'spags',
  'chipsoandqueso': 'queso', 'cq': 'queso', 'chipso': 'queso', 'queso': 'queso',
  'latacocombinasion': 'ltc', 'ltc': 'ltc', 'tacocomb': 'ltc',
  'fishinoclownino': 'fish', 'fishino': 'fish', 'clownino': 'fish',
  'spookyandpumpky': 'spump', 'pumpky': 'spump', 'spump': 'spump', 'spookypump': 'spump', 'sp': 'spump',
  'lacasa': 'casa', 'boo': 'casa', 'casa': 'casa', 'lcb': 'casa',
  'capitano': 'moby', 'cm': 'moby', 'moby': 'moby',
  'headless': 'head', 'hh': 'head', 'horseman': 'head', 'head': 'head',
  'meowl': 'meow', 'meow': 'meow', 'meo': 'meow', 'miau': 'meow',
  'lajollygrande': 'jolly', 'jolly': 'jolly', 'ljg': 'jolly',
  'lavadoritospinito': 'lavado', 'lavadorito': 'lavado', 'spinito': 'lavado',
  'cookiandmilki': 'cooki', 'cooki': 'cooki', 'milki': 'cooki', 'cam': 'cooki',
  'swaggy': 'swaggy', 'f67': 'f67', 'jsahur': 'jsahur', 'gerat': 'gerat', 
  'rein': 'rein', 'dgin': 'dgin', 'ginger': 'ginger'
};

client.once('ready', () => {
  console.log(`✅ Bot encendido como ${client.user.tag}`);
});

// --- EVENTO DE MENSAJES PRINCIPAL ---
client.on('messageCreate', async message => {
  if (message.author.bot) return;

  const content = message.content.toLowerCase();
  const args = message.content.trim().split(/\s+/);
  const command = args[0].toLowerCase();

  // COMANDO ?HOWTOES
  if (content === '?howtoes') {
    const howtoEmbed = new EmbedBuilder()
      .setColor('#ff0022')
      .setTitle('¿Quieres aprender a como estafar? 🤔')
      .setDescription([
        '🔒 **Verificación obligatoria**',
        'Asegúrate de estar verificado en el canal **#verify** para acceder a todos los canales.',
        '',
        '🔒 **Busca victimas**',
        'Busca victimas en otros servers o personas de aca si no tienen el rol ordered from site.',
        '',
        '🧑‍💼 **diles que aqui usan Middleman**',
        'Diles que usen middleman de este servidor para mayor seguridad.',
        '',
        '🕵️ **Asistencia**',
        'Te ayudaremos a asegurar el objeto durante el tradeo.',
        '',
        '✅ **Reparto de Ganancias**',
        'Una vez realizado recibirás tu parte.',
        '',
        '🤝 Tu y el middleman se repartirán los objetos según lo acordado.'
      ].join('\n'))
      .setFooter({ text: 'hitting' })
      .setTimestamp();

    return message.channel.send({ embeds: [howtoEmbed] });
  }

  // COMANDO !MMINFO
  if (command === '!mminfo') {
    if (!message.member.roles.cache.has(ROLE_MM_INFO)) {
      return message.reply('❌ No tienes el rol necesario para usar este comando.');
    }

    const embedMM = new EmbedBuilder()
      .setTitle('🛡️ ¿Qué es un Middleman (MM)?')
      .setDescription('Un **Middleman** es una persona de confianza que toma los objetos de ambas personas en un trade. De esta manera, ninguna de las partes tiene que correr el riesgo de ir primero.\n\n' +
                       '**✨ Ejemplo - Steal a Brainrot:**\n' +
                       '🔹 Ambos entrarán uno por uno al servidor, no al mismo tiempo.\n' +
                       '🔹 Entregarán su parte del trade por separado.\n' +
                       '🔹 Una vez que el Middleman tenga ambas partes del trade, las entregará a ambos.\n\n' +
                       '✅ Muchos usuarios han utilizado con éxito este servicio antes, puedes encontrar pruebas en el canal de proofs.')
      .setColor(0x5865F2)
      .setImage('https://media.discordapp.net/attachments/1424174519492415559/1424461512587612321/18_sin_titulo_20251005152106.png?ex=697ba529&is=697a53a9&hm=a036951bcad42a3324ef77c3c0dcf39dccbb025c1badd9b5bb9a319947472c10&=&format=webp&quality=lossless&width=1064&height=552')
      .setFooter({ text: 'Seguridad y Confianza', iconURL: message.guild.iconURL() })
      .setTimestamp();

    await message.channel.send({ embeds: [embedMM] });
    return message.delete().catch(() => {});
  }

  // COMANDO HITS
  if (content === ',hits' || content === '!hits' || content === '?hits') {
    const embed = new EmbedBuilder()
      .setColor('#ff3b3b')
      .setTitle('❗ Has sido estafado ❗')
      .setDescription([
        '📌 Pero no todo son malas noticias',
        'puedes unirte a nosotros',
        '',
        '1️⃣ Encuentra a una persona (de cualquier juego).',
        '2️⃣ Dile que aquí usamos middleman confiables.',
        '3️⃣ El middleman te apoyará y las ganancias se repartirán 50/50.',
        '',
        '📢 **¿Por qué unirte?**',
        '・Recupera lo perdido rápidamente.',
        '・Consigue mejores ítems.',
        '',
        '⚠️ **Único requisito**',
        'Compartir lo obtenido 50/50 con el middleman.',
        'algunos middleman te dan el 100% si asi lo desean',
      ].join('\n'))
      .setFooter({ text: 'Sistema de Hits • Roblox' })
      .setTimestamp();

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId('accept_hits').setLabel('Aceptar').setStyle(ButtonStyle.Success),
      new ButtonBuilder().setCustomId('leave_hits').setLabel('Salir del server').setStyle(ButtonStyle.Danger)
    );

    return message.channel.send({ embeds: [embed], components: [row] });
  }

  // COMANDO ?TRADES
  if (content === '?trades') {
    const tradeEmbed = new EmbedBuilder()
      .setColor('#00FFAE')
      .setTitle('🔄 **NUEVA SOLICITUD DE TRADE** 🔄')
      .setDescription(`¡Hola! Por favor, respondan estas preguntas para iniciar:`)
      .addFields(
        { name: '📦 1. ¿Cuál será tu parte del tradeo?', value: '*(Especifica ítems o cantidad)*', inline: false },
        { name: '👤 2. ¿Cuál es tu user de Roblox?', value: '*(Escríbelo correctamente)*', inline: false },
        { name: '🔗 3. ¿Puedes unirte por link?', value: '*(Sí / No)*', inline: false }
      )
      .setFooter({ text: 'Sistema de Trades • Responde debajo' })
      .setTimestamp();

    return message.channel.send({ embeds: [tradeEmbed] });
  }

  // COMANDO ?ACEPTO
  if (command === '?acepto') {
    if (!message.member.roles.cache.has(ROLE_ACEPTO)) return;

    const garantiaEmbed = new EmbedBuilder()
      .setColor('#FFD700')
      .setTitle('🛡️ **GARANTÍA ACTIVADA: DORADO.GG** 🛡️')
      .setDescription([
        '✅ **Has activado la garantía de Dorado.gg.**',
        '',
        'A partir de ahora, estás cubierto por nuestro sistema de protección.',
        '',
        '⚠️ **IMPORTANTE:**',
        'Si surge cualquier inconveniente, abre un ticket de soporte inmediatamente.',
        '',
        '🛡️ *Tu seguridad es nuestra prioridad.*'
      ].join('\n'))
      .setImage('https://cdn.newsroom.gg/medium/000/020/638/n1Ha82VtlW-.png')
      .setFooter({ text: 'Protección Dorado.gg • Trade Seguro' })
      .setTimestamp();

    return message.channel.send({ embeds: [garantiaEmbed] });
  }

  // COMANDO !PRICE
  if (command === '!price') {
    if (args.length < 3) {
      return message.reply('❌ **Uso:** `!price <nombre> <millones>`');
    }

    const inputName = args[1].toLowerCase();
    const M = parseFloat(args[2]);
    const characterId = alias[inputName];
    const character = brainlots[characterId];

    if (!character) return message.reply('❌ Personaje no encontrado.');
    if (isNaN(M)) return message.reply('❌ Introduce un número válido.');

    const { baseM, basePrice, multiplier, name } = character;

    if (M < baseM) {
      return message.reply(`⚠️ El mínimo para **${name}** es de **${baseM}M**.`);
    }

    const price = (M - baseM) * multiplier + basePrice;

    const priceEmbed = new EmbedBuilder()
      .setColor('#00FFAE')
      .setTitle(`📊 ${name.toUpperCase()}`)
      .setDescription([
        '━━━━━━━━━━━━━━━━━━',
        `🔹 **Millones:** ${M}M`,
        `💰 **Precio Total:** $${price.toFixed(2)}`,
        '━━━━━━━━━━━━━━━━━━'
      ].join('\n'))
      .setFooter({ text: 'Calculadora de precios' })
      .setTimestamp();

    return message.reply({ embeds: [priceEmbed] });
  }
});

// --- INTERACCIONES DE BOTONES ---
client.on('interactionCreate', async interaction => {
  if (!interaction.isButton()) return;
  const member = await interaction.guild.members.fetch(interaction.user.id);

  if (interaction.customId === 'accept_hits') {
    if (member.roles.cache.has(ROLE_ID)) return interaction.reply({ content: '🛡️ Ya tienes el rol.', ephemeral: true });
    await member.roles.add(ROLE_ID);
    await interaction.reply({ content: '✅ Rol otorgado correctamente.', ephemeral: true });
    
    const logChannel = interaction.guild.channels.cache.get(LOG_CHANNEL_ID);
    if (logChannel) logChannel.send(`📢 **${interaction.user.tag}** recibió el rol HITTER`);
  }

  if (interaction.customId === 'leave_hits') {
    if (member.roles.cache.has(ROLE_ID)) return interaction.reply({ content: '🛡️ Ya tienes el rol, esta opción no te afecta.', ephemeral: true });
    await interaction.reply({ content: '👋 Has decidido salir del servidor.', ephemeral: true });
    setTimeout(() => { member.kick('Usuario sin rol presionó salir').catch(console.error); }, 1000);
  }
});


client.login(process.env.TOKEN);