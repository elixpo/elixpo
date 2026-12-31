"use client";

import { useEffect, useMemo, useState } from "react";
import roster from "@/data/contributors.json";

/**
 * The community's contributors as a slowly turning set of rings: the core team closest to the
 * centre, then everyone else by contributions summed across the Chapter and the four GSoC
 * project repositories. Hovering or focusing a face names it in the centre. The roster is the
 * one @elixpoo refreshes daily (update-contributors.yml); the bundled copy is the fallback.
 * Motion pauses on hover and stops entirely under reduced motion.
 */

const RAW_ROSTER_URL = "https://raw.githubusercontent.com/elixpo/elixpo/main/src/data/contributors.json";

export interface TeamMember { handle: string; name: string; role: string }

interface Roster { contributors: string[]; contributions?: Record<string, number> }

/** How many faces each ring holds, inner to outer, after the core team ring. */
const RING_SIZES = [14, 22, 30];

/** Where face i of n sits on its ring, in percent of the ring; rings start at different angles. */
function place(i: number, n: number, ring: number): { left: string; top: string } {
  const angle = ((i / n) * 360 + ring * 17 - 90) * (Math.PI / 180);
  return { left: `${50 + 50 * Math.cos(angle)}%`, top: `${50 + 50 * Math.sin(angle)}%` };
}

function Face({ login, count, onShow, team }: { login: string; count?: number; onShow: (who: string) => void; team?: string }) {
  const [broken, setBroken] = useState(false);
  const label = team ? `${team}, core team` : `${login}${count ? `, ${count} contributions` : ""}`;
  return (
    <a
      className="orbit-face"
      href={`https://github.com/${login}`}
      target="_blank"
      rel="noreferrer"
      aria-label={`${label} (GitHub profile)`}
      onMouseEnter={() => onShow(login)}
      onFocus={() => onShow(login)}
    >
      {broken
        ? <span className="orbit-face-fallback" aria-hidden="true">{login[0]}</span>
        // eslint-disable-next-line @next/next/no-img-element
        : <img src={`https://github.com/${login}.png?size=96`} alt="" loading="lazy" width={48} height={48} onError={() => setBroken(true)} />}
    </a>
  );
}

export function CommunityOrbit({ team }: { team: TeamMember[] }) {
  const [data, setData] = useState<Roster>(roster as Roster);
  const [shown, setShown] = useState<string>("");

  useEffect(() => {
    let active = true;
    fetch(RAW_ROSTER_URL, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((next) => {
        if (active && next && Array.isArray(next.contributors) && next.contributors.length) setData(next);
      })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);

  const teamKeys = useMemo(() => new Set(team.map((m) => m.handle.toLowerCase())), [team]);
  const others = data.contributors.filter((login) => !teamKeys.has(login.toLowerCase()));
  const counts = data.contributions || {};
  const rings: string[][] = [];
  let start = 0;
  for (const size of RING_SIZES) {
    rings.push(others.slice(start, start + size));
    start += size;
  }
  const rest = others.slice(start);
  const total = others.length + team.length;
  const member = team.find((m) => m.handle.toLowerCase() === shown.toLowerCase());

  return (
    <div className="orbit-layout">
      <div className="orbit-stage" onMouseLeave={() => setShown("")}>
        <div className="orbit-centre" aria-live="polite">
          {shown
            ? <><strong>{member ? member.name : `@${shown}`}</strong><span>{member ? member.role : counts[shown] ? `${counts[shown]} contributions` : "contributor"}</span></>
            : <><strong>{total}</strong><span>people have contributed</span></>}
        </div>
        {[team.map((m) => m.handle), ...rings].map((members, index) => members.length > 0 && (
          <div key={index} className={`orbit-ring orbit-ring-${index + 1}`}>
            <ul className="orbit-spin" aria-label={index === 0 ? "Core team" : `Contributors, ring ${index}`}>
              {members.map((login, i) => (
                <li key={login} style={place(i, members.length, index)}>
                  <div className="orbit-upright">
                    <Face login={login} count={counts[login]} onShow={setShown} team={index === 0 ? team[i]?.name : undefined} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {rest.length > 0 && (
        <details className="orbit-everyone">
          <summary>And {rest.length} more contributors</summary>
          <ul>
            {rest.map((login) => (
              <li key={login}><a href={`https://github.com/${login}`} target="_blank" rel="noreferrer">@{login}</a></li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
