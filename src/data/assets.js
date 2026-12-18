import { createContext, useContext } from "react";

/** `report(url)` puts a visible banner on the page naming an asset that failed to load. */
export const AssetsContext = createContext({ report: () => {} });

export const useAssetReport = () => useContext(AssetsContext).report;
