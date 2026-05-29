"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { TopNav } from "@/components/ui/TopNav";

// ─── 推荐短剧数据 ─────────────────────────────────────────────────────────────

const DRAMAS = [
  {
    id: 1,
    dramaId: "d1",
    cardImg: "https://p0.meituan.net/ingee/8a0701b0433c093c9c2656655533e44e1126774.png",
    bgImg:   "https://p0.meituan.net/ingee/f7f84e799a643c60d4a4895cdd5d457d713117.png",
  },
  {
    id: 2,
    dramaId: "d2",
    cardImg: "https://p0.meituan.net/ingee/7024efd501e72ea02f89c9dcf7c551e1912007.png",
    bgImg:   "https://p0.meituan.net/ingee/17fe266f423dcaaa96a52f42f614ecd9643116.png",
  },
  {
    id: 3,
    dramaId: "d3",
    cardImg: "https://p0.meituan.net/ingee/ebd13495892f4733c1cc3ac78bab79e7645178.png",
    bgImg:   "https://p0.meituan.net/ingee/b72a6fb372902f7fa06c4538e680d877558328.png",
  },
];

const N = DRAMAS.length; // 3

/**
 * 无限克隆轮播列表：
 *   索引 0   → DRAMAS[N-2] = 卡1（左侧预克隆，向左滑时的缓冲）
 *   索引 1   → DRAMAS[N-1] = 卡2（左侧克隆）
 *   索引 2   → DRAMAS[0]   = 卡1（真实起始，初始居中）
 *   索引 3   → DRAMAS[1]   = 卡2（真实）
 *   索引 4   → DRAMAS[2]   = 卡3（真实）
 *   索引 5   → DRAMAS[0]   = 卡1（右侧克隆，向右滑时的缓冲）
 *   索引 6   → DRAMAS[1]   = 卡2（右侧预克隆）
 *
 * 初始居中位置 = N - 1 = 2（真实卡1）
 * 向右滑到 5（克隆卡1）时，无动画瞬移回 2（真实卡1）
 * 向左滑到 1（克隆卡2）时，无动画瞬移回 4（真实卡3 → 其实是 N+1=4）
 *
 * 更通用写法：首尾各克隆 N 张，共 3N 张：
 *   [克隆后N张] + [真实N张] + [克隆前N张]
 *   真实区起始下标 = N，初始居中 = N + 0 = N
 */

// 首尾各克隆一圈，总长 3N
const CLONED: Array<{ drama: typeof DRAMAS[0]; key: string }> = [
  // 头部克隆（真实列表的最后 N 张）
  ...DRAMAS.map((d, i) => ({ drama: d, key: `clone-head-${i}` })),
  // 真实列表
  ...DRAMAS.map((d, i) => ({ drama: d, key: `real-${i}` })),
  // 尾部克隆（真实列表的最前 N 张）
  ...DRAMAS.map((d, i) => ({ drama: d, key: `clone-tail-${i}` })),
];

const CLONED_LEN  = CLONED.length; // 3 * N = 9
const REAL_START  = N;             // 真实区第一张在克隆列表中的索引（= N = 3）
const INIT_CENTER = REAL_START;    // 初始居中：真实第0张

/** 固定渐变蒙层 */
const GRADIENT_OVERLAY =
  "https://p0.meituan.net/ingee/3ef7d7a5568b533e74ee13e97e7c8b48346530.png";

/** 轮播圆点 */
const DOT_ACTIVE   = "https://p0.meituan.net/ingee/91745efd54de2caa8ebdaa6ba83873e06538.png";
const DOT_INACTIVE = "https://p0.meituan.net/ingee/1b61d141f0cd90c4c406772443d78491342.png";

/** 尺寸常量（375px 设计稿） */
const DESIGN_W    = 375;
const CARD_W      = 282;
const CARD_H      = 376;
const TEXT_H      = 188;
const CARD_TOP    = 206;
const SIDE_TOP    = 234;
const SIDE_ROTATE = 4;
const STEP        = CARD_W + 8;  // 相邻卡片中心间距 = 卡片宽 + 8px 间距

const AUTO_INTERVAL = 2000;

function px2vw(px: number) {
  return `${((px / DESIGN_W) * 100).toFixed(4)}vw`;
}

/** 把克隆列表中的绝对索引转换为真实的 drama 索引（0~N-1） */
function realIdx(clonedIdx: number): number {
  return ((clonedIdx - REAL_START) % N + N) % N;
}

export default function DramaPage() {
  /**
   * centerIdx  : 克隆列表中当前居中的绝对索引
   * animated   : 是否开启 CSS transition（瞬移时关闭）
   * textOpacity: 文案切图透明度
   * bgOpacity  : 背景蒙层透明度
   * isAnimating: 动画锁
   */
  const [centerIdx,   setCenterIdx]   = useState(INIT_CENTER);
  const [animated,    setAnimated]    = useState(true);

  const [bgOpacity,   setBgOpacity]   = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  // displayBgIdx 用于背景蒙层显示，基于真实 drama 索引
  const [displayBgIdx, setDisplayBgIdx] = useState(0);

  const router = useRouter();
  const autoTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragStartX   = useRef<number | null>(null);
  const isDragging   = useRef(false);
  const didDrag      = useRef(false);

  // ── 切换到相邻 centerIdx ──────────────────────────────────────────────────
  const goTo = useCallback(
    (nextCenter: number) => {
      if (isAnimating) return;
      setIsAnimating(true);

      const newRealIdx = realIdx(nextCenter);
      const oldRealIdx = realIdx(centerIdx);
      const bgChanged  = newRealIdx !== oldRealIdx;

      // Step 1：背景淡出
      if (bgChanged) {
        setBgOpacity(0);
      }

      // Step 2：150ms 后切卡（带动画）
      setTimeout(() => {
        setAnimated(true);
        setCenterIdx(nextCenter);
        if (bgChanged) {
          setDisplayBgIdx(newRealIdx);
          setBgOpacity(1);
        }
      }, bgChanged ? 150 : 0);

      // Step 3：动画完成后（420ms），检查是否需要无缝跳回真实区
      const jumpDelay = (bgChanged ? 150 : 0) + 430;
      setTimeout(() => {
        // 如果滑到了克隆区，无动画瞬移到真实区对应位置
        if (nextCenter < REAL_START || nextCenter >= REAL_START + N) {
          const corrected = REAL_START + ((nextCenter - REAL_START) % N + N) % N;
          setAnimated(false);
          setCenterIdx(corrected);
        }
        setIsAnimating(false);
      }, jumpDelay);
    },
    [isAnimating, centerIdx]
  );

  // ── 自动轮播 ──────────────────────────────────────────────────────────────
  const startAuto = useCallback(() => {
    if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
    autoTimerRef.current = setTimeout(() => goTo(centerIdx + 1), AUTO_INTERVAL);
  }, [centerIdx, goTo]);

  useEffect(() => {
    startAuto();
    return () => { if (autoTimerRef.current) clearTimeout(autoTimerRef.current); };
  }, [startAuto]);

  // ── 手势滑动 ──────────────────────────────────────────────────────────────
  const onPointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
    isDragging.current = true;
    didDrag.current = false;
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (!isDragging.current || dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    isDragging.current = false;
    dragStartX.current = null;
    if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
    if (Math.abs(dx) > 40) {
      // 左划 → 下一张（centerIdx+1），右划 → 上一张（centerIdx-1）
      didDrag.current = true;
      goTo(dx < 0 ? centerIdx + 1 : centerIdx - 1);
    } else {
      startAuto();
    }
  };
  const onPointerCancel = () => {
    isDragging.current = false;
    dragStartX.current = null;
    didDrag.current = false;
  };

  // ── 每张克隆卡片的位置样式 ────────────────────────────────────────────────
  /**
   * 每张克隆卡的位置由其在克隆列表中的绝对位置和 centerIdx 决定：
   *   offset = i - centerIdx
   *   offset = 0  → 居中
   *   offset = 1  → 右侧（+STEP）
   *   offset = -1 → 左侧（-STEP）
   *   |offset| > 1 → 屏幕外（不可见）
   *
   * transition 仅在 animated=true 时开启，瞬移时关闭避免闪烁。
   */
  const getCardStyle = (i: number): React.CSSProperties => {
    const offset    = i - centerIdx;
    const isCenter  = offset === 0;
    const isVisible = Math.abs(offset) <= 1;

    const shiftX    = offset * STEP;
    const shiftY    = isCenter ? 0 : SIDE_TOP - CARD_TOP;
    const rotate    = isCenter ? 0 : offset > 0 ? SIDE_ROTATE : -SIDE_ROTATE;

    return {
      position:        "absolute",
      width:           `${CARD_W}px`,
      height:          `${CARD_H}px`,
      left:            "50%",
      top:             `${CARD_TOP}px`,
      transform:       `translateX(calc(-50% + ${shiftX}px)) translateY(${shiftY}px) rotate(${rotate}deg)`,
      transformOrigin: "center center",
      zIndex:          isCenter ? 20 : 10,
      opacity:         isVisible ? 1 : 0,
      pointerEvents:   isVisible ? "auto" : "none",
      transition:      animated
        ? "transform 420ms cubic-bezier(0.34,1.26,0.64,1)"
        : "none",
      userSelect:      "none",
      WebkitUserSelect: "none",
    } as React.CSSProperties;
  };

  const dotTop     = CARD_TOP + CARD_H - 12;
  const curRealIdx = realIdx(centerIdx);

  return (
    <div
      style={{
        position:      "relative",
        width:         "100%",
        height:        "100%",
        background:    "#040301",
        overflow:      "hidden",
        display:       "flex",
        flexDirection: "column",
      }}
    >
      {/* ══ 层1：背景蒙层（随轮播淡切，按真实 drama 索引） ══ */}
      {DRAMAS.map((drama, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={drama.id}
          src={drama.bgImg}
          alt=""
          aria-hidden="true"
          draggable={false}
          style={{
            position:       "absolute",
            top:            0,
            left:           0,
            width:          "100%",
            height:         px2vw(544),
            maxHeight:      "544px",
            objectFit:      "cover",
            objectPosition: "top center",
            zIndex:         1,
            opacity:        i === displayBgIdx ? bgOpacity : 0,
            transition:     "opacity 220ms ease",
            pointerEvents:  "none",
            display:        "block",
          }}
        />
      ))}

      {/* ══ 层2：固定渐变蒙层 ══ */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={GRADIENT_OVERLAY}
        alt=""
        aria-hidden="true"
        draggable={false}
        style={{
          position:       "absolute",
          top:            0,
          left:           0,
          width:          "100%",
          height:         px2vw(544),
          maxHeight:      "544px",
          objectFit:      "cover",
          objectPosition: "top center",
          zIndex:         2,
          pointerEvents:  "none",
          display:        "block",
        }}
      />

      {/* ══ 层3：TopNav ══ */}
      <TopNav overlay />

      {/* ══ 层3.5：搜索筛选区 ══ */}
      <div
        style={{
          position: "absolute",
          top:      "88px",
          left:     0,
          right:    0,
          zIndex:   20,
          pointerEvents: "auto",
        }}
      >
        {/* 搜索切图：343×44，左右各留 16px */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://p0.meituan.net/ingee/243ce7868008de22033cb09c9a086b6c21194.png"
          alt=""
          draggable={false}
          style={{
            display:  "block",
            width:    "calc(100% - 32px)",
            height:   "44px",
            objectFit: "fill",
            marginLeft: "16px",
          }}
        />

        {/* 筛选切图：418×32，距离搜索 16px，左边距 16px，支持左右滑动 */}
        <div
          style={{
            marginTop:   "16px",
            marginLeft:  "16px",
            overflowX:   "auto",
            overflowY:   "hidden",
            WebkitOverflowScrolling: "touch",
            scrollbarWidth: "none",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://p0.meituan.net/ingee/a75889c708ff5f7dd592beb995e7767241033.png"
            alt=""
            draggable={false}
            style={{
              display:    "block",
              width:      "418px",
              height:     "32px",
              objectFit:  "fill",
              flexShrink: 0,
            }}
          />
        </div>
      </div>

      {/* ══ 层4：轮播卡片 + 圆点 ══ */}
      <div
        style={{
          position:    "absolute",
          inset:       0,
          zIndex:      15,
          touchAction: "pan-y",
        }}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
      >
        {/* 克隆列表中每张卡片 */}
        {CLONED.map(({ drama, key }, i) => {
          const offset   = i - centerIdx;
          const isCenter = offset === 0;

           return (
            <div
              key={key}
              style={{ ...getCardStyle(i), overflow: "hidden", borderRadius: "16px" }}
              onClick={() => {
                // 只有中央卡片且非拖拽时才跳转
                if (isCenter && !didDrag.current) {
                  router.push(`/drama/${drama.dramaId}`);
                }
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={drama.cardImg}
                alt=""
                draggable={false}
                 style={{
                   width:            "100%",
                   height:           "100%",
                   objectFit:        "cover",
                   display:          "block",
                   userSelect:       "none",
                   WebkitUserSelect: "none",
                   cursor:           isCenter ? "pointer" : "default",
                 }}
              />

            </div>
          );
        })}

        {/* 圆点指示器 */}
        <div
          style={{
            position:   "absolute",
            left:       "50%",
            top:        `${dotTop}px`,
            transform:  "translateX(-50%)",
            display:    "flex",
            alignItems: "center",
            gap:        "10px",
            zIndex:     25,
            pointerEvents: "none",
          }}
        >
          {DRAMAS.map((_, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src={i === curRealIdx ? DOT_ACTIVE : DOT_INACTIVE}
              alt=""
              aria-hidden="true"
              draggable={false}
              style={{
                width:      i === curRealIdx ? "20px" : "8px",
                height:     i === curRealIdx ? "20px" : "8px",
                display:    "block",
                flexShrink: 0,
                transition: "opacity 200ms ease",
              }}
            />
          ))}
        </div>
      </div>

      {/* ══ 层5：可滚动主内容区域 ══ */}
      <div
        style={{
          position:  "absolute",
          top:       `${dotTop}px`,
          left:      0,
          right:     0,
          bottom:    0,
          overflowY: "auto",
          zIndex:    10,
          WebkitOverflowScrolling: "touch",
        }}
      >
        {/* ── 内容分区：30 HOT Drama This Week ── */}
        <div style={{ padding: "16px 0 0" }}>

          {/* 标题行 */}
          <div
            style={{
              display:     "flex",
              alignItems:  "center",
              paddingLeft: "16px",
              paddingRight: "16px",
              marginBottom: "16px",
            }}
          >
            <span
              style={{
                flex:       1,
                fontFamily: "Poppins, sans-serif",
                fontWeight: 700,
                fontSize:   "20px",
                lineHeight: "40px",
                color:      "#FFFFFF",
                whiteSpace: "nowrap",
                overflow:   "hidden",
                textOverflow: "ellipsis",
              }}
            >
              30 HOT Drama This Week
            </span>
            {/* 右箭头图标 16×16 */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://p0.meituan.net/ingee/7bdb73c651fe04e82a780a74c0690c2c362.png"
              alt=""
              aria-hidden="true"
              draggable={false}
              style={{ width: "16px", height: "16px", display: "block", flexShrink: 0 }}
            />
          </div>

          {/* 短剧卡片横向列表，可左右滑动 */}
          {(() => {
            // 用闭包维护 pointerDown 位置，区分点击与横向拖拽
            let listPointerStartX = 0;
            return (
              <div
                style={{
                  display:    "flex",
                  flexDirection: "row",
                  gap:        "12px",
                  paddingLeft: "16px",
                  paddingRight: "16px",
                  overflowX:  "auto",
                  overflowY:  "hidden",
                  WebkitOverflowScrolling: "touch",
                  scrollbarWidth: "none",
                  paddingBottom: "16px",
                }}
              >
                {[
                  { src: "https://p0.meituan.net/ingee/073e630c41ecdac6d02f130917a1ad07212267.png", dramaId: "d1" },
                  { src: "https://p0.meituan.net/ingee/86b46f40793b1f0eb0bc7dd7afe999a1527833.png", dramaId: "d2" },
                  { src: "https://p0.meituan.net/ingee/fee7bf8bbe7faefaee9e2e028300eb35474562.png", dramaId: "d3" },
                ].map(({ src, dramaId }, idx) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={idx}
                    src={src}
                    alt=""
                    draggable={false}
                    onPointerDown={(e) => { listPointerStartX = e.clientX; }}
                    onPointerUp={(e) => {
                      // 横向位移 < 8px 才算点击，避免滑动时误触发跳转
                      if (Math.abs(e.clientX - listPointerStartX) < 8) {
                        router.push(`/drama/${dramaId}`);
                      }
                    }}
                    style={{
                      display:    "block",
                      width:      "150px",
                      height:     "200px",
                      objectFit:  "cover",
                      borderRadius: "8px",
                      flexShrink: 0,
                      cursor:     "pointer",
                    }}
                  />
                ))}
              </div>
            );
          })()}

        </div>
      </div>
    </div>
  );
}