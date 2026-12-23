"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

const W = 640;
const H = 150;
const MIN = 2000;
const MAX = 9000;
const PAD = { l: 20, r: 20 };

// Illustrative model, not fitted to data. The final price starts from the middle of
// the zone of possible agreement and is pulled towards the first offer by an
// anchoring weight. The weights are invented; only their direction follows the
// research: first offers pull outcomes their way (Galinsky and Mussweiler 2001),
// precise offers draw smaller adjustments (Mason and colleagues 2013), and focusing
// on information that contradicts the anchor removed the first-offer advantage.
function settle(sellerMin: number, buyerMax: number, offer: number, precise: boolean, defended: boolean) {
  if (sellerMin > buyerMax) return null;
  const mid = (sellerMin + buyerMax) / 2;
  const w = defended ? 0 : precise ? 0.5 : 0.4;
  const raw = mid + w * (offer - mid);
  return { mid, price: Math.min(buyerMax, Math.max(sellerMin, raw)) };
}

const gbp = (v: number) => `£${Math.round(v).toLocaleString("en-GB")}`;

export function NegotiationFirstOfferDemo() {
  const [sellerMin, setSellerMin] = useState(4000);
  const [buyerMax, setBuyerMax] = useState(6000);
  const [mover, setMover] = useState<"seller" | "buyer">("seller");
  const [roundOffer, setRoundOffer] = useState(7000);
  const [precise, setPrecise] = useState(false);
  const [defended, setDefended] = useState(false);
  const offer = precise ? roundOffer + (mover === "seller" ? -215 : 185) : roundOffer;
  const res = settle(sellerMin, buyerMax, offer, precise, defended);
  const x = (v: number) => PAD.l + ((Math.max(MIN, Math.min(MAX, v)) - MIN) / (MAX - MIN)) * (W - PAD.l - PAD.r);
  const other = mover === "seller" ? "buyer" : "seller";
  const gain = res ? (mover === "seller" ? res.price - res.mid : res.mid - res.price) : 0;

  const label = res
    ? `Seller's walk-away price ${gbp(sellerMin)}, buyer's ${gbp(buyerMax)}. The ${mover} opens at ${gbp(offer)}. The model settles at ${gbp(res.price)}, against a midpoint of ${gbp(res.mid)}.`
    : `No zone of agreement: the seller needs at least ${gbp(sellerMin)} but the buyer will pay at most ${gbp(buyerMax)}.`;

  return (
    <Frame
      title="Try it: a used-car negotiation"
      caption="An illustrative model, not data. The pull of the first offer is set by invented weights. Only the directions come from the research: first offers anchor outcomes, precise offers draw smaller adjustments, and a counterpart who focuses on information that contradicts the anchor removes the first mover's advantage."
    >
      <div className="space-y-2">
        <Slider label="Seller's walk-away price" value={sellerMin} min={3000} max={6500} step={100} onChange={setSellerMin} format={gbp} />
        <Slider label="Buyer's walk-away price" value={buyerMax} min={3500} max={7500} step={100} onChange={setBuyerMax} format={gbp} />
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="w-40 text-muted">Who opens?</span>
          <Pill
            active={mover === "seller"}
            onClick={() => {
              setMover("seller");
              setRoundOffer(7000);
            }}
          >
            Seller
          </Pill>
          <Pill
            active={mover === "buyer"}
            onClick={() => {
              setMover("buyer");
              setRoundOffer(3500);
            }}
          >
            Buyer
          </Pill>
        </div>
        <Slider label="First offer" value={roundOffer} min={2500} max={8500} step={100} onChange={setRoundOffer} format={() => gbp(offer)} />
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="w-40 text-muted">Offer style</span>
          <Pill active={!precise} onClick={() => setPrecise(false)}>
            Round number
          </Pill>
          <Pill active={precise} onClick={() => setPrecise(true)}>
            Precise number
          </Pill>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="w-40 text-muted">The {other}&apos;s focus</span>
          <Pill active={!defended} onClick={() => setDefended(false)}>
            Reacts to the offer
          </Pill>
          <Pill active={defended} onClick={() => setDefended(true)}>
            Thinks about own target and the other side&apos;s alternatives
          </Pill>
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="mt-4 w-full" role="img" aria-label={label}>
        <line x1={PAD.l} x2={W - PAD.r} y1={70} y2={70} stroke={C.grid} strokeWidth="8" strokeLinecap="round" />
        {res && <rect x={x(sellerMin)} y={62} width={x(buyerMax) - x(sellerMin)} height={16} rx="4" fill={C.good} opacity="0.35" />}
        {[3000, 4000, 5000, 6000, 7000, 8000].map((t) => (
          <text key={t} x={x(t)} y={H - 8} textAnchor="middle" fontSize="11" fill={C.soft}>
            {gbp(t)}
          </text>
        ))}
        <g>
          <line x1={x(sellerMin)} x2={x(sellerMin)} y1={52} y2={88} stroke={C.a} strokeWidth="2.5" />
          <text x={x(sellerMin)} y={104} textAnchor="middle" fontSize="11" fill={C.a}>
            seller&apos;s minimum
          </text>
          <line x1={x(buyerMax)} x2={x(buyerMax)} y1={52} y2={88} stroke={C.b} strokeWidth="2.5" />
          <text x={x(buyerMax)} y={118} textAnchor="middle" fontSize="11" fill={C.b}>
            buyer&apos;s maximum
          </text>
        </g>
        <g>
          <path d={`M ${x(offer)} 44 l -6 -10 h 12 z`} fill="currentColor" />
          <text x={x(offer)} y={26} textAnchor="middle" fontSize="11" fill="currentColor">
            first offer {gbp(offer)}
          </text>
        </g>
        {res && (
          <g>
            <circle cx={x(res.price)} cy={70} r="7" fill="currentColor" />
            <line x1={x(res.mid)} x2={x(res.mid)} y1={58} y2={82} stroke={C.soft} strokeDasharray="2 2" />
          </g>
        )}
      </svg>

      <p className="mt-2 text-sm" aria-live="polite">
        {res ? (
          <>
            Deal at <strong>{gbp(res.price)}</strong>. The middle of the zone is {gbp(res.mid)}, so the {mover}, who opened,{" "}
            {Math.abs(gain) < 1 ? "gains nothing from moving first" : gain > 0 ? `gains ${gbp(gain)} from moving first` : `loses ${gbp(-gain)}`}.
          </>
        ) : (
          <>
            <strong>No deal is possible.</strong> The seller would rather keep the car than accept less than {gbp(sellerMin)}, and the buyer would rather walk away than pay more than {gbp(buyerMax)}. Each falls back on their best alternative.
          </>
        )}
      </p>
      <p className="mt-1 text-xs text-muted">Green band: the zone of possible agreement. Dashed line: its midpoint. Black dot: where the model settles.</p>
    </Frame>
  );
}
