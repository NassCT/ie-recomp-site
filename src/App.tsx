import type { ComponentType } from 'react';
import { Layout } from './components/Layout.tsx';
import { SiteProvider } from './lib/context.tsx';
import type { Dict } from './i18n/index.ts';
import type { Lang, Page } from './data/site.ts';
import type { ReleaseNotes } from './data/releases.ts';
import { Home } from './pages/Home.tsx';
import { Games } from './pages/Games.tsx';
import { Ie1, Ie2, Ie3 } from './pages/Game.tsx';
import { Compat } from './pages/Compat.tsx';
import { News } from './pages/News.tsx';
import { Download } from './pages/Download.tsx';
import { Guide } from './pages/Guide.tsx';
import { Mods } from './pages/Mods.tsx';
import { Faq } from './pages/Faq.tsx';
import { Discord } from './pages/Discord.tsx';
import { Legal } from './pages/Legal.tsx';

const VIEWS: Record<Page, ComponentType> = {
  home: Home,
  games: Games,
  ie1: Ie1,
  ie2: Ie2,
  ie3: Ie3,
  compat: Compat,
  news: News,
  download: Download,
  guide: Guide,
  mods: Mods,
  faq: Faq,
  discord: Discord,
  legal: Legal,
};

export function App({ lang, page, t, notes }: { lang: Lang; page: Page; t: Dict; notes: ReleaseNotes }) {
  const View = VIEWS[page];
  return (
    <SiteProvider value={{ lang, page, t, notes }}>
      <Layout>
        <View />
      </Layout>
    </SiteProvider>
  );
}
