import { Gloock, Hanken_Grotesk } from "next/font/google";

const display = Gloock({ weight: "400", subsets: ["latin"], variable: "--font-gloock", display: "swap" });
const text = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });

export const fonts = `${display.variable} ${text.variable}`;
