import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { PerformanceTierProvider } from './context/PerformanceTier';
import { AppRoutes } from './App';

export function render(url = '/'): string {
  return renderToString(
    <PerformanceTierProvider>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </PerformanceTierProvider>
  );
}
