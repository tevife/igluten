import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Como Funciona",
    description: "Entenda como o Glúten Zero Safe analisa restaurantes e calcula o nível de segurança para celíacos.",
};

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

function ShieldCheckIcon({ className }: { className?: string }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
    );
}

const steps = [
    {
        number: "01",
        icon: ChartIcon,
        title: "Análise do Cardápio",
        description: "Coletamos e analisamos todos os itens do cardápio do restaurante. Buscamos ingredientes que contêm glúten, alertas de contaminação cruzada e opções marcadas como sem glúten.",
        color: "bg-[var(--color-surface)] text-[var(--color-foreground)] border border-[var(--color-border)]",
    },
    {
        number: "02",
        icon: ChatBubbleIcon,
        title: "Extração de Reviews",
        description: "Filtramos avaliações de clientes que mencionam experiências como celíaco, reações adversas, ou confirmações de segurança. Cada menção é classificada como positiva, negativa ou neutra.",
        color: "bg-[var(--color-surface)] text-[var(--color-foreground)] border border-[var(--color-border)]",
    },
    {
        number: "03",
        icon: SparklesIcon,
        title: "Processamento com IA",
        description: "Um modelo de linguagem especializado combina todas as evidências coletadas e pondera cada fator para calcular um score de 0 a 100.",
        color: "bg-[var(--color-surface)] text-[var(--color-foreground)] border border-[var(--color-border)]",
    },
    {
        number: "04",
        icon: ShieldCheckIcon,
        title: "Classificação Final",
        description: "Baseado no score, classificamos o restaurante em Verde (seguro), Amarelo (atenção recomendada) ou Vermelho (evitar). Você pode ver todas as evidências que fundamentaram a decisão.",
        color: "bg-[var(--color-surface)] text-[var(--color-foreground)] border border-[var(--color-border)]",
    },
];

const levels = [
    {
        level: "Verde",
        score: "70-100",
        meaning: "Seguro para consumo",
        description: "Restaurantes com opções claramente sem glúten, boas práticas e avaliações positivas de celíacos.",
        color: "bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-foreground)]",
        dot: "bg-[#9fcf9f]",
    },
    {
        level: "Amarelo",
        score: "40-69",
        meaning: "Atenção recomendada",
        description: "Pode ter opções sem glúten, mas há riscos de contaminação cruzada ou falta de informações claras.",
        color: "bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-foreground)]",
        dot: "bg-[#e3c37a]",
    },
    {
        level: "Vermelho",
        score: "0-39",
        meaning: "Evitar",
        description: "Alto risco de contaminação, ingredientes com glúten dominantes ou relatos negativos de celíacos.",
        color: "bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-foreground)]",
        dot: "bg-[#e99a8a]",
    },
];

export default function SobrePage() {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            <main id="main-content" className="flex-1">
                {/* Hero */}
                <section className="bg-[var(--color-surface)] py-16 md:py-24 border-b border-[var(--color-border)]">
                    <div className="mx-auto max-w-4xl px-4 text-center">
                        <h1 className="text-3xl md:text-4xl font-semibold text-[var(--color-foreground)]">
                            Como analisamos os restaurantes
                        </h1>
                        <p className="mt-4 text-lg text-[var(--color-muted)] max-w-2xl mx-auto">
                            Combinamos análise de dados e inteligência artificial para entregar classificações confiáveis para celíacos.
                        </p>
                    </div>
                </section>

                {/* Steps */}
                <section className="py-16">
                    <div className="mx-auto max-w-4xl px-4">
                        <div className="space-y-12">
                            {steps.map((step, index) => (
                                <div key={step.number} className="flex gap-6 animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                                    <div className="flex-shrink-0">
                                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${step.color}`}>
                                            <step.icon className="w-6 h-6" />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="text-xs font-bold text-[var(--color-muted)]">{step.number}</span>
                                            <h3 className="text-xl font-semibold text-[var(--color-foreground)]">{step.title}</h3>
                                        </div>
                                        <p className="text-[var(--color-muted)] leading-relaxed">{step.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Levels */}
                <section className="py-16 bg-[var(--color-surface)] border-y border-[var(--color-border)]">
                    <div className="mx-auto max-w-4xl px-4">
                        <h2 className="text-2xl font-semibold text-[var(--color-foreground)] text-center mb-12">
                            Entenda as classificações
                        </h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            {levels.map((level) => (
                                <div
                                    key={level.level}
                                    className={`p-6 rounded-xl border-2 ${level.color}`}
                                >
                                    <div className="flex items-center gap-2 mb-3">
                                        <span className={`w-3 h-3 rounded-full ${level.dot}`} />
                                        <span className="font-bold">{level.level}</span>
                                        <span className="text-xs opacity-75">({level.score})</span>
                                    </div>
                                    <p className="font-medium mb-2">{level.meaning}</p>
                                    <p className="text-sm opacity-90">{level.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-16">
                    <div className="mx-auto max-w-4xl px-4 text-center">
                        <h2 className="text-2xl font-semibold text-[var(--color-foreground)] mb-4">
                            Pronto para encontrar restaurantes seguros?
                        </h2>
                        <p className="text-[var(--color-muted)] mb-8">
                            Comece a explorar agora mesmo.
                        </p>
                        <Link href="/app">
                            <Button size="lg" variant="primary">
                                Explorar restaurantes
                            </Button>
                        </Link>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
