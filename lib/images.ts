/**
 * Curated photography library. Every image is referenced by role so the same
 * photograph is never reused across unrelated sections.
 * Source: Unsplash (https://unsplash.com/license).
 */
const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const photos = {
  // Landscapes
  mistyValley: unsplash("1542273917363-3b1817f69a2d"),
  greenHills: unsplash("1501854140801-50d01698950b"),
  cliffSunrise: unsplash("1470071459604-3b5ec3a7fe05"),
  aboveClouds: unsplash("1506905925346-21bda4d32df4"),
  alpineValley: unsplash("1464822759023-fed622ff2c3b"),
  layeredRidges: unsplash("1500964757637-c85e8a162699"),
  riverForest: unsplash("1473448912268-2022ce9509d8"),
  forestCoast: unsplash("1497436072909-60f360e1d4b1"),
  mistyForest: unsplash("1418065460487-3e41a6c84dc5"),
  fogCanopy: unsplash("1482192596544-9eb780fc7f66"),
  forestLight: unsplash("1425913397330-cf8af2ff40a1"),
  forestPath: unsplash("1441974231531-c6227db76b6e"),
  forestBridge: unsplash("1447752875215-b2761acb3c5d"),
  canopyBelow: unsplash("1513836279014-a89f7a76ae86"),
  lakeMountains: unsplash("1439853949127-fa647821eba0"),
  waterfall: unsplash("1433086966358-54859d0ed716"),
  pineSunset: unsplash("1511497584788-876760111969"),
  lonelyTree: unsplash("1502082553048-f009c37129b9"),
  ferns: unsplash("1497250681960-ef046c08a56e"),
  leaves: unsplash("1518531933037-91b2f5f229cc"),
  ocean: unsplash("1559827260-dc66d52bef19"),
  wheatSunset: unsplash("1500382017468-9049fed747ef"),

  // Energy & infrastructure
  solarField: unsplash("1509391366360-2e959784a276"),
  solarSky: unsplash("1508514177221-188b1cf16e9d"),
  solarAerial: unsplash("1497435334941-8c899ee9e8e9"),
  solarInstall: unsplash("1559302504-64aae6ca6b6d"),
  solarRooftop: unsplash("1613665813446-82a78c468a1d"),
  solarGrass: unsplash("1497440001374-f26997328c1b"),
  windHills: unsplash("1532601224476-15c79f2f7a51"),
  windSunset: unsplash("1466611653911-95081537e5b7"),
  windOffshore: unsplash("1548337138-e87d889cc369"),
  windSolar: unsplash("1595437193398-f24279553f4f"),
  pylons: unsplash("1473341304170-971dccb5ac1e"),
  greenConstruction: unsplash("1565008447742-97f6f38c985c"),
  industry: unsplash("1611273426858-450d8e3c9fce"),
  storm: unsplash("1527482797697-8795b05a13fe"),
  electrician: unsplash("1621905251189-08b45d6a269e"),

  // Architecture
  architectureWhite: unsplash("1487958449943-2429e8be8625"),
  architectureCurve: unsplash("1518005020951-eccb494ad742"),
  towers: unsplash("1486406146926-c627a92ad1ab"),
  modernHouse: unsplash("1600585154340-be6161a56a0c"),
  officeGlass: unsplash("1497366811353-6870744d04b2"),

  // Research & people at work
  handsSeedling: unsplash("1542601906990-b4d3fb778b09"),
  seedlingPots: unsplash("1523348837708-15d4a09cfac2"),
  seedlingPlanting: unsplash("1530836369250-ef72a3f5cda8"),
  seedlingRows: unsplash("1466692476868-aef1dfb1e735"),
  soilWork: unsplash("1569880153113-76e33fc52d5f"),
  soilTrowel: unsplash("1416879595882-3373a0480b5b"),
  lab: unsplash("1532094349884-543bc11b234d"),
  recycling: unsplash("1611284446314-60a58ac0deb9"),
  recyclingBins: unsplash("1532996122724-e3c354a0b15b"),
  workshop: unsplash("1552664730-d307ca884978"),
  teamTable: unsplash("1521737604893-d14cc237f11d"),
  meeting: unsplash("1556761175-b413da4baf72"),
  analytics: unsplash("1460925895917-afdab827c52f"),
  documents: unsplash("1454165804606-c3d57bc86b40"),

  // Portraits
  portraitA: unsplash("1500648767791-00dcc994a43e", 1200),
  portraitB: unsplash("1438761681033-6461ffad8d80", 1200),
  portraitC: unsplash("1573496359142-b8d87734a5a2", 1200),
  portraitD: unsplash("1472099645785-5658abf4ff4e", 1200),
  portraitE: unsplash("1580489944761-15a19d654956", 1200),
  portraitF: unsplash("1507003211169-0a1dd7228f2d", 1200),
} as const;
