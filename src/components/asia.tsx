import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cover, forecasts, hkdTenor, program, techShare, walls } from "@/data/asia";
import { previewAsset } from "@/lib/preview-path-prefix";

const ink = "var(--color-ink)";
const forest = "var(--color-forest)";
const brass = "var(--color-brass)";
const risk = "var(--color-risk)";
const grid = "rgba(18, 32, 51, 0.08)";

type View = "deck" | "report" | "script";

function useFile(path: string) {
  const [href, setHref] = useState(path);
  useEffect(() => setHref(previewAsset(path)), [path]);
  return href;
}

function Tip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ name?: string; value?: number }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-md border border-ink/15 bg-card px-3 py-2 text-sm">
      {label ? <p className="font-medium">{label}</p> : null}
      {payload.map((item) => (
        <p key={`${item.name}-${item.value}`}>
          {item.name}: {item.value}
        </p>
      ))}
    </div>
  );
}

function Frame({ children }: { children: ReactNode }) {
  return <div className="h-52 w-full sm:h-60">{children}</div>;
}

function Walls() {
  return (
    <Frame>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={walls} margin={{ top: 16, right: 8, left: 0, bottom: 28 }}>
          <CartesianGrid stroke={grid} vertical={false} />
          <XAxis dataKey="name" tick={{ fill: ink, fontSize: 11 }} axisLine={false} tickLine={false} interval={0} />
          <YAxis tick={{ fill: ink, fontSize: 12 }} axisLine={false} tickLine={false} width={36} />
          <Tooltip content={<Tip />} />
          <Bar dataKey="value" name="US$ bn" radius={[6, 6, 0, 0]} maxBarSize={48}>
            {walls.map((row) => (
              <Cell key={row.name} fill={row.name.startsWith("IG") ? forest : brass} />
            ))}
            <LabelList dataKey="value" position="top" fill={ink} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Frame>
  );
}

function Share() {
  return (
    <Frame>
      <p className="mb-1 text-sm text-ink/60">Technology’s share of US investment-grade supply, %</p>
      <ResponsiveContainer width="100%" height="88%">
        <BarChart data={techShare} layout="vertical" margin={{ top: 8, right: 36, left: 8, bottom: 4 }}>
          <CartesianGrid stroke={grid} horizontal={false} />
          <XAxis type="number" domain={[0, 12]} tick={{ fill: ink, fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis type="category" dataKey="name" width={72} tick={{ fill: ink, fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip content={<Tip />} />
          <Bar dataKey="value" name="%" radius={[0, 6, 6, 0]} maxBarSize={22} fill={forest}>
            <LabelList dataKey="value" position="right" fill={ink} formatter={(v: number) => `${v}%`} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Frame>
  );
}

function Scale() {
  return (
    <Frame>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={program} layout="vertical" margin={{ top: 8, right: 48, left: 8, bottom: 4 }}>
          <CartesianGrid stroke={grid} horizontal={false} />
          <XAxis type="number" tick={{ fill: ink, fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis type="category" dataKey="name" width={140} tick={{ fill: ink, fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip content={<Tip />} />
          <Bar dataKey="value" name="US$ bn" radius={[0, 6, 6, 0]} maxBarSize={22}>
            {program.map((row, i) => (
              <Cell key={row.name} fill={i < 2 ? forest : brass} />
            ))}
            <LabelList dataKey="value" position="right" fill={ink} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Frame>
  );
}

function Tenor() {
  return (
    <Frame>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={hkdTenor} margin={{ top: 16, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid stroke={grid} vertical={false} />
          <XAxis dataKey="tenor" tick={{ fill: ink, fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: ink, fontSize: 12 }} axisLine={false} tickLine={false} width={32} />
          <Tooltip content={<Tip />} />
          <Bar dataKey="size" name="HK$ bn" fill={forest} radius={[6, 6, 0, 0]} maxBarSize={56}>
            <LabelList dataKey="size" position="top" fill={ink} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Frame>
  );
}

const slides: { kicker: string; title: string; time: string; body: string; chart?: "walls" | "share" | "scale" | "tenor" }[] = [
  {
    kicker: "0:00",
    time: "40 sec",
    title: "If New York is full, raise Asia?",
    body: "A refinancing wall and a hyperscaler funding boom are both hitting the dollar bond market. The Asia question is narrower: is it smart to raise Hong Kong dollars and Singapore dollars, and is the demand actually backed by liquidity?",
  },
  {
    kicker: "0:40",
    time: "50 sec",
    title: "Two walls. Only one competes for this bid.",
    body: "S&P’s speculative-grade calendar is about $397bn in 2026 and $416bn in 2027. That is loans and high yield. The crowding that matters for an Aa2 currency decision is the other bar: $277bn from five hyperscalers through early November.",
    chart: "walls",
  },
  {
    kicker: "1:30",
    time: "60 sec",
    title: "The dollar bid is tired. The capex is not.",
    body: "Tech’s share of US investment-grade supply is 8.9% this year, from 3.9% in 2023. Fitch puts the five names at 22% of IG issuance through October — a different cut, same conclusion. Citi, Barclays and Bank of America see dollar supply down in 2027. Goldman still sees $440bn globally, up from nearly $300bn.",
    chart: "share",
  },
  {
    kicker: "2:30",
    time: "60 sec",
    title: "Alphabet already tested the bid.",
    body: "On 12 November the first HKD and SGD print raised about $3.8bn. Books were above HK$32.5bn and S$4bn. Every tranche tightened. Natixis called local currency less crowded than dollars. The same chart shows the limit: a sleeve, not the program.",
    chart: "scale",
  },
  {
    kicker: "3:30",
    time: "50 sec",
    title: "Demand is local, and it is real.",
    body: "Hong Kong buyers already own MTR, the Airport Authority and HK Electric near 4.0–4.3%. A new Aa2 name at 4.35 / 4.70 / 5.20 is scarce, and the peg means no dollar FX risk. Singapore buyers took a 30-year at 3.80%. HKD issuance ex-CDs more than doubled in the first half, to about HK$362bn.",
  },
  {
    kicker: "4:20",
    time: "50 sec",
    title: "Liquidity is where the size went.",
    body: "The ten-year was only HK$1.5bn. The book wanted twos and fives. Singapore is deeper along the curve, still not a dollar benchmark. And Asia was not obviously cheaper: Alphabet paid above local comps. The gain is a new buyer, after you check the swapped-back spread.",
    chart: "tenor",
  },
  {
    kicker: "5:10",
    time: "50 sec",
    title: "Use both markets. Do not confuse them.",
    body: "Issuers: HKD for two- and five-year paper, SGD when you want a long coupon, dollars for size. Cap the visit while the name is scarce. Investors: own the first prints, do not lever HIBOR against a fixed coupon, and fade the third copycat deal.",
  },
  {
    kicker: "6:00",
    time: "40 sec",
    title: "Yes — as a sleeve.",
    body: "Raise HKD and SGD because local demand is there and the unsecured dollar market is near its annual limit. Do not treat either book as liquid enough, or large enough, to replace the dollar. Size to the buyer. Do it before the overflow becomes the new crowd.",
  },
];

const script = [
  {
    clock: "0:00",
    say: "The dollar bond market is crowded from two directions at once. A refinancing wall is coming due in speculative grade, and investment-grade portfolios have been filled with AI hyperscaler paper. The question for an Asia credit desk is narrower. If New York is full, is it actually smart to raise Hong Kong dollars and Singapore dollars — and is there real demand and real liquidity behind that?",
  },
  {
    clock: "0:40",
    say: "Separate the walls before you use either one. S&P puts the speculative-grade calendar at about 397 billion dollars in 2026 and 416 billion in 2027. Those are loans and high yield, refinancing at much higher coupons. They compete for risk budget. They are not the same buyer who owns MTR. The wall that matters here is the green bar: 277 billion dollars from Alphabet, Amazon, Meta, Microsoft and Oracle through early November. Sixty-one percent of that paper is longer than seven years. That is what is sitting on real-money books.",
  },
  {
    clock: "1:30",
    say: "The street’s 2027 forecasts only make sense if you read them together. Citi sees dollar hyperscaler bonds down more than 10 percent. Barclays sees supply across currencies down by as much as 12 percent, and says the unsecured market is near the limit of what it can absorb in a year. Bank of America sees close to a 20 percent drop once loans and commercial paper are included. Goldman still looks for 440 billion dollars of direct global issuance from the five names, against nearly 300 billion this year. BNP looks for a 32 percent rise including off-balance-sheet debt. The capex does not shrink. The dollar unsecured bid does. Hong Kong and Singapore are on the diversion list. They are not a substitute for it.",
  },
  {
    clock: "2:30",
    say: "We do not have to argue this in the abstract. On 12 November Alphabet printed its first Hong Kong and Singapore dollar bonds, about 3.8 billion US dollars. Hong Kong dollar orders were above 32.5 billion against a 16 billion print. Singapore dollar orders were above 4 billion against 2.28 billion. Every tranche tightened, 25 to 30 basis points in Hong Kong dollars and 20 to 25 in Singapore dollars. Natixis called the local-currency market less crowded than dollars. That is the demand evidence. The same picture is the scale evidence. Three point eight billion is a sleeve. Four hundred and forty billion is the program.",
  },
  {
    clock: "3:30",
    say: "The bid is local, which is why it cleared. In Hong Kong the buyers already own MTR, the Airport Authority and HK Electric around 4.0 to 4.3 percent. A new Aa2 name at 4.35, 4.70 and 5.20 is scarce, and the peg means they are not taking dollar currency risk. Hong Kong dollar issuance, excluding certificates of deposit, more than doubled in the first half, to about 362 billion. In Singapore the buyer can take a 30-year. Alphabet’s came at 3.80 percent. That credit market is a little over 153 billion Singapore dollars, and first-half issuance was 17.2 billion, up 28 percent. So the demand is not a story. It is a full book, in a currency those investors already hold.",
  },
  {
    clock: "4:20",
    say: "Demand on the break is not secondary liquidity. Look at where the Hong Kong dollar size actually went. Seven and a half billion in the two-year, seven billion in the five-year, and only one and a half billion in the ten-year. If spreads gap, that ten-year does not leave the way a dollar benchmark does. Singapore is better along the curve, which is why a 30-year existed, and it is still a local market. On cost, do not claim a bargain we cannot see. There is no public swapped-back spread. What we can see is that Alphabet paid more than the local high-grade comps and still upsized. That is the price of a new investor. The test for the next issuer is the all-in cost after the swap, plus how much of the calendar they refuse to push through a tired New York book.",
  },
  {
    clock: "5:10",
    say: "So the playbook is specific. If you are an issuer with a real rating, raise both, while the name is still scarce. Use Hong Kong dollars for two- and five-year paper, where the bank bid is. Use Singapore dollars when you want ten- and thirty-year money at a low coupon. Cap each visit. Do not discover the depth of the market by oversizing the ten-year. Keep dollars as the core, because that is still where size clears. If you run an Asia credit portfolio, own the first prints. You are paid versus the local comps, and you are not wearing the dollar-spread compression that has already left about 60 percent of this year’s hyperscaler notes with a negative total return. Do not lever the carry against HIBOR. Funding is floating and the coupon is fixed. And fade the third copycat. Scarcity is the premium. It dies if every hyperscaler follows.",
  },
  {
    clock: "6:00",
    say: "The call, then. Yes, with a limit. It is smart to raise Hong Kong dollars and Singapore dollars because the demand is local and the unsecured dollar market is near its annual limit. It is not smart to treat either market as liquid enough, or large enough, to replace the dollar. Raise them as a sleeve. Size them to the buyer. And do it before the overflow becomes the new crowd.",
  },
];

function Chart({ id }: { id: "walls" | "share" | "scale" | "tenor" }) {
  if (id === "walls") return <Walls />;
  if (id === "share") return <Share />;
  if (id === "scale") return <Scale />;
  return <Tenor />;
}

export function AsiaStrategy() {
  const [view, setView] = useState<View>("deck");
  const [index, setIndex] = useState(0);
  const [printAll, setPrintAll] = useState(false);
  const deckPdf = useFile("/asia-credit-deck.pdf");
  const reportPdf = useFile("/asia-credit-report.pdf");
  const scriptPdf = useFile("/asia-credit-script.pdf");

  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("view");
    if (value === "report" || value === "script" || value === "deck") setView(value);
    if (new URLSearchParams(window.location.search).get("print") === "1") setPrintAll(true);
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (view !== "deck") return;
      if (event.key === "ArrowRight") setIndex((i) => Math.min(slides.length - 1, i + 1));
      if (event.key === "ArrowLeft") setIndex((i) => Math.max(0, i - 1));
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [view]);

  const slide = slides[index];

  return (
    <div className="min-h-dvh bg-paper text-ink">
      <header className="border-b border-ink/10 print:hidden">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs tracking-[0.16em] text-brass uppercase">FINA · Asia credit · December 2026</p>
              <h1 className="font-serif text-3xl tracking-tight sm:text-4xl">Raise HKD and SGD. Do not replace the dollar.</h1>
            </div>
            <p className="text-sm text-ink/60">6 to 7 minutes</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["deck", "Deck"],
                ["report", "Report"],
                ["script", "Script"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setView(id)}
                className={
                  "h-11 rounded-full px-4 text-sm " + (view === id ? "bg-ink text-paper" : "border border-ink/15 bg-card")
                }
              >
                {label}
              </button>
            ))}
            <a href={deckPdf} download className="inline-flex h-11 items-center rounded-full border border-ink/15 px-4 text-sm">
              Deck PDF
            </a>
            <a href={reportPdf} download className="inline-flex h-11 items-center rounded-full border border-ink/15 px-4 text-sm">
              Report PDF
            </a>
            <a href={scriptPdf} download className="inline-flex h-11 items-center rounded-full border border-ink/15 px-4 text-sm">
              Script PDF
            </a>
          </div>
        </div>
      </header>

      {view === "deck" ? (
        <main className="mx-auto max-w-5xl px-5 py-6 sm:px-8">
          <div className={printAll ? "block" : "hidden print:block"}>
            {slides.map((item, i) => (
              <article key={item.title} className="mb-8 break-after-page">
                <p className="text-xs tracking-[0.16em] text-brass uppercase">
                  {item.kicker} · {item.time}
                </p>
                <h2 className="mt-2 font-serif text-3xl tracking-tight">{item.title}</h2>
                <p className="mt-3 text-lg leading-relaxed">{item.body}</p>
                {item.chart ? (
                  <div className="mt-4">
                    <Chart id={item.chart} />
                  </div>
                ) : null}
                {i === 2 ? (
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {forecasts.map((row) => (
                      <li key={row.desk} className="flex justify-between gap-3 border-b border-ink/10 py-2 text-sm">
                        <span>
                          {row.desk} · {row.call}
                        </span>
                        <span>{row.change}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {i === 6 ? (
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {[
                      ["HKD", "2y and 5y. Bank bid. Thin ten-year."],
                      ["SGD", "Out to 30y. Low coupon. Still local."],
                      ["USD", "The program. Where size still clears."],
                    ].map(([name, note]) => (
                      <p key={name} className="rounded-lg border border-ink/10 p-3 text-sm">
                        <span className="font-medium">{name}. </span>
                        {note}
                      </p>
                    ))}
                  </div>
                ) : null}
              </article>
            ))}
          </div>
          <article className={"rounded-xl border border-ink/10 bg-card p-5 sm:p-8 print:hidden " + (printAll ? "hidden" : "")}>
            <p className="text-xs tracking-[0.16em] text-brass uppercase">
              {slide.kicker} · {slide.time} · {index + 1} / {slides.length}
            </p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight sm:text-4xl">{slide.title}</h2>
            {slide.chart ? (
              <div className="mt-4">
                <Chart id={slide.chart} />
              </div>
            ) : null}
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink/85 sm:text-lg">{slide.body}</p>
            {index === 2 ? (
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {forecasts.map((row) => (
                  <li key={row.desk} className="flex items-baseline justify-between gap-3 border-b border-ink/10 py-2 text-sm">
                    <span>
                      <span className="font-medium">{row.desk}</span>
                      <span className="text-ink/60"> · {row.call}</span>
                    </span>
                    <span className="font-medium tabular-nums">{row.change}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            {index === 3 ? (
              <p className="mt-3 text-sm text-ink/70">
                Cover was about 2.0 times in HKD ({cover[0].orders} vs {cover[0].print} {cover[0].unit}) and 1.8 times in SGD.
              </p>
            ) : null}
            {index === 6 ? (
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  ["HKD", "2y and 5y", "Bank and private-bank bid. Thin ten-year."],
                  ["SGD", "Out to 30y", "Insurer curve. Low coupon. Still local."],
                  ["USD", "The program", "Where size still clears. Near the annual limit."],
                ].map(([name, role, note]) => (
                  <div key={name} className="rounded-lg border border-ink/10 p-4">
                    <p className="font-serif text-2xl">{name}</p>
                    <p className="text-sm font-medium text-forest">{role}</p>
                    <p className="mt-1 text-sm text-ink/70">{note}</p>
                  </div>
                ))}
              </div>
            ) : null}
          </article>
          <div className={"mt-4 flex items-center gap-2 print:hidden " + (printAll ? "hidden" : "")}>
            <button
              type="button"
              aria-label="Previous"
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
              className="inline-flex size-11 items-center justify-center rounded-full border border-ink/15 bg-card"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={() => setIndex((i) => Math.min(slides.length - 1, i + 1))}
              className="inline-flex size-11 items-center justify-center rounded-full bg-ink text-paper"
            >
              <ChevronRight className="size-5" />
            </button>
            <Link to="/exhibit" className="ml-auto text-sm text-ink/60">
              The 12 November print
            </Link>
          </div>
        </main>
      ) : null}

      {view === "report" ? <Report /> : null}
      {view === "script" ? <Script /> : null}
    </div>
  );
}

function Report() {
  return (
    <article className="mx-auto max-w-3xl space-y-8 px-5 py-8 sm:px-8">
      <header>
        <p className="text-xs tracking-[0.16em] text-brass uppercase">Strategy note · 8 December 2026</p>
        <h2 className="mt-2 font-serif text-4xl tracking-tight">HKD and SGD as a sleeve, not a substitute</h2>
        <p className="mt-4 text-lg leading-relaxed">
          It is smart for a highly rated issuer to raise Hong Kong dollars and Singapore dollars over the next few quarters. Demand is local and, on the evidence of Alphabet’s 12 November debut, it is large enough to clear a multi-billion-dollar print inside initial price talk. It is not smart to treat either market as a replacement for the dollar. Secondary liquidity is thin where the curve is long, single-deal capacity is a low-single-digit billion US dollars, and the public data do not show that Asia was the cheaper all-in cost. The funding need created by AI capex is not shrinking. The unsecured dollar bid is what is tiring. Local currency is one of the diversion channels, and it should be used before it gets crowded too.
        </p>
      </header>

      <section className="space-y-3">
        <h3 className="font-serif text-2xl">The crowding is real, and it is specific</h3>
        <p className="leading-relaxed text-ink/85">
          Two calendars are being discussed as if they were one. S&P’s speculative-grade refinancing wall is about $397bn maturing in 2026 and $416bn in 2027, much of it floating-rate loans originated when coupons were 4–5%. That paper refinances into a different buyer and a different spread. It tightens the market’s overall risk budget. It does not compete directly with an Aa2 Hong Kong dollar bond.
        </p>
        <p className="leading-relaxed text-ink/85">
          The relevant crowd is investment grade. Fitch counts $277bn of bonds from Alphabet, Amazon, Meta, Microsoft and Oracle through early November 2026, more than double the prior-year period, and 22% of US investment-grade issuance through October. US technology issuance is already 8.9% of total US investment-grade supply, up from 3.9% in 2023. That 8.9% and Fitch’s 22% are different cuts of the market, not one series. Sixty-one percent of this year’s hyperscaler bonds mature beyond seven years, and 28% beyond twenty. Their weight in the US high-grade index has almost doubled in two years, to about 5.3%. Roughly 60% of the notes sold this year have a negative total return, about −1.8% unweighted. Portfolios are not short of paper. They are long the wrong tenor of the same story.
        </p>
        <Walls />
      </section>

      <section className="space-y-3">
        <h3 className="font-serif text-2xl">2027 does not mean less funding</h3>
        <p className="leading-relaxed text-ink/85">
          The December forecasts look contradictory until they are split by channel. Citi expects dollar hyperscaler bond issuance to fall more than 10%. Barclays sees supply across currencies down by as much as 12.3%, and its US credit strategist wrote on 19 November that the unsecured market is near the limit of what it can absorb each year. Bank of America looks for almost a 20% decline in a wider debt aggregate that includes loans and commercial paper. Against that, Goldman expects $440bn of direct global issuance from the five names in 2027, versus nearly $300bn in 2026, and BNP looks for a 32% increase once off-balance-sheet debt is counted. JPMorgan still sees a record $2.1tn of US high-grade sales next year. Fitch’s own 2027 sketch is another ~$280bn of hyperscaler bonds if a quarter of capex is debt-financed.
        </p>
        <p className="leading-relaxed text-ink/85">
          The usable reading for an Asia desk: dollar unsecured is the channel that is full. Global funding of the build-out is not. Foreign currency, project finance, leases and private credit are how the excess clears. HKD and SGD belong in that list. A slowdown in New York supply would even be helpful for outstanding dollar hyperscaler spreads. It is not an argument for waiting. It is an argument for being early in the diversion.
        </p>
        <Share />
      </section>

      <section className="space-y-3">
        <h3 className="font-serif text-2xl">The November print is the evidence</h3>
        <p className="leading-relaxed text-ink/85">
          Alphabet sold HK$16bn across two, five and ten years at 4.35%, 4.70% and 5.20%, and S$2.28bn across two, five, ten and thirty years at 2.50%, 3.00%, 3.40% and 3.80%. Combined, about $3.8bn, above a roughly $3bn target. Orders exceeded HK$32.5bn and S$4bn. Hong Kong dollar spreads tightened 25–30bp from initial talk, Singapore dollar spreads 20–25bp. Ratings were Aa2 / AA+. Settlement was 19 November. Gary Ng at Natixis put the strategic point plainly: Asia’s local-currency market is less crowded than the dollar market.
        </p>
        <p className="leading-relaxed text-ink/85">
          Scale keeps the conclusion honest. Alphabet had already issued on the order of $80bn of notes through September and lifted its 2026 capital budget toward $200bn. A $3.8bn Asia print is diversification and a new buyer. It is about one percent of Goldman’s 2027 global number. Anyone staffing a “replace New York with Asia” pitch is using the wrong denominator.
        </p>
        <Scale />
      </section>

      <section className="space-y-3">
        <h3 className="font-serif text-2xl">Demand, then liquidity, then cost</h3>
        <p className="leading-relaxed text-ink/85">
          Demand in Hong Kong is a scarcity bid plus a currency match. Local high-grade benchmarks — MTR, the Airport Authority, HK Electric — were indicated around 4.0–4.3% into the Alphabet launch. An Aa2 technology name above that, with no peg risk for a Hong Kong dollar investor, is a holding they did not have. The market behind them has grown: Standard Chartered counts first-half HKD issuance, excluding certificates of deposit, up 112% to about HK$362bn. The HKMA has noted a 64% rise in wonton issuance by global names in the first half, and a 60% increase in Southbound Bond Connect quotas from July, with repo work covering HKD and RMB. The buyers are banks, private banks and, increasingly, mainland accounts coming through Hong Kong. They showed up.
        </p>
        <p className="leading-relaxed text-ink/85">
          Singapore’s demand is a liability match. Insurers and banks can use a 30-year. The SGD credit market was a little above S$153bn at the start of July, up 3.7% in the half, and first-half issuance of S$17.2bn was 28% ahead of 2025. Financials were still about 46% of supply. OCBC’s second-half outlook was neutral on high-grade bullets precisely because that paper is tight — yields on the long bucket near 2.6% with spreads around 50bp. A new AA name is welcome. It does not mean the street can take a $10bn print.
        </p>
        <p className="leading-relaxed text-ink/85">
          Liquidity is visible in the tranche sizes. Hong Kong dollar buyers took HK$7.5bn of twos and HK$7bn of fives, and only HK$1.5bn of tens. That is the depth. A 100bp rate move takes roughly seven and a half points off a ten-year of that duration, and the exit is a local book, not a global one. One-month HIBOR near 2.7% against a 5.2% coupon looks like carry. It is a floating funding rate against a fixed bond. That trade failed as a “free lunch” the last time HIBOR spiked, and it should not be the investment case.
        </p>
        <Tenor />
        <p className="leading-relaxed text-ink/85">
          Cost has to be stated carefully. We do not have a published cross-currency basis for this deal, so a claim that HKD or SGD funded inside Alphabet’s dollar curve would be invented. The observable facts cut the other way on price and the right way on distribution: the bonds came cheap to local comps, rich enough to upsize, and in Singapore the coupon itself is low because the currency’s rates are low. Cheap coupon is not cheap swapped dollars. The issuer’s win is a second investor base and less reliance on a New York book that Barclays already describes as near its limit. The investor’s win is spread versus a boring local benchmark, not a free ride on the hyperscaler.
        </p>
      </section>

      <section className="space-y-3">
        <h3 className="font-serif text-2xl">What to do</h3>
        <p className="leading-relaxed text-ink/85">
          Issuers rated in the high single-A area and better should open both markets in 2026–27, in that order of purpose. Hong Kong dollars for two- and five-year funding, sized to the bank bid. Singapore dollars when the maturity is ten years or longer and a low coupon is the point. Keep each visit inside the demonstrated book — low single-digit billions of US dollars equivalent — and keep the dollar market for the tranche that has to be large. A BBB credit, or a story that is mostly AI leverage, should not expect these buyers to replace New York. They bought Alphabet because it did not look like a credit decision.
        </p>
        <p className="leading-relaxed text-ink/85">
          Portfolio construction follows the same split. Own the first one or two high-grade local-currency prints for scarcity versus MTR, the Airport Authority and the Singapore statutory board complex. Prefer the Singapore five- to ten-year over the Hong Kong dollar ten-year if the holding period is uncertain. Do not finance the position in one-month HIBOR and call the spread income. And plan to stop adding when the third global name arrives in size. The premium is the empty slot in a local benchmark. Overflow from a $440bn global calendar will fill that slot.
        </p>
        <p className="leading-relaxed text-ink/85">
          The call changes if any of three things happen. If swapped-back new-issue spreads come inside the issuer’s dollar secondary, Asia becomes the cheap channel and the sleeve should be larger. If a second and third Aa name print and the concession to local comps disappears, the scarcity trade is over. If Southbound quota and repo make a genuine two-way HKD market, the liquidity objection gets weaker and the ten-year can be sized up. None of those is the base case today.
        </p>
      </section>

      <footer className="space-y-2 border-t border-ink/10 pt-4 text-xs leading-relaxed text-ink/60">
        <p>
          Sources: Fitch via reports of 26 November 2026 (hyperscaler issuance, share of supply, tenor mix); Bloomberg reporting of 5 December 2026 via Edge Malaysia and others (Citi, Barclays, Bank of America, Goldman, BNP, index weight, total returns); S&P speculative-grade maturities as compiled in market commentary; Reuters, 12 November 2026, Alphabet term sheet; Straits Times, Gary Ng / Natixis; Standard Chartered, 15 October 2026, on first-half local-currency issuance; HKMA / BIS speech, 5 October 2026; OCBC Singapore credit outlook, 2H 2026. Local HKD comps are secondary indications around the Alphabet launch, not a same-day composite. Duration is an approximation.
        </p>
        <p>
          <Link to="/exhibit" className="text-forest">
            Exhibit: the 12 November Alphabet print
          </Link>
        </p>
      </footer>
    </article>
  );
}

function Script() {
  return (
    <article className="mx-auto max-w-3xl space-y-6 px-5 py-8 sm:px-8">
      <header>
        <p className="text-xs tracking-[0.16em] text-brass uppercase">Speaking script · about 6 minutes 40 seconds</p>
        <h2 className="mt-2 font-serif text-4xl tracking-tight">Read this against the slides</h2>
        <p className="mt-3 leading-relaxed text-ink/80">
          A slower classroom pace lands near seven minutes. Do not add the HIBOR carry trade back in. The point of this version is the limit, not the free lunch.
        </p>
      </header>
      <ol className="space-y-6">
        {script.map((part, i) => (
          <li key={part.clock} className="border-l-2 border-forest pl-4">
            <p className="text-xs tracking-[0.14em] text-brass uppercase">
              {part.clock} · Slide {i + 1}
            </p>
            <p className="mt-2 text-lg leading-relaxed">{part.say}</p>
          </li>
        ))}
      </ol>
    </article>
  );
}
