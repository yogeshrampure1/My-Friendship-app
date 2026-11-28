const baseUrl = process.env.NEXT_PUBLIC_ASGARDEO_BASE_URL;

let discoveryPromise: Promise<{
  introspection_endpoint: string;
  userInfo_endpoint: string;
}> | null = null;

function getDiscovery() {
  discoveryPromise =
    discoveryPromise ||
    fetch(`${baseUrl}/.well-known/openid-configuration`).then((res) =>
      res.json(),
    );
  return discoveryPromise;
}

export async function verifyToken(token: string) {
  if (!token) {
    return Promise.reject(new Error("Token is required"));
  }

  const discovery = getDiscovery();

  const introspectResponse = await fetch(
    (await discovery).introspection_endpoint,
    {
      method: "POST",
      headers: {
        Authorization: `Basic ${btoa(`${process.env.NEXT_PUBLIC_ASGARDEO_CLIENT_ID}:${process.env.ASGARDEO_CLIENT_SECRET}`)}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        token,
      }),
    },
  );
}
