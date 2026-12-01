const BASE: string = import.meta.env.VITE_OAUTH2_BASE;

const OAUTH_PATHS = {
  google: `${BASE}/google`,
  facebook: `${BASE}/facebook`,
}

export const getOauth2Paths = () => OAUTH_PATHS;