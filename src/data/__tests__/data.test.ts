import { describe, expect, it, vi } from 'vitest';

import { getDefaultAttachments } from '@/data/attachments';
import {
  type IData,
  type PlayerName,
  type base64String,
  createBase64DataString,
  createOutputData,
  parseInputData
} from '@/data/data';
import { getDefaultData } from '@/data/defaults';

const encode = (value: unknown) => btoa(JSON.stringify(value)) as base64String;

const roundTrip = (data: IData) => parseInputData(createBase64DataString(data) as base64String);

vi.stubGlobal('NODE_ENV', 'production'); // Silences the logger

// The example link from the README
const exampleRow = ['Squad Leader', 0, 2, 1, 62, 27, 19, 47, 0, 3, 1, 4, 2, 0, 1];

const exampleString = 'W1siU3F1YWQgTGVhZGVyIiwwLDIsMSw2MiwyNywxOSw0NywwLDMsMSw0LDIsMCwxXV0=' as base64String;

describe('player data', () => {
  it('survives a round trip', () => {
    const data = getDefaultData(0);

    expect(roundTrip(data)).toEqual(data);
  });

  it('keeps unicode characters in player names', () => {
    const [player] = getDefaultData(0).playerList;

    const name = 'Žluťoučký kůň 🐴' as PlayerName;

    expect(roundTrip({ playerList: [{ ...player, name }] }).playerList[0].name).toBe(name);
  });
});

describe('parseInputData', () => {
  // Fails when the order of the items in the data layer changes, which would break existing links
  it('reads an existing link', () => {
    expect(parseInputData(exampleString)).toEqual({
      playerList: [
        {
          name: 'Squad Leader',
          primaryWeaponCode: 'LIBERATOR',
          secondaryWeaponCode: 'SENATOR',
          grenadeCode: 'HIGH_EXPLOSIVE',
          stratagemCodeList: ['ANTI_TANK_MINES', 'ORBITAL_LASER', 'SHIELD_GENERATOR_PACK', 'MORTAR_SENTRY'],
          color: 'orange',
          perkCode: 'EXTRA_PADDING',
          boosterCode: 'HELLPOD_SPACE_OPTIMIZATION',
          primaryWeaponAttachments: {
            OPTICS: 'IRON_SIGHT',
            MUZZLE: 'MUZZLE_BRAKE',
            UNDERBARREL: 'NO_UNDERBARREL',
            MAGAZINE: 'SHORT_MAGAZINE'
          }
        }
      ]
    });
  });

  it('uses the default attachments for links created before attachments were introduced', () => {
    const [player] = parseInputData(encode([exampleRow.slice(0, 11)])).playerList;

    expect(player.primaryWeaponAttachments).toEqual(getDefaultAttachments('LIBERATOR'));
  });

  it('rejects a string that does not contain player data', () => {
    expect(() => parseInputData(btoa('not json') as base64String)).toThrow('Invalid player data');
  });
});

describe('createOutputData', () => {
  it('restores the array an existing link was created from', () => {
    expect(createOutputData(parseInputData(exampleString))).toEqual([exampleRow]);
  });

  it('stores an empty attachment category as -1', () => {
    const [player] = getDefaultData(0).playerList;

    const [row] = createOutputData({ playerList: [{ ...player, primaryWeaponAttachments: {} }] });

    expect(row.slice(-4)).toEqual([-1, -1, -1, -1]);
  });
});
