export interface AdminCredentials {
  username: string;
  password: string;
}

export function getAdminCredentials(): AdminCredentials {
  return {
    username: process.env.ADMIN_USER || "ganesh",
    password: process.env.ADMIN_PASSWORD || "afosop-admin",
  };
}

export function isAdminAuthorized(request: Request): boolean {
  const { username, password } = getAdminCredentials();

  const adminHeader = request.headers.get("x-admin-password");
  if (adminHeader && adminHeader === password) {
    return true;
  }

  const authHeader = request.headers.get("authorization");
  if (!authHeader) {
    return false;
  }

  if (authHeader.startsWith("Bearer ")) {
    const token = authHeader.slice(7).trim();
    return token === password;
  }

  if (authHeader.startsWith("Basic ")) {
    try {
      const encoded = authHeader.slice(6).trim();
      const decoded = atob(encoded);
      const colonIdx = decoded.indexOf(":");
      if (colonIdx === -1) return false;
      const reqUser = decoded.slice(0, colonIdx);
      const reqPass = decoded.slice(colonIdx + 1);
      return reqUser === username && reqPass === password;
    } catch {
      return false;
    }
  }

  return false;
}
