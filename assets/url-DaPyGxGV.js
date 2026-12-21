var e=`import type { UrlLocation } from '@tiekit/form/url';

function splitHash(hash: string): { readonly path: string; readonly query: string } {
  const withoutHash = hash.startsWith('#') ? hash.slice(1) : hash;
  const index = withoutHash.indexOf('?');
  if (index === -1) return { path: withoutHash === '' ? '/grid' : withoutHash, query: '' };
  return {
    path: withoutHash.slice(0, index) || '/grid',
    query: withoutHash.slice(index + 1),
  };
}

export function hashUrlLocation(): UrlLocation {
  return {
    read: () => splitHash(window.location.hash).query,
    write: (search, mode) => {
      const { path } = splitHash(window.location.hash);
      const next = \`#\${path}\${search === '' ? '' : \`?\${search}\`}\`;
      if (window.location.hash === next) return;
      if (mode === 'push') window.history.pushState(null, '', next);
      else window.history.replaceState(null, '', next);
    },
    subscribe: (listener) => {
      window.addEventListener('popstate', listener);
      window.addEventListener('hashchange', listener);
      return () => {
        window.removeEventListener('popstate', listener);
        window.removeEventListener('hashchange', listener);
      };
    },
  };
}
`;export{e as default};