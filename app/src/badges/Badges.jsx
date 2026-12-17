import { useProgress } from '../state/store';
import { ACH, TIERN, achAll, achRank, achNext, tcol, fmtN } from './achievements';
import { Ruby } from '../lib/Ruby';

/* a badge's round icon, colored by tier (gray and locked before the first) */
export function Medal({ x, small, tier }) {
  const t = tier == null ? x.tier : tier;
  return <span className={'medal' + (small ? ' sm' : '') + (t ? '' : ' lock')} style={{ '--tc': tcol(t) }} aria-hidden="true"><i className={'ic i-' + x.a.ic} /></span>;
}

const Bar = ({ pct, color }) => <div className="bar" aria-hidden="true"><i style={{ width: Math.round(pct) + '%', ...(color && { '--tc': color }) }} /></div>;

/* one badge: tier, date earned, progress to the next tier, and a pip per tier */
export function BadgeCard({ x, earned }) {
  const { a, v, tier, nx, pct } = x, top = tier === a.t.length, multi = a.t.length > 1;
  const lab = multi ? (tier ? TIERN[Math.min(5, tier - 1)] : 'Not yet') + (top ? ' · complete' : ' · next: ' + TIERN[Math.min(5, tier)]) : (tier ? 'Earned' : 'Not yet');
  const when = tier && earned[a.id + ':' + (tier - 1)];
  return (
    <div className="ach" style={{ '--tc': tcol(tier || 1) }}>
      <Medal x={x} />
      <div style={{ flex: 1 }}>
        <b>{a.n}<span className="jn" lang="ja"><Ruby text={a.j} /></span></b>
        <div className="small mute">{lab}{when ? <> · <span style={{ whiteSpace: 'nowrap' }}>{new Date(when + 'T12:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span></> : null}</div>
        <Bar pct={pct * 100} color={tcol(top ? tier : tier + 1)} />
        <div className="small">{top ? fmtN(v) : fmtN(v) + ' / ' + fmtN(nx)} {a.u}</div>
        {multi && <div className="pips" aria-label={`${tier} of ${a.t.length} tiers`}>{a.t.map((n, i) => <i key={i} className={i < tier ? 'on' : ''} style={{ '--tc': tcol(i + 1) }} title={`${TIERN[Math.min(5, i)]}: ${fmtN(n)}`} />)}</div>}
      </div>
    </div>
  );
}

/* your rank and how far to the next one */
export function RankCard({ list }) {
  const r = achRank(list), got = list.filter(x => x.tier).length;
  const pct = r.nx ? Math.round((r.pts - r.cur[0]) / (r.nx[0] - r.cur[0]) * 100) : 100, more = r.nx && r.nx[0] - r.pts;
  return (
    <div className="rankc">
      <span className="medal" style={{ '--tc': 'var(--t2)' }} aria-hidden="true"><i className="ic i-crown" /></span>
      <div style={{ flex: 1 }}>
        <div className="big" lang="ja"><Ruby text={r.cur[1]} /> <span style={{ fontSize: 18, fontWeight: 500 }}>{r.cur[2]}</span></div>
        <div className="small mute">{r.pts} of {r.max} points · {got} of {ACH.length} badges started</div>
        <Bar pct={pct} />
        <div className="small">{r.nx ? <>{more} more point{more > 1 ? 's' : ''} to <b lang="ja"><Ruby text={r.nx[1]} /></b> {r.nx[2]}</> : 'Top rank. すごい！'}</div>
      </div>
    </div>
  );
}

/* the Badges tab */
export function BadgesTab() {
  const S = useProgress();
  const list = achAll(), next = achNext(list, 3);
  return (
    <>
      <h2><i className="ic i-trophy" /> Badges</h2>
      <p className="mute small">Earned from what you already do: reviews, lessons, roleplays, quizzes and real media. Each badge has tiers, from bronze up. Every tier is one point toward your rank.</p>
      <RankCard list={list} />
      {next.length > 0 && <><h3>Almost there</h3><div className="achg">{next.map(x => <BadgeCard key={x.a.id} x={x} earned={S.ach} />)}</div></>}
      <h3>All badges</h3>
      <div className="achg">{list.map(x => <BadgeCard key={x.a.id} x={x} earned={S.ach} />)}</div>
    </>
  );
}

/* "Next badges" on Today: the three closest to their next tier; tapping one opens Badges (data-badges) */
export function BadgeStrip() {
  let nx; try { nx = achNext(achAll(), 3); } catch (e) { return null; }
  if (!nx.length) return null;
  return (
    <>
      <p className="small" style={{ margin: '14px 0 6px' }}><b>Next badges</b> <span className="mute">· tap to see them all</span></p>
      <div className="achstrip">{nx.map(x => (
        <button key={x.a.id} type="button" className="achmini" data-badges="" style={{ '--tc': tcol(x.tier + 1) }}>
          <Medal x={x} small /><span style={{ flex: 1 }}><b>{x.a.n}</b><span className="small mute">{fmtN(x.v)} / {fmtN(x.nx)} {x.a.u}</span><span className="bar" aria-hidden="true"><i style={{ width: Math.round(x.pct * 100) + '%' }} /></span></span>
        </button>
      ))}</div>
    </>
  );
}
