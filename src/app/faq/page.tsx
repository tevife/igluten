"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

interface FaqItem {
    question: string;
    answer: string;
}

const faqItems: FaqItem[] = [
    {
        question: "O que é doença celíaca?",
        answer: "A doença celíaca é uma condição autoimune em que o consumo de glúten causa danos ao intestino delgado. Afeta cerca de 1% da população mundial e o único tratamento é a dieta 100% sem glúten.",
    },
    {
        question: "Este app substitui orientação médica?",
        answer: "Não. O Glúten Zero Safe é uma ferramenta informativa para ajudar na escolha de restaurantes, mas não substitui o acompanhamento com nutricionista ou gastroenterologista. Sempre confirme diretamente com o restaurante sobre práticas de segurança.",
    },
    {
        question: "Como vocês calculam o nível de segurança?",
        answer: "Combinamos três fontes de dados: análise do cardápio (ingredientes, descrições, tags), avaliações de clientes que mencionam experiências como celíaco, e processamento com IA para ponderar todas as evidências e calcular um score de 0 a 100.",
    },
    {
        question: "O que significa cada cor do semáforo?",
        answer: "Verde (70-100): Seguro, com opções claras sem glúten e boas práticas. Amarelo (40-69): Atenção recomendada, pode haver riscos de contaminação. Vermelho (0-39): Evitar, alto risco ou histórico de problemas.",
    },
    {
        question: "De onde vêm os dados dos restaurantes?",
        answer: "Integramos com a API do iFood para obter cardápios e avaliações dos restaurantes. Os dados são atualizados periodicamente para refletir mudanças nos menus.",
    },
    {
        question: "Posso reportar uma experiência ruim?",
        answer: "Sim! Você pode reportar experiências positivas ou negativas através do nosso formulário de report. Esses dados ajudam a melhorar a precisão das nossas classificações.",
    },
    {
        question: "O serviço é gratuito?",
        answer: "Sim, o Glúten Zero Safe é totalmente gratuito e não requer cadastro para uso básico.",
    },
    {
        question: "O que é contaminação cruzada?",
        answer: "Contaminação cruzada ocorre quando alimentos sem glúten entram em contato com superfícies, utensílios ou equipamentos que foram usados para preparar alimentos com glúten. Mesmo pequenas quantidades podem causar reações em celíacos.",
    },
];

function ChevronIcon({ className, isOpen }: { className?: string; isOpen: boolean }) {
    return (
        <svg
            className={`${className} transition-transform ${isOpen ? "rotate-180" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
        >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
    );
}

function AccordionItem({ question, answer, isOpen, onToggle }: FaqItem & { isOpen: boolean; onToggle: () => void }) {
    return (
        <div className="border-b border-[var(--color-border)]">
            <button
                type="button"
                onClick={onToggle}
                className="w-full py-5 flex items-center justify-between text-left hover:text-[var(--color-foreground)] transition-colors"
                aria-expanded={isOpen}
            >
                <span className="font-medium text-[var(--color-foreground)] pr-4">{question}</span>
                <ChevronIcon className="w-5 h-5 text-[var(--color-muted)] flex-shrink-0" isOpen={isOpen} />
            </button>
            {isOpen && (
                <div className="pb-5 pr-12 animate-fade-in">
                    <p className="text-[var(--color-muted)] leading-relaxed">{answer}</p>
                </div>
            )}
        </div>
    );
}

export default function FaqPage() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            <main id="main-content" className="flex-1">
                {/* Hero */}
                <section className="bg-[var(--color-surface)] py-16 md:py-24 border-b border-[var(--color-border)]">
                    <div className="mx-auto max-w-4xl px-4 text-center">
                        <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-neutral-900)]">
                            Perguntas Frequentes
                        </h1>
                        <p className="mt-4 text-lg text-[var(--color-muted)] max-w-2xl mx-auto">
                            Tire suas dúvidas sobre o Glúten Zero Safe e a dieta sem glúten
                        </p>
                    </div>
                </section>

                {/* FAQ List */}
                <section className="py-16">
                    <div className="mx-auto max-w-3xl px-4">
                        <div className="bg-[var(--color-surface)] rounded-2xl border border-[var(--color-border)] px-6">
                            {faqItems.map((item, index) => (
                                <AccordionItem
                                    key={index}
                                    question={item.question}
                                    answer={item.answer}
                                    isOpen={openIndex === index}
                                    onToggle={() => setOpenIndex(openIndex === index ? null : index)}
                                />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Still have questions */}
                <section className="py-16 bg-[var(--color-surface)] border-t border-[var(--color-border)]">
                    <div className="mx-auto max-w-4xl px-4 text-center">
                        <h2 className="text-2xl font-bold text-[var(--color-neutral-900)] mb-4">
                            Ainda tem dúvidas?
                        </h2>
                        <p className="text-[var(--color-muted)] mb-8">
                            Não encontrou o que procurava? Entre em contato ou reporte uma experiência.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <Link href="/app/reports/new">
                                <Button variant="primary">
                                    Reportar experiência
                                </Button>
                            </Link>
                            <Link href="/app">
                                <Button variant="outline">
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
