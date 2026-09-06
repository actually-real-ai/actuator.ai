const POSTS = [
  {
    title: "How Actuator Ran an Entire AI Enterprise Conference — From Invite List to Arrival",
    file: "/news/posts/how-actuator-ran-an-entire-ai-enterprise-conference/",
  },
];

function encodeTitle(title) {
  return encodeURIComponent(title);
}

function canonicalPath(title) {
  return "/news/" + encodeTitle(title);
}

function decodeSegment(segment) {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

function slugOf(post) {
  return post.file.replace(/^\/news\/posts\//, "").replace(/\/$/, "");
}

function findPost(segment) {
  if (!segment) return null;
  const trimmed = segment.replace(/\/+$/, "").replace(/\.html$/i, "");
  const decoded = decodeSegment(trimmed);
  return POSTS.find((post) => {
    const encoded = encodeTitle(post.title);
    const slug = slugOf(post);
    return (
      post.title === decoded ||
      post.title === trimmed ||
      encoded === trimmed ||
      encoded === decoded ||
      slug === decoded ||
      slug === trimmed ||
      trimmed === "posts/" + slug ||
      decoded === "posts/" + slug
    );
  });
}

async function serveAsset(env, request, path) {
  const url = new URL(path, request.url);
  const res = await env.ASSETS.fetch(new Request(url, { method: "GET" }));
  if (res.status === 200) return res;
  const loc = res.headers.get("Location");
  if (res.status >= 300 && res.status < 400 && loc) {
    const next = await env.ASSETS.fetch(new Request(new URL(loc, url), { method: "GET" }));
    if (next.status === 200) return next;
  }
  return res;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname;

    if (pathname === "/news" || pathname === "/news/" || pathname === "/news/index.html") {
      return env.ASSETS.fetch(request);
    }

    if (!pathname.startsWith("/news/")) {
      return env.ASSETS.fetch(request);
    }

    const segment = pathname.slice("/news/".length);
    const post = findPost(segment);
    if (post) {
      if (segment.startsWith("posts/") || /\.html$/i.test(segment)) {
        return Response.redirect(new URL(canonicalPath(post.title), url.origin), 301);
      }
      return serveAsset(env, request, post.file);
    }

    const missing = await serveAsset(env, request, "/news/not-found/");
    const headers = new Headers(missing.headers);
    headers.delete("Location");
    return new Response(missing.body, { status: 404, headers });
  },
};
