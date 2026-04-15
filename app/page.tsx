import Image from "next/image";
import Hero from "../components/hero";
import About from "../components/About";
import Skills from "../components/skills";
import Projects from "../components/projects";
import Contact from "../components/contack";

import Head from "next/head"

export default function Home() {
  return (
    <>
      <Head>
        <title>Joel's Portfolio</title>
        <meta name="description" content="Joel's Portfolio" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </div>
    </>
  );
}
