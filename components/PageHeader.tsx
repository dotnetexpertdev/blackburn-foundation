interface PageHeaderProps {
  title: string;
  description?: string;
  breadcrumb?: {
    label: string;
    href: string;
  };
}

export default function PageHeader({ title, description, breadcrumb }: PageHeaderProps) {
  return (
    <section className="page-header">
      <div className="container-wide">
        {breadcrumb && (
          <nav className="mb-4" aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm text-primary-200">
              <li>
                <a href="/" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <span className="mx-2">/</span>
              </li>
              <li>
                <a href={breadcrumb.href} className="hover:text-white transition-colors">
                  {breadcrumb.label}
                </a>
              </li>
            </ol>
          </nav>
        )}
        <h1 className="text-white text-4xl md:text-5xl font-bold mb-4">{title}</h1>
        {description && (
          <p className="text-xl text-primary-100 max-w-2xl">{description}</p>
        )}
      </div>
    </section>
  );
}
