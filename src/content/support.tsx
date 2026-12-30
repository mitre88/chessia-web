import type { ReactNode } from "react";
import type { Lang } from "@/lib/site";

type Faq = { q: string; a: ReactNode[] };
export type SupportCopy = {
  title: string;
  meta: string;
  intro: string;
  contactTitle: string;
  contact: string;
  contactNote: string;
  subject: string;
  groups: { id: string; h: string; intro?: string; items: Faq[] }[];
};

const links = {
  openai: <a href="https://platform.openai.com/api-keys">platform.openai.com/api-keys</a>,
  anthropic: <a href="https://platform.claude.com/settings/keys">platform.claude.com/settings/keys</a>,
  deepseek: <a href="https://platform.deepseek.com/api_keys">platform.deepseek.com/api_keys</a>,
  moonshot: <a href="https://platform.moonshot.cn/console/api-keys">platform.moonshot.cn/console/api-keys</a>,
};

export const support: Record<Lang, SupportCopy> = {
  en: {
    title: "Support",
    meta: "Help with ChessIA: getting an API key from each provider, the engine notice, continuing a game, deleting a key and reminders.",
    intro: "Answers to the questions that come up most. If yours isn’t here, write to us.",
    contactTitle: "Write to us",
    contact: "Tell us your iPhone or iPad model, your iOS version and what happened. A screenshot helps.",
    contactNote: "Never send your API key by email.",
    subject: "ChessIA support",
    groups: [
      {
        id: "keys",
        h: "Getting an API key",
        intro: "An API key is a private code from the provider’s developer site. It is billed to your account there, separately from ChessIA and from any chat subscription. Some providers ask you to add credit before a key works. You don’t need a key for the on-device rival.",
        items: [
          { q: "How do I get an OpenAI key, for GPT?", a: [<>Sign in at {links.openai}, create a secret key and copy it. In ChessIA, choose OpenAI as your rival and paste it.</>] },
          { q: "How do I get an Anthropic key, for Claude?", a: [<>Sign in at {links.anthropic}, create a key and copy it. In ChessIA, choose Anthropic as your rival and paste it.</>] },
          { q: "How do I get a DeepSeek key?", a: [<>Sign in at {links.deepseek}, create a key and copy it. In ChessIA, choose DeepSeek as your rival and paste it.</>] },
          { q: "How do I get a Moonshot AI key, for Kimi?", a: [<>Sign in at {links.moonshot}, create a key and copy it. In ChessIA, choose Moonshot AI as your rival and paste it.</>, "Use that site and not another Moonshot one: ChessIA connects to api.moonshot.cn, so the key has to come from there."] },
          { q: "ChessIA doesn’t accept my key. What can I check?", a: ["ChessIA checks the key with the provider before saving it, so you need a connection. Copy the key again in full, make sure it is still active on the provider’s site, and check that the account has credit."] },
        ],
      },
      {
        id: "playing",
        h: "Playing",
        items: [
          { q: "Why does it say the ChessIA engine made the move?", a: ["Because the rival you chose didn’t give a valid answer in time. It may be the connection, the key, a lack of credit or a problem at the provider. So the game doesn’t stop, the app’s own chess engine plays a real move and tells you.", "If it happens on every move, check your connection and your key, or change rivals."] },
          { q: "How do I continue a game?", a: ["The game is saved after every move. Open ChessIA and tap Continue Game on the home screen: it opens on the same position, against the same rival. Finished games are kept in your history with their result."] },
          { q: "Which devices can play the on-device rival?", a: ["It needs a device with Apple Intelligence, turned on in the Settings app of your iPhone or iPad. ChessIA itself needs iOS 26 or later."] },
          { q: "Can I play offline?", a: ["Yes, against the on-device rival. Cloud rivals need a connection."] },
          { q: "How do I undo a move or resign?", a: ["During your turn, tap the button with three dots at the top of the game and choose Undo Move or Resign."] },
        ],
      },
      {
        id: "settings",
        h: "Keys and reminders",
        items: [
          { q: "How do I delete a key?", a: ["Tap the gear on the home screen to open Settings. Under API keys, tap the trash icon next to the provider and confirm. The key is removed from the device. To cancel it completely, revoke it on the provider’s site too."] },
          { q: "How do reminders work?", a: ["They are off until you turn on Daily reminders in Settings, and iOS asks for your permission at that moment. You get two a day, at 7:00 AM and 7:00 PM. The same switch turns them off.", "If you turned them on and nothing arrives, open the Settings app of your device and allow notifications for ChessIA."] },
        ],
      },
    ],
  },
  es: {
    title: "Soporte",
    meta: "Ayuda con ChessIA: cómo conseguir una clave API de cada proveedor, el aviso del motor, continuar una partida, eliminar una clave y los recordatorios.",
    intro: "Respuestas a las preguntas más comunes. Si la tuya no está aquí, escríbenos.",
    contactTitle: "Escríbenos",
    contact: "Dinos qué modelo de iPhone o iPad tienes, tu versión de iOS y qué pasó. Una captura de pantalla ayuda.",
    contactNote: "Nunca envíes tu clave API por correo.",
    subject: "Soporte de ChessIA",
    groups: [
      {
        id: "keys",
        h: "Conseguir una clave API",
        intro: "Una clave API es un código privado del sitio para desarrolladores del proveedor. Se cobra en tu cuenta de ese sitio, aparte de ChessIA y de cualquier suscripción de chat. Algunos proveedores piden que agregues saldo antes de que la clave funcione. Para el rival en el dispositivo no necesitas clave.",
        items: [
          { q: "¿Cómo consigo una clave de OpenAI, para GPT?", a: [<>Inicia sesión en {links.openai}, crea una clave secreta y cópiala. En ChessIA, elige OpenAI como rival y pégala.</>] },
          { q: "¿Cómo consigo una clave de Anthropic, para Claude?", a: [<>Inicia sesión en {links.anthropic}, crea una clave y cópiala. En ChessIA, elige Anthropic como rival y pégala.</>] },
          { q: "¿Cómo consigo una clave de DeepSeek?", a: [<>Inicia sesión en {links.deepseek}, crea una clave y cópiala. En ChessIA, elige DeepSeek como rival y pégala.</>] },
          { q: "¿Cómo consigo una clave de Moonshot AI, para Kimi?", a: [<>Inicia sesión en {links.moonshot}, crea una clave y cópiala. En ChessIA, elige Moonshot AI como rival y pégala.</>, "Usa ese sitio y no otro de Moonshot: ChessIA se conecta a api.moonshot.cn, así que la clave tiene que venir de ahí."] },
          { q: "ChessIA no acepta mi clave. ¿Qué reviso?", a: ["ChessIA comprueba la clave con el proveedor antes de guardarla, así que necesitas conexión. Copia de nuevo la clave completa, revisa que siga activa en el sitio del proveedor y que la cuenta tenga saldo."] },
        ],
      },
      {
        id: "playing",
        h: "Durante la partida",
        items: [
          { q: "¿Por qué dice que la jugada es del motor de ChessIA?", a: ["Porque el rival que elegiste no dio una respuesta válida a tiempo. Puede ser la conexión, la clave, la falta de saldo o una falla del proveedor. Para que la partida no se detenga, el motor de ajedrez de la app hace una jugada de verdad y te avisa.", "Si pasa en todas las jugadas, revisa tu conexión y tu clave, o cambia de rival."] },
          { q: "¿Cómo continúo una partida?", a: ["La partida se guarda después de cada jugada. Abre ChessIA y toca Continuar partida en la pantalla de inicio: se abre en la misma posición y contra el mismo rival. Las partidas terminadas quedan en tu historial con su resultado."] },
          { q: "¿En qué dispositivos funciona el rival sin conexión?", a: ["Necesita un dispositivo con Apple Intelligence, activado en la app Ajustes de tu iPhone o iPad. ChessIA necesita iOS 26 o posterior."] },
          { q: "¿Puedo jugar sin conexión?", a: ["Sí, contra el rival en el dispositivo. Los rivales en la nube necesitan conexión."] },
          { q: "¿Cómo deshago una jugada o me rindo?", a: ["En tu turno, toca el botón de tres puntos en la parte superior de la partida y elige Deshacer Movimiento o Rendirse."] },
        ],
      },
      {
        id: "settings",
        h: "Claves y recordatorios",
        items: [
          { q: "¿Cómo elimino una clave?", a: ["Toca el engrane de la pantalla de inicio para abrir Ajustes. En Claves API, toca el bote de basura junto al proveedor y confirma. La clave se borra del dispositivo. Para cancelarla por completo, revócala también en el sitio del proveedor."] },
          { q: "¿Cómo funcionan los recordatorios?", a: ["Están apagados hasta que activas Recordatorios diarios en Ajustes, y en ese momento iOS te pide permiso. Recibes dos al día, a las 7:00 a. m. y a las 7:00 p. m. El mismo interruptor los apaga.", "Si los activaste y no llega nada, abre la app Ajustes de tu dispositivo y permite las notificaciones de ChessIA."] },
        ],
      },
    ],
  },
};
