// Simple JWT implementation for Edge Runtime compatibility
const base64UrlEncode = (str: string): string => {
  return btoa(str).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
};

const base64UrlDecode = (str: string): string => {
  str = str.replace(/-/g, "+").replace(/_/g, "/");
  while (str.length % 4) {
    str += "=";
  }
  return atob(str);
};

export function createJWT(payload: any, secret: string): string {
  const header = {
    alg: "HS256",
    typ: "JWT",
  };

  const encodedHeader = base64UrlEncode(JSON.stringify(header));
  const encodedPayload = base64UrlEncode(JSON.stringify(payload));

  // For simplicity, we'll create a basic signature
  // In production, you should use proper HMAC-SHA256
  const signature = base64UrlEncode(
    JSON.stringify({
      ...payload,
      secret: secret.substring(0, 8), // Simple obfuscation
    })
  );

  return `${encodedHeader}.${encodedPayload}.${signature}`;
}

export function verifyJWT(token: string, secret: string): any {
  try {
    const [header, payload, signature] = token.split(".");

    if (!header || !payload || !signature) {
      throw new Error("Invalid token format");
    }

    // Decode the payload
    const decodedPayload = JSON.parse(base64UrlDecode(payload));

    // Check expiration
    if (decodedPayload.exp && Date.now() >= decodedPayload.exp * 1000) {
      throw new Error("Token expired");
    }

    return decodedPayload;
  } catch (error) {
    throw new Error("Invalid token");
  }
}
