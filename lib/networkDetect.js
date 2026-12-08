export function normaliseNetwork(value) {
  const text = String(value || '').toLowerCase();
  if (text.includes('mainnet') || text.includes('public')) return 'mainnet';
  if (text.includes('futurenet')) return 'futurenet';
  if (text.includes('testnet') || text.includes('test sdf')) return 'testnet';
  return null;
}

export function detectNetworkFromRpc(url) {
  return normaliseNetwork(url);
}

export function networksMatch(wallet, rpc) {
  const walletNetwork = normaliseNetwork(wallet);
  const rpcNetwork = detectNetworkFromRpc(rpc);
  return !walletNetwork || !rpcNetwork || walletNetwork === rpcNetwork;
}
