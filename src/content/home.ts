import type { Lang } from "@/lib/site";

const en = {
  title: "ChessIA: play chess against AI on iPhone and iPad",
  description:
    "Play on a walnut and maple board against the AI built into your device, or against GPT, Claude, DeepSeek or Kimi with your own API key.",
  nav: { device: "On device", cloud: "Cloud rivals", board: "The board", games: "Your games" },
  hero: {
    tagline: "Chess meets AI",
    title: "Can you beat the AI?",
    lead: "Sit down at a walnut and maple board and play the AI built into your iPhone or iPad. Or bring your own API key and face GPT, Claude, DeepSeek or Kimi.",
    needs: "For iPhone and iPad with iOS 26 or later",
    boardLabel:
      "The ChessIA board with the last three moves of a famous game: the white queen gives itself up on b8, the knight takes it, and the rook mates on d8.",
    game: "Morphy’s finish, Paris 1858",
    moves: ["16. Qb8+", "Nxb8", "17. Rd8#"],
    replay: "Replay",
  },
  device: {
    title: "One rival never leaves your device.",
    lead: "ChessIA plays through Apple Foundation Models, the language model that comes with Apple Intelligence. It needs no key and no connection, and nothing about your game is sent anywhere.",
    modesTitle: "Three ways to play it",
    modes: [
      { piece: "bishop", name: "Coach", text: "A calm game, with a short tip on a card as it develops." },
      { piece: "knight", name: "Challenger", text: "Sharper replies that punish a loose move." },
      { piece: "queen", name: "Analyst", text: "Reads the patterns in your play and explains mistakes." },
    ],
    tipCaption: "The coach card, six moves in",
    needs: "The on-device rival needs a device with Apple Intelligence.",
    phoneAlt: "Choose Your Rival screen in ChessIA, with Apple Foundation Models and its Coach, Challenger and Analyst modes",
    tipAlt: "Coach card in ChessIA: Develop cleanly. Own the center before you launch tactics.",
  },
  cloud: {
    title: "Four more are waiting in the cloud.",
    lead: "Connect with your own API key and pick who takes the other chair. The provider charges your account for what you use.",
    providers: [
      { name: "OpenAI", model: "GPT", tone: "openai" },
      { name: "Anthropic", model: "Claude", tone: "anthropic" },
      { name: "DeepSeek", model: "DeepSeek", tone: "deepseek" },
      { name: "Moonshot AI", model: "Kimi", tone: "moonshot" },
    ],
    keyTitle: "What happens to your key",
    key: [
      "You paste it once.",
      "ChessIA checks it with the provider before saving it.",
      "It is stored in the device Keychain, and you can delete it in Settings.",
    ],
    keyLink: "How to get a key",
    engineTitle: "If the AI goes quiet, the game goes on.",
    engine: "When a rival doesn’t answer, ChessIA’s own chess engine plays a real move and tells you so on screen:",
    engineQuote: "No answer from the AI. The ChessIA engine made this move.",
    shotAlt: "Cloud Rivals list in ChessIA: OpenAI, Anthropic, DeepSeek and Moonshot AI, each marked as needing an API key",
  },
  board: {
    title: "Walnut, maple and a little brass.",
    lead: "The board and its turned pieces are rendered from a 3D model, down to the grain. Pieces slide to their square and settle there.",
    features: [
      { name: "Tap or drag", text: "Lift a piece and its legal squares light up." },
      { name: "Feel each capture", text: "The board animates it and your iPhone answers with haptics." },
      { name: "Change your mind", text: "Undo a move, or resign when the position is lost." },
      { name: "Promote", text: "Reach the last rank and choose queen, rook, bishop or knight." },
    ],
    talkTitle: "It has opinions, too.",
    talk: "Your rival comments on the game in short speech bubbles while you play.",
    boardAlt: "Close view of the ChessIA board with a knight selected on c3 and its legal squares marked in gold",
    bubbleAlt: "A rival in ChessIA says: Good move. But watch what I do next.",
  },
  games: {
    title: "Get up from the table whenever you like.",
    lead: "ChessIA saves the game after every move. The home screen keeps it ready, on the same position, for when you come back.",
    history: "Finished games go into your history with their result.",
    reminders: "If you want a nudge, turn on daily reminders in Settings. ChessIA asks for permission only then.",
    homeAlt: "ChessIA home screen with a Continue Game card after 18 moves",
    victoryAlt: "ChessIA victory screen: White wins by checkmate",
  },
  privacy: {
    title: "What leaves your iPhone",
    lead: "ChessIA has no accounts, no ads and no trackers. The developer collects no data. What travels depends only on who you play.",
    rows: [
      { who: "On-device rival", what: "Nothing." },
      {
        who: "Cloud rival",
        what: "The board position, the legal moves, the move history and a short request for a comment. They go straight to the provider you chose, with your key.",
      },
      { who: "Your games and settings", what: "Nothing. They stay on the device." },
    ],
    link: "Read the privacy policy",
    phoneAlt: "ChessIA Settings with API keys for each provider and the daily reminders switch",
  },
  final: { title: "Your move.", text: "One purchase. No ads and no in-app purchases." },
};

export type HomeCopy = typeof en;

const es: HomeCopy = {
  title: "ChessIA: juega ajedrez contra la IA en iPhone y iPad",
  description:
    "Juega en un tablero de nogal y arce contra la IA integrada en tu dispositivo, o contra GPT, Claude, DeepSeek o Kimi con tu propia clave API.",
  nav: { device: "En el dispositivo", cloud: "En la nube", board: "El tablero", games: "Tus partidas" },
  hero: {
    tagline: "Ajedrez con IA",
    title: "¿Puedes vencer a la IA?",
    lead: "Siéntate ante un tablero de nogal y arce y juega contra la IA integrada en tu iPhone o iPad. O trae tu propia clave API y enfréntate a GPT, Claude, DeepSeek o Kimi.",
    needs: "Para iPhone y iPad con iOS 26 o posterior",
    boardLabel:
      "El tablero de ChessIA con las tres últimas jugadas de una partida famosa: la dama blanca se entrega en b8, el caballo la captura y la torre da mate en d8.",
    game: "El final de Morphy, París 1858",
    moves: ["16. Db8+", "Cxb8", "17. Td8#"],
    replay: "Repetir",
  },
  device: {
    title: "Un rival que nunca sale de tu dispositivo.",
    lead: "ChessIA juega con Apple Foundation Models, el modelo de lenguaje que viene con Apple Intelligence. No necesita clave ni conexión, y nada de tu partida se envía a ningún lado.",
    modesTitle: "Tres formas de jugar",
    modes: [
      { piece: "bishop", name: "Entrenador", text: "Una partida tranquila, con un consejo breve en una tarjeta." },
      { piece: "knight", name: "Retador", text: "Respuestas más agudas que castigan los descuidos." },
      { piece: "queen", name: "Analista", text: "Lee los patrones de tu juego y explica los errores." },
    ],
    tipCaption: "La tarjeta del entrenador, en la jugada seis",
    needs: "El rival en el dispositivo necesita un equipo con Apple Intelligence.",
    phoneAlt: "Pantalla para elegir rival en ChessIA, con Apple Foundation Models y sus modos Entrenador, Retador y Analista (en inglés)",
    tipAlt: "Tarjeta del entrenador en ChessIA, en inglés: desarrolla con orden y domina el centro antes de lanzar tácticas",
  },
  cloud: {
    title: "Otros cuatro te esperan en la nube.",
    lead: "Conéctate con tu propia clave API y decide quién ocupa la otra silla. El proveedor cobra en tu cuenta lo que uses.",
    providers: en.cloud.providers,
    keyTitle: "Qué pasa con tu clave",
    key: [
      "La pegas una sola vez.",
      "ChessIA la comprueba con el proveedor antes de guardarla.",
      "Se guarda en el Llavero del dispositivo y puedes eliminarla en Ajustes.",
    ],
    keyLink: "Cómo conseguir una clave",
    engineTitle: "Si la IA se queda callada, la partida sigue.",
    engine: "Cuando un rival no responde, el motor de ajedrez de ChessIA hace una jugada de verdad y te lo dice en pantalla:",
    engineQuote: "La IA no respondió. Esta jugada es del motor de ChessIA.",
    shotAlt: "Lista de rivales en la nube de ChessIA: OpenAI, Anthropic, DeepSeek y Moonshot AI, cada uno con el aviso de que necesita una clave API (en inglés)",
  },
  board: {
    title: "Nogal, arce y un poco de latón.",
    lead: "El tablero y sus piezas torneadas se renderizaron a partir de un modelo 3D, con todo y la veta. Las piezas se deslizan hasta su casilla y ahí se asientan.",
    features: [
      { name: "Toca o arrastra", text: "Levanta una pieza y se marcan sus casillas legales." },
      { name: "Siente cada captura", text: "El tablero la anima y tu iPhone responde con vibración." },
      { name: "Cambia de idea", text: "Deshaz una jugada, o ríndete cuando la posición esté perdida." },
      { name: "Corona", text: "Llega a la última fila y elige dama, torre, alfil o caballo." },
    ],
    talkTitle: "También opina.",
    talk: "Tu rival comenta la partida en globos breves mientras juegas.",
    boardAlt: "Vista cercana del tablero de ChessIA con un caballo seleccionado en c3 y sus casillas legales marcadas en dorado",
    bubbleAlt: "Un rival de ChessIA dice, en inglés: buena jugada, pero mira lo que hago ahora",
  },
  games: {
    title: "Levántate de la mesa cuando quieras.",
    lead: "ChessIA guarda la partida después de cada jugada. La pantalla de inicio la tiene lista, en la misma posición, para cuando vuelvas.",
    history: "Las partidas terminadas pasan a tu historial con su resultado.",
    reminders: "Si quieres un empujón, activa los recordatorios diarios en Ajustes. Solo entonces ChessIA te pide permiso.",
    homeAlt: "Pantalla de inicio de ChessIA con una tarjeta para continuar la partida después de 18 jugadas (en inglés)",
    victoryAlt: "Pantalla de victoria de ChessIA: ganan las blancas por jaque mate (en inglés)",
  },
  privacy: {
    title: "Qué sale de tu iPhone",
    lead: "ChessIA no tiene cuentas, anuncios ni rastreadores. El desarrollador no recopila datos. Lo que viaja depende solo de contra quién juegas.",
    rows: [
      { who: "Rival en el dispositivo", what: "Nada." },
      {
        who: "Rival en la nube",
        what: "La posición del tablero, las jugadas legales, el historial de jugadas y una petición breve de comentario. Van directo al proveedor que elegiste, con tu clave.",
      },
      { who: "Tus partidas y ajustes", what: "Nada. Se quedan en el dispositivo." },
    ],
    link: "Lee la política de privacidad",
    phoneAlt: "Ajustes de ChessIA con las claves API de cada proveedor y el interruptor de recordatorios diarios (en inglés)",
  },
  final: { title: "Te toca.", text: "Una sola compra. Sin anuncios ni compras dentro de la app." },
};

export const home: Record<Lang, HomeCopy> = { en, es };
