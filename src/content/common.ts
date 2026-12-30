import type { Lang } from "@/lib/site";

export const common = {
  en: {
    skip: "Skip to content",
    home: "ChessIA home",
    menu: "Sections",
    get: "Get the app",
    badge: "Download ChessIA on the App Store",
    language: "Language",
    footer: "Site",
    pages: { home: "Home", privacy: "Privacy Policy", support: "Support", terms: "Terms of Use" },
    updated: "Last updated",
    marks:
      "Apple, the Apple logo, Apple Intelligence, iPhone and iPad are trademarks of Apple Inc. App Store is a service mark of Apple Inc. GPT, Claude, DeepSeek and Kimi belong to their owners. ChessIA is an independent app and is not affiliated with those companies.",
  },
  es: {
    skip: "Ir al contenido",
    home: "Inicio de ChessIA",
    menu: "Secciones",
    get: "Descargar",
    badge: "Descarga ChessIA en el App Store",
    language: "Idioma",
    footer: "Sitio",
    pages: { home: "Inicio", privacy: "Política de privacidad", support: "Soporte", terms: "Términos de uso" },
    updated: "Última actualización",
    marks:
      "Apple, el logotipo de Apple, Apple Intelligence, iPhone y iPad son marcas comerciales de Apple Inc. App Store es una marca de servicio de Apple Inc. GPT, Claude, DeepSeek y Kimi pertenecen a sus dueños. ChessIA es una app independiente y no está afiliada a esas empresas.",
  },
} satisfies Record<Lang, unknown>;
