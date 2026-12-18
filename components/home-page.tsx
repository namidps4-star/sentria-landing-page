import { ProductTour } from "@/components/product-tour"
import { Opening } from "@/components/opening"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Motion } from "@/components/motion"
import { T } from "@/components/t"
import { QuickFit, FitSection } from "@/components/fit"
import { Faq } from "@/components/faq"
import { Demo } from "@/components/demo"
import { Compare } from "@/components/compare"
import { StockCheck } from "@/components/stock-check"
import {
  Proof,
  Situations,
  Shift,
  Method,
  Cockpit,
  Pricing,
  Flow,
  DataSec,
  Reasoning,
  Promise_,
  Trust,
  Final,
  Footer,
} from "@/components/sections"

export default function HomePage() {
  return (
    <>
      <Opening />
      <a className="skip" href="#main">
        <T s="Skip to content" />
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Proof />
        <ProductTour />
        <QuickFit />
        <Situations />
        <Shift />
        <Compare />
        <Method />
        <Cockpit />
        <StockCheck />
        <Pricing />
        <Flow />
        <FitSection />
        <DataSec />
        <Reasoning />
        <Promise_ />
        <Trust />
        <Faq />
        <Demo />
        <Final />
      </main>
      <Footer />
      <Motion />
    </>
  )
}
