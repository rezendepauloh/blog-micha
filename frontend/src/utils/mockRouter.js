import { RouterContext } from 'next/dist/shared/lib/router-context.shared-runtime';
import PropTypes from 'prop-types';
import { useEffect, useMemo, useState } from 'react';
import Router from 'next/router';

function RouterMock({ children, url = '/' }) {
  const [pathname, setPathname] = useState(url);

  const mockRouter = useMemo(
    () => ({
      pathname,
      route: pathname,
      asPath: pathname,
      query: {},
      basePath: '',
      isReady: true,
      isFallback: false,
      isPreview: false,
      isLocaleDomain: false,
      prefetch: async () => undefined,
      push: async (newPathname) => {
        setPathname(newPathname);
        return true;
      },
      replace: async (newPathname) => {
        setPathname(newPathname);
        return true;
      },
      reload: () => undefined,
      back: () => undefined,
      forward: () => undefined,
      beforePopState: () => undefined,
      events: {
        on: () => undefined,
        off: () => undefined,
        emit: () => undefined,
      },
    }),
    [pathname],
  );

  useEffect(() => {
    Router.router = mockRouter;
  }, [mockRouter]);

  return (
    <RouterContext.Provider value={mockRouter}>
      {children}
    </RouterContext.Provider>
  );
}

RouterMock.propTypes = {
  children: PropTypes.node.isRequired,
  url: PropTypes.string,
};

export default RouterMock;
