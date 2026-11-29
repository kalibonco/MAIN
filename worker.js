const CONFIG = {
  target: "https://web.facebook.com/kali.bonco",
  status: 302, 
  cacheSeconds: 300, 
  allowedMethods: ["GET", "HEAD"],
};

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "DENY",
};

function redirect() {
  return new Response(null, {
    status: CONFIG.status,
    headers: {
      Location: CONFIG.target,
      "Cache-Control": `public, max-age=${CONFIG.cacheSeconds}`,
      ...SECURITY_HEADERS,
    },
  });
}

function methodNotAllowed() {
  return new Response("Method Not Allowed", {
    status: 405,
    headers: {
      Allow: CONFIG.allowedMethods.join(", "),
      "Content-Type": "text/plain; charset=utf-8",
      ...SECURITY_HEADERS,
    },
  });
}

export default {
  async fetch(request) {
    try {
      if (!CONFIG.allowedMethods.includes(request.method)) {
        return methodNotAllowed();
      }
      return redirect();
    } catch (err) {
      console.error("Redirect error:", err);
      return new Response("Internal Server Error", {
        status: 500,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          ...SECURITY_HEADERS,
        },
      });
    }
  },
};
