import { Container } from '@/components/ui/container';
import { siteVersion } from '@/content/version';

export function SiteFooter() {
  const versionLabel = `v${siteVersion}`;

  return (
    <footer className="border-t border-[var(--line)] py-7 pb-[max(1.75rem,env(safe-area-inset-bottom))]">
      <Container className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
        <p className="font-mono text-xs text-[var(--subtle)]">
          {versionLabel}
        </p>
        <p className="text-center font-mono text-xs text-[var(--subtle)]">
          © {new Date().getFullYear()} Copyright - Oteri Dennis
        </p>
        <p className="invisible font-mono text-xs" aria-hidden="true">
          {versionLabel}
        </p>
      </Container>
    </footer>
  );
}
