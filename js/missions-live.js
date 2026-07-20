/**
 * SOLAR EXPLORER — Live Mission Feed
 * Pulls real launch data from The Space Devs Launch Library 2
 * API: https://ll.thespacedevs.com/2.2.0/
 * Free tier: 300 requests/hour. No API key needed for basic use.
 */
(function () {
  'use strict';

  const BASE = 'https://ll.thespacedevs.com/2.2.0';
  const UPCOMING_URL = BASE + '/launch/upcoming/?limit=5&format=json';
  const RECENT_URL   = BASE + '/launch/previous/?limit=5&format=json';

  // Map LL2 status IDs → our badge class + label
  const STATUS_MAP = {
    1: { cls: 'upcoming',  label: 'Go for Launch'  },
    2: { cls: 'ongoing',   label: 'In Flight'       },
    3: { cls: 'completed', label: 'Success'         },
    4: { cls: 'completed', label: 'Failed'          },
    5: { cls: 'upcoming',  label: 'On Hold'         },
    6: { cls: 'ongoing',   label: 'In Flight'       },
    7: { cls: 'completed', label: 'Partial Success' },
    8: { cls: 'upcoming',  label: 'TBD'             }
  };

  function fmtDate(iso) {
    if (!iso) return 'TBD';
    const d = new Date(iso);
    return isNaN(d) ? 'TBD'
      : d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  }

  function truncate(str, len) {
    if (!str) return 'No description available.';
    return str.length > len ? str.slice(0, len) + '…' : str;
  }

  function getBadge(status) {
    return STATUS_MAP[status?.id] || { cls: 'upcoming', label: status?.name || 'Unknown' };
  }

  /* ── BUILD ONE CARD ──────────────────────────────────── */
  function buildCard(launch, container) {
    const badge    = getBadge(launch.status);
    const name     = launch.mission?.name || launch.name || 'Unknown Mission';
    const agency   = launch.launch_service_provider?.name || 'Unknown Agency';
    const rocket   = launch.rocket?.configuration?.name || 'Unknown Rocket';
    const desc     = truncate(launch.mission?.description, 160);
    const date     = fmtDate(launch.net);
    const target   = launch.mission?.orbit?.name || launch.pad?.location?.country_code || 'Deep Space';
    const imgUrl   = launch.image || '';

    const card = document.createElement('div');
    card.className = 'mission-card live-mission-card';

    card.innerHTML = `
      ${imgUrl ? `
        <div class="live-img-wrap">
          <img src="${imgUrl}" alt="${name}" loading="lazy" onerror="this.parentElement.remove()">
          <div class="live-img-fade"></div>
        </div>` : ''}
      <div class="live-badge-row">
        <span class="badge ${badge.cls}">${badge.label}</span>
        <span class="live-tag">● LIVE DATA</span>
      </div>
      <div class="mission-header" style="margin-top:0.75rem;">
        <h3 class="mission-title" style="font-size:1.05rem;line-height:1.35;">${name}</h3>
      </div>
      <div class="mission-meta">
        <span>📅 ${date}</span>
        <span>📍 ${target}</span>
      </div>
      <div class="mission-meta" style="margin-top:-0.4rem;">
        <span>🚀 ${rocket}</span>
        <span>🏢 ${agency}</span>
      </div>
      <p class="mission-desc" style="font-size:0.85rem;margin-bottom:0;color:#bbb;">${desc}</p>
    `;

    return card;
  }

  /* ── SKELETON LOADERS ──────────────────────────────────── */
  function showSkeletons(container, count) {
    container.innerHTML = Array.from({ length: count }, () => `
      <div class="mission-card skeleton-card">
        <div class="skel skel-img"></div>
        <div class="skel" style="width:60%;height:18px;margin-bottom:8px;"></div>
        <div class="skel" style="width:90%;height:13px;margin-bottom:6px;"></div>
        <div class="skel" style="width:75%;height:13px;margin-bottom:6px;"></div>
        <div class="skel" style="width:80%;height:13px;"></div>
      </div>
    `).join('');
  }

  function showError(container) {
    container.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:3rem;opacity:0.6;">
        <div style="font-size:2.5rem;margin-bottom:1rem;">🛸</div>
        <p style="color:var(--text-muted);margin-bottom:0.5rem;">Could not reach the live feed.</p>
        <p style="font-size:0.8rem;color:#555;">Check your internet connection and refresh.</p>
      </div>`;
  }

  /* ── FETCH & RENDER ──────────────────────────────────────── */
  async function loadLiveMissions() {
    const container = document.getElementById('live-missions-container');
    const tsEl      = document.getElementById('live-ts');
    if (!container) return;

    showSkeletons(container, 4);

    try {
      const [upRes, recRes] = await Promise.all([
        fetch(UPCOMING_URL),
        fetch(RECENT_URL)
      ]);

      if (!upRes.ok && !recRes.ok) throw new Error('Both endpoints failed');

      const upData  = upRes.ok  ? await upRes.json()  : { results: [] };
      const recData = recRes.ok ? await recRes.json() : { results: [] };

      // Merge: upcoming first, then recent; cap at 8
      const launches = [...(upData.results || []), ...(recData.results || [])].slice(0, 8);

      if (!launches.length) {
        showError(container);
        return;
      }

      container.innerHTML = '';
      launches.forEach(l => container.appendChild(buildCard(l)));

      if (tsEl) tsEl.textContent = 'Updated ' + new Date().toLocaleTimeString();

    } catch (err) {
      console.warn('[missions-live] Fetch error:', err.message);
      showError(container);
    }
  }

  document.addEventListener('DOMContentLoaded', loadLiveMissions);

})();
