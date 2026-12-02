/** A package published for other developers to use. */
export type OpenSourcePackage = {
  name: string;
  /** Where it is published, shown next to the name. */
  registry: string;
  summary: string;
  href: string;
};

export const openSource: OpenSourcePackage[] = [
  {
    name: "react-native-bright-zone",
    registry: "npm",
    summary:
      "Raises the screen brightness while a QR code, barcode or pass is on screen, and puts it back afterwards. A hook, a wrapper view and a QR component for React Native and Expo, with a replaceable device layer and 46 tests.",
    href: "https://www.npmjs.com/package/react-native-bright-zone",
  },
];
