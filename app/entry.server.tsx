import {isbot} from 'isbot';
import {renderToReadableStream} from 'react-dom/server';
import type {EntryContext, RouterContextProvider} from 'react-router';
import {ServerRouter} from 'react-router';

export default async function handleRequest(
  request: Request,
  responseStatusCode: number,
  responseHeaders: Headers,
  reactRouterContext: EntryContext,
  _loadContext: RouterContextProvider,
) {
  let status = responseStatusCode;
  const userAgent = request.headers.get('user-agent');

  const body = await renderToReadableStream(
    <ServerRouter context={reactRouterContext} url={request.url} />,
    {
      signal: request.signal,
      onError(error: unknown) {
        console.error(error);
        status = 500;
      },
    },
  );

  if (userAgent && isbot(userAgent)) {
    await body.allReady;
  }

  responseHeaders.set('Content-Type', 'text/html; charset=utf-8');

  return new Response(body, {
    headers: responseHeaders,
    status,
  });
}
