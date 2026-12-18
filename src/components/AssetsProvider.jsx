import { useCallback, useMemo, useState } from "react";
import { AssetsContext } from "../data/assets.js";

export function AssetsProvider({ children }) {
  const [failed, setFailed] = useState([]);
  const report = useCallback(
    (url) => setFailed((list) => (list.includes(url) ? list : [...list, url])),
    [],
  );
  const value = useMemo(() => ({ report }), [report]);

  return (
    <AssetsContext.Provider value={value}>
      {children}
      <div className={`asset-banner${failed.length ? " is-on" : ""}`} role="alert">
        {failed.length ? `Couldn't load image: ${failed.join(", ")}` : null}
      </div>
    </AssetsContext.Provider>
  );
}
