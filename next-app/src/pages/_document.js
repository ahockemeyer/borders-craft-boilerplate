import { Head, Html, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body className="navDown:menu:overflow-hidden">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
