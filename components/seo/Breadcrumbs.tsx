import Link from "next/link";
import "./Breadcrumbs.css";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type BreadcrumbsProps = {
  items: BreadcrumbItem[];
};

export default function Breadcrumbs({
  items,
}: BreadcrumbsProps) {
  return (
    <nav
      className="breadcrumbs"
      aria-label="Breadcrumb"
    >
      <ol className="breadcrumbs-list">
        <li className="breadcrumbs-item">
          <Link href="/">Home</Link>
        </li>

        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li
              className="breadcrumbs-item"
              key={`${item.label}-${index}`}
            >
              <span
                className="breadcrumbs-separator"
                aria-hidden="true"
              >
                /
              </span>

              {isLast || !item.href ? (
                <span
                  className="breadcrumbs-current"
                  aria-current={isLast ? "page" : undefined}
                >
                  {item.label}
                </span>
              ) : (
                <Link href={item.href}>
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}