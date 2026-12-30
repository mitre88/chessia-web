import { SUPPORT_EMAIL, href, type Lang } from "@/lib/site";
import type { Doc } from "@/components/DocPage";

const mail = <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;
const eula = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";

export const terms: Record<Lang, Doc> = {
  en: {
    title: "Terms of Use",
    meta: "The terms for using ChessIA: the license, API keys and cloud rivals, what to expect from the AI, and purchases.",
    intro: "These terms cover your use of the ChessIA app and this website. By using them, you accept what follows.",
    sections: [
      {
        id: "license",
        h: "Your license",
        body: [
          <>You buy ChessIA through the App Store. Your copy is licensed under <a href={eula}>Apple’s standard license agreement</a>, unless the App Store page of ChessIA shows a different one. These terms add to that agreement and do not replace it.</>,
          "The license is for playing. Please don’t resell the app, copy its artwork or try to extract its code, except where the law allows it.",
        ],
      },
      {
        id: "keys",
        h: "API keys and cloud rivals",
        body: [
          "Cloud rivals are run by OpenAI, Anthropic, DeepSeek and Moonshot AI. To play them you need your own account and API key, and you accept that provider’s terms.",
          "The provider bills you for what you use. ChessIA does not add a charge and cannot refund theirs. Watch your usage and set a spending limit in your provider account if it offers one.",
          "You are responsible for your key. If you think someone else has it, revoke it on the provider’s site.",
        ],
      },
      {
        id: "ai",
        h: "What to expect from the AI",
        body: [
          "Language models make mistakes. A rival can misjudge a position, and its comments and tips can be wrong. They are there for play and practice.",
          "A provider can change, limit or withdraw a model at any time. When a rival does not answer, the app’s own chess engine makes a move and says so on screen.",
        ],
      },
      {
        id: "purchases",
        h: "Purchases and refunds",
        body: [<>The app has no in-app purchases. Apple processes payments and handles refund requests at <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>.</>],
      },
      {
        id: "liability",
        h: "Warranty and liability",
        body: ["The app is provided as it is. To the extent the law allows, the developer is not liable for indirect losses, for lost games or data, or for charges from a cloud provider. Nothing here limits the rights that consumer law gives you."],
      },
      {
        id: "law",
        h: "Governing law",
        body: ["These terms follow the laws of Mexico. If you live elsewhere, you also keep the consumer protections of your own country."],
      },
      { id: "changes", h: "Changes", body: ["If these terms change, the new version will appear on this page with a new date."] },
      { id: "contact", h: "Contact", body: [<>Questions about these terms go to {mail}. For help with the app, see <a href={href("en", "support")}>Support</a>.</>] },
    ],
  },
  es: {
    title: "Términos de uso",
    meta: "Los términos para usar ChessIA: la licencia, las claves API y los rivales en la nube, qué esperar de la IA y las compras.",
    intro: "Estos términos cubren el uso de la app ChessIA y de este sitio web. Al usarlos, aceptas lo que sigue.",
    sections: [
      {
        id: "license",
        h: "Tu licencia",
        body: [
          <>Compras ChessIA en el App Store. Tu copia se rige por el <a href={eula}>contrato de licencia estándar de Apple</a>, salvo que la página de ChessIA en el App Store muestre otro. Estos términos se suman a ese contrato y no lo sustituyen.</>,
          "La licencia es para jugar. Por favor, no revendas la app, no copies sus gráficos ni intentes extraer su código, salvo donde la ley lo permita.",
        ],
      },
      {
        id: "keys",
        h: "Claves API y rivales en la nube",
        body: [
          "Los rivales en la nube los operan OpenAI, Anthropic, DeepSeek y Moonshot AI. Para jugar contra ellos necesitas tu propia cuenta y tu clave API, y aceptas los términos de ese proveedor.",
          "El proveedor te cobra lo que uses. ChessIA no agrega ningún cargo ni puede reembolsar los suyos. Vigila tu consumo y fija un límite de gasto en tu cuenta del proveedor si lo ofrece.",
          "Eres responsable de tu clave. Si crees que alguien más la tiene, revócala en el sitio del proveedor.",
        ],
      },
      {
        id: "ai",
        h: "Qué esperar de la IA",
        body: [
          "Los modelos de lenguaje se equivocan. Un rival puede juzgar mal una posición, y sus comentarios y consejos pueden ser incorrectos. Están ahí para jugar y practicar.",
          "Un proveedor puede cambiar, limitar o retirar un modelo en cualquier momento. Cuando un rival no responde, el motor de ajedrez de la app hace una jugada y lo dice en pantalla.",
        ],
      },
      {
        id: "purchases",
        h: "Compras y reembolsos",
        body: [<>La app no tiene compras integradas. Apple procesa los pagos y atiende las solicitudes de reembolso en <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>.</>],
      },
      {
        id: "liability",
        h: "Garantía y responsabilidad",
        body: ["La app se ofrece tal como es. Hasta donde lo permita la ley, el desarrollador no responde por pérdidas indirectas, por partidas o datos perdidos ni por cargos de un proveedor en la nube. Nada de esto limita los derechos que te da la ley de protección al consumidor."],
      },
      {
        id: "law",
        h: "Ley aplicable",
        body: ["Estos términos se rigen por las leyes de México. Si vives en otro país, conservas también las protecciones al consumidor de tu país."],
      },
      { id: "changes", h: "Cambios", body: ["Si estos términos cambian, la nueva versión aparecerá en esta página con una fecha nueva."] },
      { id: "contact", h: "Contacto", body: [<>Para preguntas sobre estos términos, escribe a {mail}. Si necesitas ayuda con la app, ve a <a href={href("es", "support")}>Soporte</a>.</>] },
    ],
  },
};
