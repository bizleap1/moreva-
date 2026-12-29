import Link from "next/link";

export default function AuthShell({ title, subtitle, children }) {
  return (
    <section className="wrap auth-page">
      <div className="auth-card">
        <div className="auth-head">
          <img
            className="auth-logo"
            src="/images/logo.png"
            alt="MOREVA"
            width="544"
            height="120"
          />
          <h1>{title}</h1>
          {subtitle && <p className="auth-subtitle">{subtitle}</p>}
        </div>
        {children}
        <p className="auth-back">
          <Link href="/" className="text-link">
            Return to MOREVA
          </Link>
        </p>
      </div>
    </section>
  );
}
