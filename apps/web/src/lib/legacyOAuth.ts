// Keep OAuth state/PKCE in the same origin and tab as the registered provider callback.
export const LEGACY_CONNECTIONS_URL='https://nestaffiliate.millionsnest.com/connections';
export function requiresLegacyOAuth(origin:string):boolean {
  return origin==='https://nestcommerce.millionsnest.com';
}
