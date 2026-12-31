import { describe, expect, it } from 'vitest';

import getDAppsStats from './getDAppsStats';

describe('getDAppsStats', () => {
  it('lists the Ethereum swap shortcut once on the extension without exposing platform metadata', () => {
    const { dApps } = getDAppsStats('extension');
    const matches = dApps.filter(dapp => dapp.slug === 'bitpont');

    expect(matches).toHaveLength(1);
    expect(matches[0]).toMatchObject({
      dappUrl: 'https://www.bitpont.com/swap/ethereum/',
      type: 'Exchanges',
      categories: expect.arrayContaining(['Exchanges', 'DeFi'])
    });
    expect(matches[0]).not.toHaveProperty('platforms');
  });

  it.each(['mobile', undefined, 'unknown'])('omits the extension shortcut for platform %s', platform => {
    const { dApps } = getDAppsStats(platform);

    expect(dApps.some(dapp => dapp.slug === 'bitpont')).toBe(false);
  });
});
