import Link from "next/link";

const footerSections = [
  {
    title: "Навигация",
    links: [
      { label: "Каталог", href: "/" },
      { label: "Новости", href: "/news" },
      { label: "Тир-листы", href: "/tier-lists" },
      { label: "Профиль", href: "/profile" },
    ],
  },
  {
    title: "Сообщество",
    links: [
      { label: "Тир-листы", href: "/tier-lists" },
      { label: "Отзывы", href: "/reviews" },
      { label: "Обзоры", href: "/articles" },
    ],
  },
  {
    title: "Сервис",
    links: [
      { label: "Вход", href: "/login" },
      { label: "API для разработчиков", href: "/developers" },
      { label: "Конфиденциальность", href: "/privacy" },
    ],
  },
];

export const Footer = () => {
  return (
    <footer className="w-full bg-surface border-t border-border mt-16">
      <div className="max-w-[1440px] mx-auto w-full px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-8 lg:gap-12">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span
                aria-hidden="true"
                className="w-[13px] h-[13px] rotate-45 rounded-[3px] bg-primary shrink-0"
              />
              <span className="font-display text-lg text-foreground font-bold tracking-[-0.035em] leading-none">
                gamenexus
              </span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-[260px]">
              Каталог, цены во всех магазинах, новости и тир-листы — в одном
              хабе.
            </p>
          </div>

          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold text-foreground mb-3.5">
                {section.title}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {section.links.map((link) => (
                  <li key={`${section.title}-${link.label}`}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
};
