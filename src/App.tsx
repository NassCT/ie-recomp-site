import type { ComponentType } from 'react';
import { Layout } from './components/Layout.tsx';
import { SiteProvider } from './lib/context.tsx';
import type { Dict } from './i18n/index.ts';
import type { Lang, Page } from './data/site.ts';
import { Home } from './pages/Home.tsx';
import { Games } from './pages/Games.tsx';
import { Download } from './pages/Download.tsx';
import { Guide } from './pages/Guide.tsx';
import { Mods } from './pages/Mods.tsx';
import { Faq } from './pages/Faq.tsx';
import { Discord } from './pages/Discord.tsx';
import { Legal } from './pages/Legal.tsx';

const VIEWS: Record<Page, ComponentType> = {
  home: Home,
  games: Games,
  download: Download,
  guide: Guide,
  mods: Mods,
  faq: Faq,
  discord: Discord,
  legal: Legal,
};

export function App({ lang, page, t }: { lang: Lang; page: Page; t: Dict }) {
  const View = VIEWS[page];
  return (
    <SiteProvider value={{ lang, page, t }}>
      <Layout>
        <View />
      </Layout>
    </SiteProvider>
  );
}
