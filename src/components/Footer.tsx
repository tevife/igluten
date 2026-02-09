import Link from "next/link";

function Logo() {
    return (
        <Link href="/" className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[var(--color-foreground)]" />
            <span className="font-semibold text-lg text-[var(--color-foreground)] tracking-tight">
                Glúten Zero Safe
            </span>
        </Link>
    );
}

const footerLinks = {
    produto: [
        { href: "/app", label: "Explorar" },
        { href: "/app/search", label: "Buscar" },
        { href: "/app/restaurants", label: "Restaurantes" },
    ],
    informacao: [
        { href: "/sobre", label: "Como funciona" },
        { href: "/faq", label: "Perguntas frequentes" },
        { href: "/app/reports/new", label: "Reportar experiência" },
    ],
};

export function Footer() {
    return (
        <footer className="bg-[var(--color-background)] text-[var(--color-foreground)] border-t border-[var(--color-border)]">
            <div className="mx-auto max-w-6xl px-4 py-12">
                <div className="grid gap-8 md:grid-cols-4">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <Logo />
                        <p className="mt-4 text-sm leading-relaxed max-w-md text-[var(--color-muted)]">
                            Ajudamos celíacos a encontrar restaurantes seguros no delivery.
                            Analisamos cardápios, reviews e usamos IA para calcular o nível
                            de segurança de cada estabelecimento.
                        </p>
                    </div>

                    {/* Links - Produto */}
                    <div>
                        <h3 className="font-semibold text-[var(--color-foreground)] mb-4">Produto</h3>
                        <ul className="space-y-2">
                            {footerLinks.produto.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-[var(--color-muted)] hover:text-[var(--color-foreground)] transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Links - Informação */}
                    <div>
                        <h3 className="font-semibold text-[var(--color-foreground)] mb-4">Informação</h3>
                        <ul className="space-y-2">
                            {footerLinks.informacao.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-[var(--color-muted)] hover:text-[var(--color-foreground)] transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Disclaimer */}
                <div className="mt-12 pt-8 border-t border-[var(--color-border)]">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="flex items-start gap-3 max-w-2xl">
                            <div className="p-2 bg-[var(--color-neutral-100)] rounded-lg flex-shrink-0">
                                <svg className="w-5 h-5 text-[var(--color-foreground)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                                </svg>
                            </div>
                            <p className="text-xs text-[var(--color-muted)]">
                                <strong className="text-[var(--color-foreground)]">Aviso importante:</strong>{" "}
                                Este app não substitui orientação médica. O risco de contaminação
                                cruzada sempre existe em estabelecimentos que preparam alimentos
                                com glúten. Sempre confirme diretamente com o restaurante.
                            </p>
                        </div>
                        <p className="text-xs text-[var(--color-muted)]">
                            © {new Date().getFullYear()} Glúten Zero Safe
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
