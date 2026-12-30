import { SUPPORT_EMAIL, type Lang } from "@/lib/site";
import type { Doc } from "@/components/DocPage";

const mail = <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;
const policies = (
  <>
    <a href="https://openai.com/policies/privacy-policy/">OpenAI</a>, <a href="https://www.anthropic.com/legal/privacy">Anthropic</a>,{" "}
    <a href="https://www.deepseek.com/">DeepSeek</a>, <a href="https://platform.moonshot.cn/">Moonshot AI</a>
  </>
);

export const privacy: Record<Lang, Doc> = {
  en: {
    title: "Privacy Policy",
    meta: "What ChessIA stores on your device, what it sends when you play a cloud rival, and what the developer never sees.",
    intro: "ChessIA has no accounts, no ads, no analytics and no tracking. The developer does not collect any data from the app. This page explains what stays on your device and the one case in which something leaves it.",
    sections: [
      {
        id: "device",
        h: "What stays on your device",
        body: [
          "Your saved game, your history of finished games and your settings are stored only by the app, on your device. The developer has no server that receives them and no way to see them.",
          "If you add an API key, it is stored in the Keychain, the protected storage of iOS. You can delete it at any time in the ChessIA settings.",
          "If you back up your device, the backup may include the app’s data. That backup is between you and Apple.",
        ],
      },
      {
        id: "on-device-rival",
        h: "When you play the on-device rival",
        body: ["Apple Foundation Models runs on your iPhone or iPad. Your moves and the rival’s replies are processed there, and nothing about the game leaves the device."],
      },
      {
        id: "cloud-rival",
        h: "When you play a cloud rival",
        body: [
          "Cloud rivals are optional. If you choose one, the app sends these things straight from your device to the provider you picked, using your own API key:",
          ["The position on the board", "The list of legal moves", "The moves played so far", "A short request for a comment on the game"],
          "When you save a key, the app also sends one request to that provider’s list of models to check that the key works.",
          "None of this passes through the developer. The provider receives it under your account with them, so their terms and privacy policy apply, including how long they keep it.",
          <>The providers are {policies}.</>,
        ],
      },
      {
        id: "reminders",
        h: "Reminders",
        body: ["Daily reminders are optional. They are local notifications, scheduled by your own device. No push service or server is involved."],
      },
      {
        id: "purchase",
        h: "Buying the app",
        body: ["Apple handles the purchase, and the developer never receives your payment details. The app has no in-app purchases. Apple may give developers sales totals and, if you chose in iOS to share it, crash information. Apple’s privacy policy covers that."],
      },
      {
        id: "site",
        h: "This website",
        body: ["This site sets no cookies and has no analytics. The company that hosts it, Vercel, processes technical data such as your IP address in order to deliver the pages."],
      },
      {
        id: "contact-data",
        h: "If you write to us",
        body: ["Your email address and your message are used to answer you, and for nothing else. You can ask for them to be deleted. Please don’t send your API keys."],
      },
      {
        id: "delete",
        h: "Deleting your data",
        body: ["First delete your API keys in the ChessIA settings, then delete the app. That removes your saved game, history and settings from the device. For anything a cloud provider received, use the controls in your account with that provider."],
      },
      {
        id: "children",
        h: "Children",
        body: ["The app does not collect personal data from anyone, children included. Cloud providers set their own age limits for their accounts and API keys."],
      },
      {
        id: "changes",
        h: "Changes to this policy",
        body: ["If the app starts to handle data in a different way, this page will change before that version is released, and the date at the top will change with it."],
      },
      { id: "contact", h: "Contact", body: [<>Privacy questions go to {mail}.</>] },
    ],
  },
  es: {
    title: "Política de privacidad",
    meta: "Qué guarda ChessIA en tu dispositivo, qué envía cuando juegas contra un rival en la nube y qué nunca ve el desarrollador.",
    intro: "ChessIA no tiene cuentas, anuncios, analíticas ni rastreo. El desarrollador no recopila ningún dato de la app. Esta página explica qué se queda en tu dispositivo y el único caso en que algo sale de él.",
    sections: [
      {
        id: "device",
        h: "Lo que se queda en tu dispositivo",
        body: [
          "Tu partida guardada, tu historial de partidas terminadas y tus ajustes solo los guarda la app, en tu dispositivo. El desarrollador no tiene ningún servidor que los reciba ni forma de verlos.",
          "Si agregas una clave API, se guarda en el Llavero (Keychain), el almacenamiento protegido de iOS. Puedes eliminarla cuando quieras en los ajustes de ChessIA.",
          "Si haces copias de seguridad de tu dispositivo, la copia puede incluir los datos de la app. Esa copia queda entre Apple y tú.",
        ],
      },
      {
        id: "on-device-rival",
        h: "Cuando juegas contra el rival en el dispositivo",
        body: ["Apple Foundation Models funciona en tu iPhone o iPad. Tus jugadas y las respuestas del rival se procesan ahí, y nada de la partida sale del dispositivo."],
      },
      {
        id: "cloud-rival",
        h: "Cuando juegas contra un rival en la nube",
        body: [
          "Los rivales en la nube son opcionales. Si eliges uno, la app envía lo siguiente directamente desde tu dispositivo al proveedor que elegiste, con tu propia clave API:",
          ["La posición del tablero", "La lista de jugadas legales", "Las jugadas hechas hasta el momento", "Una petición breve de comentario sobre la partida"],
          "Cuando guardas una clave, la app también envía una petición a la lista de modelos de ese proveedor para comprobar que funciona.",
          "Nada de esto pasa por el desarrollador. El proveedor lo recibe dentro de tu cuenta con él, así que se aplican sus términos y su política de privacidad, incluido el tiempo que lo conserva.",
          <>Los proveedores son {policies}.</>,
        ],
      },
      {
        id: "reminders",
        h: "Recordatorios",
        body: ["Los recordatorios diarios son opcionales. Son notificaciones locales que programa tu propio dispositivo. No interviene ningún servicio ni servidor externo."],
      },
      {
        id: "purchase",
        h: "La compra de la app",
        body: ["Apple gestiona la compra y el desarrollador nunca recibe tus datos de pago. La app no tiene compras integradas. Apple puede dar a los desarrolladores totales de ventas y, si en iOS elegiste compartirla, información de fallos. Eso lo cubre la política de privacidad de Apple."],
      },
      {
        id: "site",
        h: "Este sitio web",
        body: ["Este sitio no usa cookies ni analíticas. La empresa que lo aloja, Vercel, procesa datos técnicos como tu dirección IP para poder entregar las páginas."],
      },
      {
        id: "contact-data",
        h: "Si nos escribes",
        body: ["Tu correo y tu mensaje se usan para responderte y para nada más. Puedes pedir que se eliminen. Por favor, no envíes tus claves API."],
      },
      {
        id: "delete",
        h: "Eliminar tus datos",
        body: ["Primero elimina tus claves API en los ajustes de ChessIA y después elimina la app. Con eso se borran del dispositivo tu partida guardada, tu historial y tus ajustes. Para lo que haya recibido un proveedor en la nube, usa los controles de tu cuenta con ese proveedor."],
      },
      {
        id: "children",
        h: "Menores",
        body: ["La app no recopila datos personales de nadie, tampoco de menores. Los proveedores en la nube fijan sus propios límites de edad para sus cuentas y claves API."],
      },
      {
        id: "changes",
        h: "Cambios en esta política",
        body: ["Si la app empieza a tratar datos de otra manera, esta página cambiará antes de que salga esa versión, y con ella la fecha de arriba."],
      },
      { id: "contact", h: "Contacto", body: [<>Para preguntas de privacidad, escribe a {mail}.</>] },
    ],
  },
};
