import {createRequestHandler, RouterContextProvider} from 'react-router';
import * as serverBuild from 'virtual:react-router/server-build';
import {envContext} from '~/lib/env';

const handleRequest = createRequestHandler(serverBuild, process.env.NODE_ENV);

function normalizeRequestProtocol(rawRequest: Request): Request {
  const forwardedProto = rawRequest.headers.get('x-forwarded-proto');
  if (forwardedProto?.toLowerCase() !== 'https') {
    return rawRequest;
  }

  const url = new URL(rawRequest.url);
  if (url.protocol === 'https:') {
    return rawRequest;
  }

  url.protocol = 'https:';
  return new Request(url, rawRequest);
}

export default {
  async fetch(
    rawRequest: Request,
    env: Env,
    executionContext: ExecutionContext,
  ): Promise<Response> {
    try {
      const request = normalizeRequestProtocol(rawRequest);
      const routerContext = new RouterContextProvider();

      routerContext.cache = await caches.open('hydrogen-v1');
      routerContext.env = env;
      routerContext.waitUntil = executionContext.waitUntil.bind(executionContext);
      routerContext.set(envContext, env);

      return await handleRequest(request, routerContext);
    } catch (error) {
      console.error(error);
      return new Response('An unexpected error occurred', {status: 500});
    }
  },
};
