const UNKNOWN_CLIENT = 'inconnu';
const IPV6_PREFIX_GROUPS = 4;

function normalizeAddress(address: string): string {
  const trimmed = address.trim();

  if (!trimmed.includes(':') || trimmed.includes('.')) {
    return trimmed;
  }

  return trimmed.split(':').slice(0, IPV6_PREFIX_GROUPS).join(':');
}

export function readClientIp(headers: Headers): string {
  const realIp = headers.get('x-real-ip');

  if (realIp && realIp.trim().length > 0) {
    return normalizeAddress(realIp);
  }

  const forwardedFor = headers.get('x-forwarded-for');

  if (forwardedFor) {
    const addresses = forwardedFor.split(',');
    const lastAddress = addresses[addresses.length - 1];

    if (lastAddress && lastAddress.trim().length > 0) {
      return normalizeAddress(lastAddress);
    }
  }

  return UNKNOWN_CLIENT;
}
