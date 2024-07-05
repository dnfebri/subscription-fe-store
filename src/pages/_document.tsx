/* eslint-disable @next/next/next-script-for-ga */
import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html data-theme="light" lang="en">
      <Head>
        {/* Script Google Tag Manager */}
        {process.env.NEXT_PUBLIC_APP_WEB?.toLowerCase() === "production" && (
          <>
            <script
              async
              src="https://www.googletagmanager.com/gtag/js?id=G-XBEEC2N605"
            ></script>
            <script
              dangerouslySetInnerHTML={{
                __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-XBEEC2N605');
            `,
              }}
            />
          </>
        )}
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
