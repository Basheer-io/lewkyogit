// GitHub rules: 1-39 chars, alphanumeric or single hyphens, no leading/trailing hyphen.
export const USERNAME_RE = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i;
