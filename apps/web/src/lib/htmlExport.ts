import { ResumeData, generateFileName } from '@cv/shared';

export function generateStandalonePortfolioHtml(data: ResumeData): string {
  const { personal, contacts, experience, projects, education, skills, ai, design } = data;

  const accent = design?.customAccent || '#C05638';
  const name = personal.fullName || 'Portfolio';
  const position = personal.position || 'Professional';
  const city = personal.city || '';
  const summary = ai.summary || '';

  const projectCards = (projects || [])
    .map((p) => {
      const bullets = (p.aiBullets || [])
        .map((b) => `<li style="margin-bottom: 4px;">${escapeHtml(b)}</li>`)
        .join('');
      const linkHtml = p.link
        ? `<a href="${escapeHtml(p.link)}" target="_blank" rel="noreferrer" style="color: var(--accent); text-decoration: none; font-size: 12px; font-family: monospace; display: inline-flex; align-items: center; gap: 4px;">
            ${escapeHtml(p.link.replace(/^https?:\/\//, ''))} ↗
          </a>`
        : '';

      return `
        <article style="border: 1px solid var(--rule); border-radius: 4px; padding: 24px; background: var(--surface); display: flex; flex-direction: column; justify-content: space-between;">
          <div>
            <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 8px;">
              <h3 style="font-family: 'Spectral', Georgia, serif; font-size: 18px; margin: 0; color: var(--ink); font-weight: 600;">${escapeHtml(p.name)}</h3>
              ${linkHtml}
            </div>
            <p style="font-size: 13px; line-height: 1.6; color: var(--ink-2); margin: 0 0 16px 0;">${escapeHtml(p.rawDescription)}</p>
            ${bullets ? `<ul style="font-size: 12px; line-height: 1.6; color: var(--ink-2); padding-left: 18px; margin: 0;">${bullets}</ul>` : ''}
          </div>
        </article>
      `;
    })
    .join('');

  const expRows = (experience || [])
    .map((exp) => {
      const bullets = (exp.aiBullets && exp.aiBullets.length > 0 ? exp.aiBullets : [exp.rawDescription])
        .filter(Boolean)
        .map((b) => `<li style="margin-bottom: 6px;">${escapeHtml(b)}</li>`)
        .join('');

      return `
        <div style="position: relative; padding-left: 24px; margin-bottom: 32px; border-left: 2px solid var(--rule);">
          <div style="position: absolute; left: -6px; top: 4px; width: 10px; height: 10px; border-radius: 50%; background: var(--accent);"></div>
          <div style="display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 8px; margin-bottom: 6px;">
            <div>
              <span style="font-size: 16px; font-weight: 600; color: var(--ink);">${escapeHtml(exp.role)}</span>
              <span style="font-size: 14px; color: var(--ink-2);"> · ${escapeHtml(exp.company)}</span>
            </div>
            <span style="font-family: monospace; font-size: 12px; color: var(--ink-3);">${escapeHtml(exp.startDate)} — ${escapeHtml(exp.endDate || 'по наст. время')}</span>
          </div>
          <ul style="font-size: 13px; line-height: 1.6; color: var(--ink-2); padding-left: 16px; margin: 0;">
            ${bullets}
          </ul>
        </div>
      `;
    })
    .join('');

  const hardSkillsChips = (skills.hard || [])
    .map(
      (s) =>
        `<span style="display: inline-block; padding: 4px 10px; font-size: 12px; font-family: monospace; border-radius: 999px; background: var(--surface); border: 1px solid var(--rule); color: var(--ink); margin: 3px;">${escapeHtml(s.name)}</span>`
    )
    .join('');

  const softSkillsChips = (skills.soft || [])
    .map(
      (s) =>
        `<span style="display: inline-block; padding: 4px 10px; font-size: 12px; border-radius: 999px; background: var(--surface); border: 1px solid var(--rule); color: var(--ink); margin: 3px;">${escapeHtml(s)}</span>`
    )
    .join('');

  const contactsList = [
    contacts.telegram ? `<a href="https://t.me/${contacts.telegram.replace('@', '')}" target="_blank" style="color: var(--accent); text-decoration: none; font-size: 13px; margin-right: 16px;">Telegram: ${escapeHtml(contacts.telegram)}</a>` : '',
    contacts.email ? `<a href="mailto:${contacts.email}" style="color: var(--accent); text-decoration: none; font-size: 13px; margin-right: 16px;">Email: ${escapeHtml(contacts.email)}</a>` : '',
    contacts.phone ? `<a href="tel:${contacts.phone}" style="color: var(--accent); text-decoration: none; font-size: 13px; margin-right: 16px;">Тел: ${escapeHtml(contacts.phone)}</a>` : '',
    contacts.linkedin ? `<a href="${escapeHtml(contacts.linkedin)}" target="_blank" style="color: var(--accent); text-decoration: none; font-size: 13px; margin-right: 16px;">LinkedIn</a>` : '',
    contacts.website ? `<a href="${escapeHtml(contacts.website)}" target="_blank" style="color: var(--accent); text-decoration: none; font-size: 13px; margin-right: 16px;">Веб-сайт</a>` : '',
  ].filter(Boolean).join('');

  return `<!DOCTYPE html>
<html lang="ru" data-theme="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(name)} — Портфолио</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700&family=Spectral:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet">
  <style>
    :root {
      --paper: #FAF8F5;
      --surface: #FFFFFF;
      --ink: #1C1917;
      --ink-2: #57534E;
      --ink-3: #8C857E;
      --rule: #E7E2DA;
      --accent: ${accent};
      --accent-wash: #F9ECE8;
    }
    :root[data-theme='dark'] {
      --paper: #161412;
      --surface: #22201D;
      --ink: #F5F2ED;
      --ink-2: #A8A29E;
      --ink-3: #78716C;
      --rule: #332F2B;
      --accent-wash: #2C1A15;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background-color: var(--paper);
      color: var(--ink);
      font-family: 'Onest', -apple-system, sans-serif;
      line-height: 1.5;
      transition: background 0.2s, color 0.2s;
    }
    .container { max-width: 860px; margin: 0 auto; padding: 0 24px; }
    .theme-btn {
      background: none;
      border: 1px solid var(--rule);
      border-radius: 4px;
      padding: 6px 12px;
      font-size: 12px;
      color: var(--ink);
      cursor: pointer;
    }
  </style>
</head>
<body>
  <header style="border-bottom: 1px solid var(--rule); padding: 16px 0; background: var(--surface);">
    <div class="container" style="display: flex; justify-content: space-between; align-items: center;">
      <div style="font-family: 'Spectral', serif; font-size: 18px; font-weight: 600;">${escapeHtml(name)}</div>
      <div style="display: flex; gap: 12px; align-items: center;">
        <button class="theme-btn" onclick="toggleTheme()">Тема</button>
      </div>
    </div>
  </header>

  <main class="container" style="padding-top: 48px; padding-bottom: 80px;">
    <!-- Hero -->
    <section style="margin-bottom: 56px;">
      <div style="display: inline-block; padding: 3px 10px; font-size: 11px; font-family: monospace; border-radius: 999px; background: var(--accent-wash); color: var(--accent); margin-bottom: 16px; border: 1px solid var(--accent);">
        ${escapeHtml(position)}
      </div>
      <h1 style="font-family: 'Spectral', serif; font-size: 42px; font-weight: 600; line-height: 1.15; margin: 0 0 16px 0; color: var(--ink);">
        ${escapeHtml(name)}
      </h1>
      ${city ? `<div style="font-size: 13px; color: var(--ink-3); margin-bottom: 16px; font-family: monospace;">📍 ${escapeHtml(city)}</div>` : ''}
      <p style="font-family: 'Spectral', serif; font-size: 18px; line-height: 1.6; color: var(--ink-2); max-width: 680px; margin: 0 0 24px 0;">
        ${escapeHtml(summary)}
      </p>
      <div style="display: flex; flex-wrap: wrap; gap: 8px;">
        ${contactsList}
      </div>
    </section>

    <!-- Projects -->
    ${projectCards ? `
    <section style="margin-bottom: 56px;">
      <h2 style="font-family: 'Spectral', serif; font-size: 24px; font-weight: 600; margin: 0 0 24px 0; border-bottom: 1px solid var(--rule); padding-bottom: 8px;">
        Проекты и кейсы
      </h2>
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(360px, 1fr)); gap: 16px;">
        ${projectCards}
      </div>
    </section>
    ` : ''}

    <!-- Experience -->
    ${expRows ? `
    <section style="margin-bottom: 56px;">
      <h2 style="font-family: 'Spectral', serif; font-size: 24px; font-weight: 600; margin: 0 0 24px 0; border-bottom: 1px solid var(--rule); padding-bottom: 8px;">
        Опыт работы
      </h2>
      <div>
        ${expRows}
      </div>
    </section>
    ` : ''}

    <!-- Skills -->
    <section style="margin-bottom: 56px;">
      <h2 style="font-family: 'Spectral', serif; font-size: 24px; font-weight: 600; margin: 0 0 24px 0; border-bottom: 1px solid var(--rule); padding-bottom: 8px;">
        Стек и навыки
      </h2>
      <div style="margin-bottom: 16px;">
        <div style="font-size: 11px; font-family: monospace; text-transform: uppercase; color: var(--ink-3); margin-bottom: 8px;">Ключевые технологии:</div>
        <div>${hardSkillsChips}</div>
      </div>
      ${softSkillsChips ? `
      <div>
        <div style="font-size: 11px; font-family: monospace; text-transform: uppercase; color: var(--ink-3); margin-bottom: 8px;">Профессиональные качества:</div>
        <div>${softSkillsChips}</div>
      </div>
      ` : ''}
    </section>
  </main>

  <footer style="border-top: 1px solid var(--rule); padding: 32px 0; text-align: center; font-size: 12px; color: var(--ink-3); font-family: monospace;">
    <div>${escapeHtml(name)} · ${escapeHtml(position)}</div>
  </footer>

  <script>
    function toggleTheme() {
      const root = document.documentElement;
      const current = root.getAttribute('data-theme');
      root.setAttribute('data-theme', current === 'dark' ? 'light' : 'dark');
    }
  </script>
</body>
</html>`;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function downloadStandalonePortfolio(data: ResumeData): void {
  const html = generateStandalonePortfolioHtml(data);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = generateFileName(data.personal.fullName, data.personal.position, 'desktop', 'html' as any);
  a.click();
  URL.revokeObjectURL(url);
}
