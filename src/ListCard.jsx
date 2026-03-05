import { Rayon } from "./Rayon";

const TARGET_LIST_ID = "frente_amplio_unitario";
const TARGET_NUMBER = "3";

export function ListCard({
  item,
  logoMarked,
  numberMarked,
  onLogoClick,
  onNumberClick,
  showGuide = false,
}) {
  if (item?.isEmpty) {
    return (
      <div className="tc-cell-empty">
        <div className="tc-inner" />
      </div>
    );
  }

  if (item?.isBlank) {
    return (
      <div className="tc-cell">
        <div className="tc-inner tc-blank">
          <div className="tc-blankText">
            <div>VOTO EN</div>
            <div>BLANCO</div>
          </div>
        </div>
      </div>
    );
  }

  const isPreferente = !!item?.preferente;
  const numbers = Array.isArray(item?.numbers)
    ? item.numbers.map((x) => String(x)).filter(Boolean)
    : [];

  const isTargetList = item?.id === TARGET_LIST_ID;
  const guideOn = showGuide && isTargetList;

  return (
    <div className="tc-cell">
      <div className={`tc-inner tc-card tc-card--rel ${guideOn ? "tc-guideCard" : ""}`}>
        {/* IZQUIERDA */}
        <div className="tc-left">
          <div className="tc-title" title={item?.name ?? ""}>
            {item?.name}
          </div>

          <div className="tc-logoWrap">
            <button
              type="button"
              className={`tc-logoBtn ${guideOn ? "tc-guideLogo" : ""}`}
              onClick={() => onLogoClick?.(item?.id)}
              aria-label={`Marcar lista ${item?.name ?? ""}`}
              title="Marcar lista"
              disabled={!isTargetList}
            >
              {item?.logo ? (
                <img
                  src={item.logo}
                  alt={item?.name ?? "Logo"}
                  className="tc-logo"
                  draggable="false"
                />
              ) : (
                <div className="tc-logoPh" />
              )}

              {logoMarked ? <Rayon size="lg" /> : null}
            </button>
          </div>

          <div className="tc-pref">{isPreferente ? "PREFERENTE" : "NO PREFERENTE"}</div>
        </div>

        {/* DERECHA */}
        <div className="tc-right">
          {isPreferente ? (
            <div className="tc-numGrid">
              {numbers.map((n) => {
                const isTargetNumber = isTargetList && n === TARGET_NUMBER;
                return (
                  <button
                    key={`${item?.id}-${n}`}
                    type="button"
                    className={`tc-numCell tc-numCell--btn ${guideOn && isTargetNumber ? "tc-guideNum" : ""}`}
                    onClick={() => onNumberClick?.(item?.id, n)}
                    title={`Marcar ${n}`}
                    disabled={!isTargetNumber}
                  >
                    {n}
                    {numberMarked && isTargetNumber ? <Rayon size="sm" /> : null}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="tc-noNums" />
          )}
        </div>

        {/* label step (lo pintamos con CSS usando data-attr) */}
        
      </div>
    </div>
  );
}