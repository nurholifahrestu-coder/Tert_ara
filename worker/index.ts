interface Env {
  ASSETS: Fetcher;
  APP_NAME: string;
  APP_ENV: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return Response.json({
        ok: true,
        app: env.APP_NAME,
        environment: env.APP_ENV,
        message: "TERTARA API is running"
      });
    }

    return env.ASSETS.fetch(request);
  }
};