// src/pages/_app.js
import * as React from "react";
import Head from "next/head";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { CacheProvider } from "@emotion/react";
import createEmotionCache from "../utils/createEmotionCache"; // Pomocnik do cache'a
import theme from "../utils/theme"; // Twój niestandardowy motyw MUI

// Domyślny cache Emotion po stronie klienta
const clientSideEmotionCache = createEmotionCache();

export default function MyApp(props) {
  const { Component, emotionCache = clientSideEmotionCache, pageProps } = props;

  return (
    <CacheProvider value={emotionCache}>
      <Head>
        <meta name="viewport" content="initial-scale=1, width=device-width" />
      </Head>
      <ThemeProvider theme={theme}>
        {/* CssBaseline resetuje style CSS dla spójności */}
        <CssBaseline />

        {/* Tutaj możesz dodać globalny layout, np. <Navbar />
         */}

        {/* Component to aktualnie renderowana strona 
            (np. index.js lub [slug].js) */}
        <Component {...pageProps} />

        {/* Tutaj możesz dodać globalny layout, np. <Footer />
         */}
      </ThemeProvider>
    </CacheProvider>
  );
}
