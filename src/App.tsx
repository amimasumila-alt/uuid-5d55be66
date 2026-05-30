import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Shield, ArrowRight } from "lucide-react";

export default function App() {
  return (
    <main className="relative min-h-screen bg-background-primary overflow-hidden">
      {/* ── Ambient glow ── */}
      <div
        aria-hidden="true"
        className="fixed top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-accent-gold/3 blur-[160px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-accent-violet/4 blur-[150px] pointer-events-none"
      />

      {/* ── Hero Section ── */}
      <section className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-24">
        {/* Brand mark */}
        <div className="mb-8">
          <svg
            width="72"
            height="72"
            viewBox="0 0 72 72"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* I structural pillar */}
            <rect x="28" y="10" width="4" height="52" rx="1" fill="#C5A23E" />
            {/* G protective shield */}
            <path
              d="M36 12C36 12 52 20 52 36C52 44 46 52 40 56C38 58 36 58 36 58"
              stroke="#C5A23E"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M36 12C36 12 20 20 20 36C20 44 26 52 32 56C34 58 36 58 36 58"
              stroke="#C5A23E"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M46 48L52 54"
              stroke="#C5A23E"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Wordmark */}
        <h1 className="font-display font-bold text-5xl md:text-7xl lg:text-8xl tracking-[-0.03em] text-text-primary mb-2 text-center">
          SB<span className="text-accent-gold">TRADEX</span>
        </h1>

        {/* Tagline */}
        <p className="label mt-4 text-center max-w-md leading-relaxed text-text-secondary/80">
          Where Capital Meets Conviction
        </p>

        {/* Byline */}
        <p className="text-[0.625rem] tracking-[0.25em] uppercase text-text-muted mt-6 font-body font-medium">
          by <span className="text-accent-gold">IKTAJ GROUP</span>
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-12">
          <Button variant="primary-gold" size="lg" icon={<Shield size={16} />}>
            Enter the War Room
          </Button>
          <Button variant="outline-gold" size="lg" icon={<ArrowRight size={16} />} iconPosition="right">
            Discover More
          </Button>
        </div>

        {/* ── Preview Cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-24 w-full max-w-5xl">
          <Card variant="glass" radius="brutalist" padding="md">
            <CardHeader>
              <CardTitle as="h4" className="flex items-center gap-2">
                <TrendingUp size={16} className="text-profit" />
                <span className="label !text-[0.625rem] !text-text-muted">Market Pulse</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-mono text-2xl font-semibold text-profit">+2.47%</p>
              <p className="text-text-secondary text-xs mt-1">S&P 500 · Last 24h</p>
            </CardContent>
            <CardFooter withBorder={false}>
              <span className="text-[0.625rem] text-text-muted font-mono">Updated 14s ago</span>
            </CardFooter>
          </Card>

          <Card variant="glass" radius="brutalist" padding="md">
            <CardHeader>
              <CardTitle as="h4" className="flex items-center gap-2">
                <TrendingDown size={16} className="text-loss" />
                <span className="label !text-[0.625rem] !text-text-muted">Risk Index</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-mono text-2xl font-semibold text-loss">-0.83%</p>
              <p className="text-text-secondary text-xs mt-1">Volatility Adjusted</p>
            </CardContent>
            <CardFooter withBorder={false}>
              <span className="text-[0.625rem] text-text-muted font-mono">Updated 7s ago</span>
            </CardFooter>
          </Card>

          <Card variant="gold-accent" radius="brutalist" padding="md">
            <CardHeader>
              <CardTitle as="h4" className="flex items-center gap-2">
                <Shield size={16} className="text-accent-gold" />
                <span className="label !text-[0.625rem] !text-accent-gold/80">Conviction Score</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-mono text-2xl font-semibold text-accent-gold">92.4</p>
              <p className="text-text-secondary text-xs mt-1">Portfolio Health</p>
            </CardContent>
            <CardFooter withBorder={false}>
              <span className="text-[0.625rem] text-accent-gold/50 font-mono">Premium Signal</span>
            </CardFooter>
          </Card>
        </div>

        {/* ── Footer ── */}
        <p className="text-[0.5rem] tracking-[0.3em] uppercase text-text-muted/40 mt-32 font-body">
          Invite-Only · Institutional Grade · &copy; {new Date().getFullYear()} IKTAJ GROUP
        </p>
      </section>
    </main>
  );
}
