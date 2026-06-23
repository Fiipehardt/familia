// Configurações do Convite Secreto de Aniversário do Rodrigo
const CONFIG = {
  // Nome do convidado exclusivo para este link/pasta
  convidado: "Letiane",

  // Detalhes do evento exibidos na tela final
  evento: {
    data: "Sábado • 27/06/2026",
    horario: "16h00",
    local: "Travessa Papa João Paulo 1º, Nº 55 - Pirahy",
    encerramento: "",
    atividades: [
      { emoji: "🍕", texto: "Comida" },
      { emoji: "🎮", texto: "Jogos" },
      { emoji: "😂", texto: "Resenha" }
    ],
    oQueLevar: []
  },

  // Configurações das perguntas da missão
  perguntas: [
    {
      id: 1,
      titulo: "Qual é o nick que o Rodrigo usa nos jogos?",
      correta: "Ron",
      incorretas: ["GhostHunter", "Rodrigo123", "BRMaster"]
    },
    {
      id: 2,
      titulo: "Qual jogo o Rodrigo mais gosta atualmente?",
      correta: "Roblox",
      incorretas: ["Minecraft", "Lego", "FIFA"]
    },
    {
      id: 3,
      titulo: "Você está preparado para sobreviver a uma noite inteira de resenha?",
      // Esta pergunta aceita qualquer resposta
      correta: null, 
      opcoes: ["Sempre 😎", "Claro!", "Já estou arrumando a mochila."]
    }
  ],

  // URL do Discord Webhook para notificação em tempo real (opcional)
  // Cole o seu Webhook do Discord aqui se quiser receber as confirmações de presença direto no seu servidor!
  discordWebhookUrl: ""
};

// Exportar configuração para o escopo global ou uso interno
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}
