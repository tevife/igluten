import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";

import heroFoodImage from "@/assets/images/hero-food.png";
import restaurantImage from "@/assets/images/restaurant.png";
import badgeImage from "@/assets/images/badge.png";

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
  );
}

function ChartIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
    </svg>
  );
}

function ChatBubbleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
    </svg>
  );
}

function SparklesIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
    </svg>
  );
}

const features = [
  {
    icon: ChartIcon,
    title: "Análise de Cardápio",
    description: "Leitura de ingredientes e descrições para identificar glúten e riscos de contaminação cruzada.",
  },
  {
    icon: ChatBubbleIcon,
    title: "Reviews Inteligentes",
    description: "Filtramos relatos de celíacos para entender experiências reais com cada restaurante.",
  },
  {
    icon: SparklesIcon,
    title: "IA Especializada",
    description: "Um modelo combina evidências e gera um score objetivo de segurança.",
  },
];

const stats = [
  { value: "500+", label: "Restaurantes analisados" },
  { value: "95%", label: "Precisão média" },
  { value: "3 min", label: "Para nova análise" },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-background)]">
      <Header />

      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="py-20">
          <div className="mx-auto max-w-6xl px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">
                  Glúten Zero Safe
                </p>
                <h1 className="mt-4 text-4xl md:text-5xl font-semibold text-[var(--color-foreground)]">
                  Encontre restaurantes seguros para você
                </h1>
                <p className="mt-6 text-lg text-[var(--color-muted)] max-w-xl">
                  Analisamos cardápios, reviews e usamos IA para calcular o nível de
                  segurança de cada restaurante do iFood para celíacos.
                </p>
                <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
                  <Link href="/app/search">
                    <Button size="lg" variant="primary" leftIcon={<SearchIcon className="w-5 h-5" />}>
                      Buscar restaurante
                    </Button>
                  </Link>
                  <Link href="/sobre">
                    <Button size="lg" variant="outline">
                      Como funciona
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="relative">
                <div className="rounded-2xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)]">
                  <Image
                    src={heroFoodImage}
                    alt="Refeição saudável sem glúten"
                    width={600}
                    height={600}
                    className="w-full h-auto object-cover"
                    priority
                  />
                </div>
                <div className="mt-4 flex items-center gap-3 text-sm text-[var(--color-muted)]">
                  <Image src={badgeImage} alt="" width={24} height={24} className="w-5 h-5" />
                  Segurança verificada para celíacos
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="border-y border-[var(--color-border)] bg-[var(--color-surface)]">
          <div className="mx-auto max-w-6xl px-4 py-12">
            <div className="grid grid-cols-3 gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl md:text-4xl font-semibold text-[var(--color-foreground)]">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-sm text-[var(--color-muted)]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20">
          <div className="mx-auto max-w-6xl px-4">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">
                Metodologia
              </p>
              <h2 className="mt-3 text-3xl md:text-4xl font-semibold text-[var(--color-foreground)]">
                Como calculamos a segurança
              </h2>
              <p className="mt-4 text-lg text-[var(--color-muted)]">
                Nossa análise combina três pilares para entregar uma classificação confiável.
              </p>
            </div>

            <div className="mt-12 grid md:grid-cols-3 gap-6">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
                >
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--color-border)] text-[var(--color-foreground)]">
                    <feature.icon className="w-5 h-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-[var(--color-foreground)]">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--color-muted)] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Image Section */}
        <section className="py-20 bg-[var(--color-surface)]">
          <div className="mx-auto max-w-6xl px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <div className="rounded-2xl overflow-hidden border border-[var(--color-border)]">
                  <Image
                    src={restaurantImage}
                    alt="Restaurante acolhedor"
                    width={600}
                    height={600}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>

              <div className="order-1 lg:order-2">
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">
                  Confiança
                </p>
                <h2 className="mt-3 text-3xl md:text-4xl font-semibold text-[var(--color-foreground)]">
                  Coma tranquilo, sem medo do glúten
                </h2>
                <p className="mt-6 text-lg text-[var(--color-muted)] leading-relaxed">
                  Sabemos como é difícil encontrar lugares seguros para comer fora.
                  Por isso criamos uma ferramenta que analisa automaticamente cada
                  restaurante e te mostra quais são realmente seguros.
                </p>

                <div className="mt-8 space-y-3">
                  {[
                    "Análise automática de ingredientes",
                    "Detecção de relatos de contaminação",
                    "Score de 0 a 100 para cada restaurante",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 text-[var(--color-foreground)]">
                      <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-foreground)]" />
                      <span className="text-sm text-[var(--color-muted)]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="mx-auto max-w-4xl px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-semibold text-[var(--color-foreground)]">
              Pronto para comer com mais segurança?
            </h2>
            <p className="mt-4 text-lg text-[var(--color-muted)]">
              Comece agora a descobrir quais restaurantes são mais seguros para você.
              É grátis e não precisa de cadastro.
            </p>
            <div className="mt-8">
              <Link href="/app">
                <Button size="lg" variant="primary">
                  Explorar restaurantes
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
