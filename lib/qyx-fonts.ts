import localFont from "next/font/local";

export const qyxTrademark = localFont({
  src: "./fonts/QYXTrademarkDisplay-Variable.woff2",
  variable: "--font-qyx-trademark",
  weight: "600 900",
  style: "normal",
  display: "swap",
});

export const qyxFontVariables = qyxTrademark.variable;
