import Head from "next/head";
import Landing from "../components/Landing";

export default function Home() {
  return (
    <>
      <Head>
        <title>Manos Libres – Automatización para PyMEs</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Automatizamos procesos de PyMEs: menos tareas manuales, más control financiero." />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Landing />
    </>
  );
}
