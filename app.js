/* Debate Casefile — 纯前端本地资料库，数据保存在 localStorage */

const STORAGE_KEY = 'debate-casefile-v1';
const DEFAULT_TITLE = 'XinningZ的casefile';
const GOV_SLOTS = ['—', 'PM', 'DPM', 'MG', 'GW'];
const OPP_SLOTS = ['—', 'LO', 'DLO', 'MO', 'OW'];
const SLOTS = ['—', 'PM', 'DPM', 'MG', 'GW', 'LO', 'DLO', 'MO', 'OW'];

function uid(prefix) {
  return prefix + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function anno(text, time) {
  return { id: uid('n'), text, createdAt: time || stamp() };
}

function stamp() {
  const d = new Date();
  const p = n => String(n).padStart(2, '0');
  return `${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

const SEED = {
  version: 1,
  settings: { title: DEFAULT_TITLE, announcement: '' },
  collapsed: [],
  categories: [
    {
      id: 'c_env', name: '环境与能源', description: '污染治理、气候政策、能源转型',
      motions: [
        {
          id: 'm_plastic', title: 'This House would ban single-use plastics', tag: 'Domestic Policy',
          context: '定义：一次性塑料指使用一次后即被丢弃的塑料包装、餐具与购物袋。禁用范围为零售与餐饮场景。',
          annotations: [anno('注意区分「禁用」与「收费」：OPP 容易攻击全面禁用不可行，可预备分级实施的替代方案。', '12-07 09:30')],
          arguments: [
            {
              id: 'a_plastic_gov', side: 'GOV', slot: 'PM', title: '减少海洋塑料入海量',
              claim: '一次性塑料回收率低、生命周期短，是海洋塑料污染的重要来源；从供给端禁用能直接减少入海量。',
              logic: ['一次性塑料消费量大且回收率极低', '未被回收的塑料经雨水与河流进入海洋', '海洋生物误食并形成微塑料，进入食物链', '禁用削减市场供给 → 源头减少入海量'],
              evidence: 'UNEP 估计每年约 1100 万吨塑料进入海洋生态系统。',
              rebuttal: '预判 OPP：替代材料（纸、生物塑料）碳足迹可能更高。回应：做生命周期比较，且政策允许对医疗等场景设例外。',
              annotations: [anno('逻辑链第 2 步最需要数据支撑，赛前查一条具体流域数据。', '12-07 09:32')]
            },
            {
              id: 'a_plastic_opp', side: 'OPP', slot: 'LO', title: '禁用成本转嫁给低收入群体',
              claim: '一次性塑料廉价且卫生，全面禁用会抬高包装成本，最终由消费者与小商户承担。',
              logic: ['替代包装材料单位成本更高', '小商户与低收入消费者价格弹性更大', '成本上升 → 生活负担加重、卫生标准下降', '应改用押金返还与回收激励而非禁用'],
              evidence: '',
              rebuttal: '预判 GOV：可用补贴缓冲。回应：补贴的财政成本与执行难度同样需要被计入。',
              annotations: []
            }
          ]
        },
        {
          id: 'm_nuclear', title: 'This House believes nuclear energy is necessary for a low-carbon future', tag: 'Environment',
          context: '',
          annotations: [],
          arguments: [
            {
              id: 'a_nuclear_gov', side: 'GOV', slot: 'PM', title: '核电提供稳定的基荷电力',
              claim: '风光出力间歇性强，核电可全天候稳定供电，是可再生能源组合的必要补充。',
              logic: ['低碳转型需要持续稳定的电力供给', '风光依赖天气，存在日内与季节波动', '储能成本与规模目前难以完全补足波动', '核电提供低碳基荷 → 提高电网可靠性'],
              evidence: '', rebuttal: '', annotations: []
            }
          ]
        }
      ]
    },
    {
      id: 'c_edu', name: '教育与学术', description: '评估方式、课程设计、教育公平',
      motions: [
        {
          id: 'm_grades', title: 'This House would abolish letter grades in universities', tag: 'Education',
          context: '定义：取消字母等级，改为通过/不通过与详细书面反馈。',
          annotations: [],
          arguments: [
            {
              id: 'a_grades_gov', side: 'GOV', slot: 'PM', title: '字母等级挤压深度学习',
              claim: '等级导向使学生追求分数最大化而非理解，减少探索性学习与反馈质量。',
              logic: ['等级是稀缺且高可见度的外部激励', '学生据此优化投入，优先选择易得分任务', '探索与试错被回避 → 深度学习受损', '取消等级、强化反馈可重建学习动机'],
              evidence: '', rebuttal: '预判 OPP：雇主需要筛选信号。回应：可用作品集与标准化能力测评替代。', annotations: []
            }
          ]
        }
      ]
    }
  ]
};

let state = load();
const ui = { query: '', noteComposer: null, submit: null, toastTimer: null, readonly: false };

const el = id => document.getElementById(id);

function clone(o) { return JSON.parse(JSON.stringify(o)); }

function normalize(d) {
  const safeArr = v => Array.isArray(v) ? v : [];
  const s = d.settings || {};
  return {
    version: 1,
    settings: { title: s.title || DEFAULT_TITLE, announcement: typeof s.announcement === 'string' ? s.announcement : '' },
    collapsed: safeArr(d.collapsed),
    categories: safeArr(d.categories).map(c => ({
      id: c.id || uid('c'), name: c.name || '未命名分类', description: c.description || '',
      motions: safeArr(c.motions).map(m => ({
        id: m.id || uid('m'), title: m.title || '未命名辩题', tag: m.tag || '', context: m.context || '',
        annotations: safeArr(m.annotations).map(n => ({ id: n.id || uid('n'), text: n.text || '', createdAt: n.createdAt || '' })),
        arguments: safeArr(m.arguments).map(a => ({
          id: a.id || uid('a'), side: a.side || 'GOV', slot: a.slot || '—', title: a.title || '未命名论点',
          claim: a.claim || '', logic: safeArr(a.logic), evidence: a.evidence || '', rebuttal: a.rebuttal || '',
          annotations: safeArr(a.annotations).map(n => ({ id: n.id || uid('n'), text: n.text || '', createdAt: n.createdAt || '' }))
        }))
      }))
    }))
  };
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return normalize(JSON.parse(raw));
  } catch (e) { /* 首次使用或存储不可用 */ }
  return clone(SEED);
}

function save() {
  if (ui.readonly) return;
  const status = el('saveStatus');
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    status.classList.remove('warn');
    status.innerHTML = `<span class="dot"></span>已保存 · ${stamp().slice(-5)}`;
  } catch (e) {
    status.classList.add('warn');
    status.innerHTML = '<span class="dot"></span>自动保存不可用，请导出备份';
  }
}

function esc(v) {
  return String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function fmt(v) { return esc(v).replace(/\n/g, '<br>'); }

function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

function hl(v) {
  let s = esc(v);
  const q = ui.query.trim();
  if (q) {
    const eq = escapeRe(esc(q));
    s = s.replace(new RegExp(eq, 'gi'), m => `<mark>${m}</mark>`);
  }
  return s.replace(/\n/g, '<br>');
}

function toast(msg) {
  const t = el('toast');
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(ui.toastTimer);
  ui.toastTimer = setTimeout(() => { t.hidden = true; }, 2400);
}

function texts(obj) {
  if (!obj || typeof obj !== 'object') return [];
  return Object.values(obj).flatMap(v => Array.isArray(v) ? v.flatMap(texts) : (typeof v === 'object' ? texts(v) : [v]));
}

function matches(values, q) {
  return values.some(v => String(v == null ? '' : v).toLowerCase().includes(q));
}

function filtered() {
  const q = ui.query.trim().toLowerCase();
  if (!q) return state.categories;
  return state.categories.map(c => {
    if (matches([c.name, c.description], q)) return c;
    const motions = c.motions.map(m => {
      if (matches([m.title, m.tag, m.context, ...texts(m.annotations)], q)) return m;
      const args = m.arguments.filter(a => matches(texts(a), q));
      return args.length ? { ...m, arguments: args } : null;
    }).filter(Boolean);
    return motions.length ? { ...c, motions } : null;
  }).filter(Boolean);
}

/* ---------- Render ---------- */

function toggleBtn(id, collapsed) {
  return `<button class="icon-btn" data-act="toggle" data-id="${esc(id)}" title="${collapsed ? '展开' : '折叠'}">${collapsed ? '▸' : '▾'}</button>`;
}

function annotationsHtml(owner, kind) {
  const list = owner.annotations || [];
  const composing = ui.noteComposer === kind + ':' + owner.id;
  return `
    <div class="annotations">
      <div class="anno-head">
        <span class="anno-label">批注 · ${list.length}</span>
        <button class="link-btn" data-act="add-note" data-kind="${kind}" data-id="${esc(owner.id)}">＋ 添加批注</button>
      </div>
      ${list.length ? `<div class="anno-list">${list.map(n => `
        <div class="anno-item">
          <span class="anno-time">${esc(n.createdAt)}</span>
          <span class="anno-text">${hl(n.text)}</span>
          <button class="icon-btn danger" data-act="del-note" data-kind="${kind}" data-id="${esc(owner.id)}" data-note="${esc(n.id)}" title="删除批注">×</button>
        </div>`).join('')}</div>` : ''}
      ${composing ? `<div class="note-composer">
        <textarea id="noteInput" placeholder="写下批注：逻辑链的问题、可能的攻击点、需要补的数据…"></textarea>
        <div class="note-actions">
          <button class="btn btn-primary btn-sm" data-act="note-save" data-kind="${kind}" data-id="${esc(owner.id)}">保存批注</button>
          <button class="btn btn-ghost btn-sm" data-act="note-cancel">取消</button>
        </div>
      </div>` : ''}
    </div>`;
}

function argumentHtml(a, catId, motionId, index, total) {
  const isGov = String(a.side).toUpperCase() !== 'OPP';
  const logic = (a.logic || []).filter(Boolean);
  return `
    <article class="argument" id="sec-${esc(a.id)}" data-sec="${esc(a.id)}">
      <div class="arg-head">
        <div class="arg-title-wrap">
          <span class="side-badge ${isGov ? 'gov' : 'opp'}">${isGov ? 'GOV' : 'OPP'}</span>
          ${a.slot && a.slot !== '—' ? `<span class="slot-badge">${esc(a.slot)}</span>` : ''}
          <h4 class="arg-title">${hl(a.title)}</h4>
        </div>
        <div class="card-actions">
          <button class="icon-btn" data-act="move-arg" data-cat="${esc(catId)}" data-motion="${esc(motionId)}" data-id="${esc(a.id)}" data-dir="-1" title="上移" ${index === 0 ? 'disabled' : ''}>↑</button>
          <button class="icon-btn" data-act="move-arg" data-cat="${esc(catId)}" data-motion="${esc(motionId)}" data-id="${esc(a.id)}" data-dir="1" title="下移" ${index === total - 1 ? 'disabled' : ''}>↓</button>
          <button class="icon-btn" data-act="dup-arg" data-cat="${esc(catId)}" data-motion="${esc(motionId)}" data-id="${esc(a.id)}" title="复制论点">⧉</button>
          <button class="icon-btn" data-act="edit-arg" data-cat="${esc(catId)}" data-motion="${esc(motionId)}" data-id="${esc(a.id)}" title="编辑论点">✎</button>
          <button class="icon-btn danger" data-act="del-arg" data-cat="${esc(catId)}" data-motion="${esc(motionId)}" data-id="${esc(a.id)}" title="删除论点">×</button>
        </div>
      </div>
      <div class="arg-body">
        ${a.claim ? `<div class="row"><div class="row-label">核心主张</div><div class="row-text">${hl(a.claim)}</div></div>` : ''}
        ${logic.length ? `<div class="row"><div class="row-label">逻辑链</div><div class="row-text"><div class="logic-chain">${logic.map((s, i) => `${i ? '<span class="logic-arrow">→</span>' : ''}<span class="logic-step">${hl(s)}</span>`).join('')}</div></div></div>` : ''}
        ${a.evidence ? `<div class="row"><div class="row-label">证据</div><div class="row-text">${hl(a.evidence)}</div></div>` : ''}
        ${a.rebuttal ? `<div class="row"><div class="row-label">攻防</div><div class="row-text">${hl(a.rebuttal)}</div></div>` : ''}
        ${annotationsHtml(a, 'arg')}
      </div>
    </article>`;
}

function motionHtml(m, catId) {
  const collapsed = state.collapsed.includes(m.id);
  const args = m.arguments || [];
  return `
    <section class="motion" id="sec-${esc(m.id)}" data-sec="${esc(m.id)}">
      <div class="motion-head">
        <div style="min-width:0">
          <h3 class="motion-title">${hl(m.title)}</h3>
          <div class="motion-meta">
            ${m.tag ? `<span class="tag">${hl(m.tag)}</span>` : ''}
            <span class="tag count">${args.length} arguments</span>
          </div>
        </div>
        <div class="head-actions">
          ${toggleBtn(m.id, collapsed)}
          <button class="btn btn-ghost btn-sm" data-act="add-arg" data-cat="${esc(catId)}" data-motion="${esc(m.id)}">＋ 论点</button>
          <button class="icon-btn" data-act="edit-motion" data-cat="${esc(catId)}" data-motion="${esc(m.id)}" title="编辑辩题">✎</button>
          <button class="icon-btn danger" data-act="del-motion" data-cat="${esc(catId)}" data-motion="${esc(m.id)}" title="删除辩题">×</button>
        </div>
      </div>
      <div class="motion-body" ${collapsed ? 'hidden' : ''}>
        ${m.context ? `<div class="motion-context">${hl(m.context)}</div>` : ''}
        ${annotationsHtml(m, 'motion')}
        ${args.length ? `<div class="arguments">${args.map((a, i) => argumentHtml(a, catId, m.id, i, args.length)).join('')}</div>`
          : `<div class="no-result" style="text-align:left;padding:14px 0">还没有论点，点击「＋ 论点」开始记录。</div>`}
        <div class="add-bar"><button class="add-btn" data-act="add-arg" data-cat="${esc(catId)}" data-motion="${esc(m.id)}">＋ 添加论点</button></div>
      </div>
    </section>`;
}

function categoryHtml(c) {
  const collapsed = state.collapsed.includes(c.id);
  const count = c.motions.reduce((n, m) => n + (m.arguments || []).length, 0);
  return `
    <section class="category" id="sec-${esc(c.id)}" data-sec="${esc(c.id)}">
      <div class="category-head">
        <div style="min-width:0">
          <div class="category-kicker">Category · ${c.motions.length} motions / ${count} arguments</div>
          <h2 class="category-title">${hl(c.name)}</h2>
          ${c.description ? `<p class="category-desc">${hl(c.description)}</p>` : ''}
        </div>
        <div class="head-actions">
          <button class="icon-btn" data-act="move-cat" data-id="${esc(c.id)}" data-dir="-1" title="上移分类">↑</button>
          <button class="icon-btn" data-act="move-cat" data-id="${esc(c.id)}" data-dir="1" title="下移分类">↓</button>
          ${toggleBtn(c.id, collapsed)}
          <button class="btn btn-ghost btn-sm" data-act="add-motion" data-cat="${esc(c.id)}">＋ 辩题</button>
          <button class="icon-btn" data-act="edit-cat" data-cat="${esc(c.id)}" title="编辑分类">✎</button>
          <button class="icon-btn danger" data-act="del-cat" data-cat="${esc(c.id)}" title="删除分类">×</button>
        </div>
      </div>
      <div class="category-body" ${collapsed ? 'hidden' : ''}>
        ${c.motions.length ? c.motions.map(m => motionHtml(m, c.id)).join('')
          : `<div class="no-result" style="text-align:left;padding:16px">这个分类还没有辩题，点击「＋ 辩题」开始添加。</div>`}
        <div class="add-bar"><button class="add-btn" data-act="add-motion" data-cat="${esc(c.id)}">＋ 添加辩题</button></div>
      </div>
    </section>`;
}

function renderToc(data) {
  const toc = el('toc');
  let n = 0;
  if (!data.length) {
    toc.innerHTML = `<div class="toc-empty">${ui.query ? '没有匹配的条目' : '还没有内容，先新建一个分类吧'}</div>`;
  } else {
    toc.innerHTML = data.map(c => {
      n++;
      if (state.collapsed.includes(c.id)) {
        return `<a class="toc-item lv1" href="#sec-${esc(c.id)}" data-target="${esc(c.id)}"><span class="toc-dot"></span><span>${hl(c.name)}</span></a>`;
      }
      return `<a class="toc-item lv1" href="#sec-${esc(c.id)}" data-target="${esc(c.id)}"><span class="toc-dot"></span><span>${hl(c.name)}</span></a>` +
        c.motions.map(m => {
          n++;
          return `<a class="toc-item lv2" href="#sec-${esc(m.id)}" data-target="${esc(m.id)}">${hl(m.title)}</a>` +
            (state.collapsed.includes(m.id) ? '' :
              (m.arguments || []).map(a => {
                n++;
                return `<a class="toc-item lv3" href="#sec-${esc(a.id)}" data-target="${esc(a.id)}"><span class="toc-dot"></span><span>${hl(a.title)}</span></a>`;
              }).join(''));
        }).join('');
    }).join('');
  }
  el('tocCount').textContent = n ? `${n} 个条目` : '';
}

function renderContent(data) {
  const content = el('content');
  if (!state.categories.length) {
    content.innerHTML = `<div class="empty-state">
      <div class="big">◇</div><h2>开始建立你的 Casefile</h2>
      <p>先创建一个分类（例如「环境」「教育」「国际关系」），再添加辩题与论点。</p>
      <button class="btn btn-primary" data-act="new-cat">＋ 新建第一个分类</button>
    </div>`;
  } else if (!data.length) {
    content.innerHTML = `<div class="empty-state"><div class="big">⌕</div><h2>没有找到相关内容</h2><p>试试更短的关键词，或清空搜索框。</p></div>`;
  } else {
    content.innerHTML = data.map(categoryHtml).join('');
  }
}

function applySettings() {
  const s = state.settings || {};
  const title = s.title || DEFAULT_TITLE;
  if (el('pageTitle') && el('pageTitle').textContent !== title) el('pageTitle').textContent = title;
  document.body.style.backgroundImage = '';
  document.body.style.backgroundSize = '';
  document.body.style.backgroundPosition = '';
  document.body.style.backgroundAttachment = '';
}

function render() {
  applySettings();
  const y = window.scrollY;
  const data = filtered();
  renderToc(data);
  renderContent(data);
  const total = state.categories.reduce((n, c) => n + c.motions.length + c.motions.reduce((k, m) => k + (m.arguments || []).length, 0), 0);
  el('pageSub').textContent = ui.query
    ? `搜索「${ui.query.trim()}」· 显示 ${data.length} 个分类`
    : `${state.categories.length} 个分类 · ${total} 条记录 · ${ui.readonly ? '公开快照，仅供浏览' : '点击左侧目录可跳转'}`;
  try { window.scrollTo({ top: y, behavior: 'instant' }); } catch (e) { window.scrollTo(0, y); }
  updateActiveToc();
}

function updateActiveToc() {
  const secs = [...document.querySelectorAll('[data-sec]')].filter(s => !s.closest('[hidden]'));
  let active = secs[0];
  for (const s of secs) {
    if (s.getBoundingClientRect().top <= 140) active = s; else break;
  }
  const id = active ? active.dataset.sec : '';
  document.querySelectorAll('.toc-item').forEach(a => a.classList.toggle('active', a.dataset.target === id));
}

/* ---------- Editor modal ---------- */

function field(label, name, value, opts = {}) {
  const hint = opts.hint ? `<span class="hint">${esc(opts.hint)}</span>` : '';
  if (opts.textarea) {
    return `<div class="field"><label>${label}${hint}</label><textarea name="${name}" placeholder="${esc(opts.placeholder || '')}">${esc(value)}</textarea></div>`;
  }
  return `<div class="field"><label>${label}${hint}</label><input name="${name}" type="text" value="${esc(value)}" placeholder="${esc(opts.placeholder || '')}" autocomplete="off"></div>`;
}

function stepRow(value) {
  return `<div class="step-row"><span class="step-num">•</span><input class="step-input" type="text" value="${esc(value)}" placeholder="例如：政策降低供给"><button type="button" class="icon-btn danger step-del" title="删除这一步">×</button></div>`;
}

function slotOptions(side, current) {
  const list = String(side).toUpperCase() === 'OPP' ? OPP_SLOTS : GOV_SLOTS;
  const selected = list.includes(current) ? current : '—';
  return list.map(s => `<option value="${s}" ${s === selected ? 'selected' : ''}>${s}</option>`).join('');
}

function openEditor(cfg) {
  ui.submit = cfg.onSubmit;
  el('modalTitle').textContent = cfg.title;
  let html = '';
  if (cfg.type === 'category') {
    html = field('分类名称 *', 'name', cfg.data.name, { placeholder: '例如：环境政策' }) +
      field('描述', 'description', cfg.data.description, { textarea: true, placeholder: '这个分类涵盖哪些类型的辩题…' });
  } else if (cfg.type === 'motion') {
    html = field('辩题 *', 'title', cfg.data.title, { placeholder: 'This House believes that…' }) +
      field('标签', 'tag', cfg.data.tag, { placeholder: '例如：Domestic Policy / Economy' }) +
      field('背景与定义', 'context', cfg.data.context, { textarea: true, placeholder: '定义、范围、历史背景…' });
  } else if (cfg.type === 'settings') {
    html = field('网站标题 *', 'title', cfg.data.title || DEFAULT_TITLE, { placeholder: DEFAULT_TITLE }) +
      field('首页公告', 'announcement', cfg.data.announcement || '', {
        textarea: true,
        placeholder: '例如：本站已更新，欢迎查看新内容。留空则不弹公告。',
        hint: '访客每次打开网站都会看到，点 × 关闭'
      });
  } else {
    const side = String(cfg.data.side || 'GOV').toUpperCase();
    html = `<div class="field-row">
        <div class="field"><label>立场</label><select name="side">
          <option value="GOV" ${side !== 'OPP' ? 'selected' : ''}>GOV / 正方</option>
          <option value="OPP" ${side === 'OPP' ? 'selected' : ''}>OPP / 反方</option>
        </select></div>
        <div class="field"><label>辩位</label><select name="slot">
          ${slotOptions(side, cfg.data.slot)}
        </select></div>
      </div>` +
      field('论点标题 *', 'title', cfg.data.title, { placeholder: '一句话概括这个论点' }) +
      field('核心主张', 'claim', cfg.data.claim, { textarea: true, placeholder: '这个论点到底在说什么？' }) +
      `<div class="field"><label>逻辑链 <span class="hint">按顺序填写，展示为 A → B → C</span></label>
        <div class="logic-steps" id="logicSteps">${(cfg.data.logic && cfg.data.logic.length ? cfg.data.logic : ['']).map(stepRow).join('')}</div>
        <button type="button" class="btn btn-ghost btn-sm" id="addStepBtn">＋ 添加一步</button>
      </div>` +
      field('证据 / 数据', 'evidence', cfg.data.evidence, { textarea: true, placeholder: '报告、数字、案例…' }) +
      field('攻防预判', 'rebuttal', cfg.data.rebuttal, { textarea: true, placeholder: '对方可能怎么打？你如何回应？' });
  }
  el('modalBody').innerHTML = html + `<div class="form-error" id="formError"></div>`;
  el('modalBackdrop').hidden = false;
  const first = el('modalBody').querySelector('input, textarea, select');
  if (first) setTimeout(() => first.focus(), 30);
}

function closeEditor() {
  el('modalBackdrop').hidden = true;
  ui.submit = null;
}

function collectEditor() {
  const fd = new FormData(el('modalForm'));
  const get = k => String(fd.get(k) || '').trim();
  const logic = [...el('modalBody').querySelectorAll('.step-input')].map(i => i.value.trim()).filter(Boolean);
  return { name: get('name'), description: get('description'), title: get('title'), tag: get('tag'),
    context: get('context'), side: get('side'), slot: get('slot'), claim: get('claim'),
    logic, evidence: get('evidence'), rebuttal: get('rebuttal'),
    announcement: get('announcement') };
}

/* ---------- Helpers for finding data ---------- */

function findCat(id) { return state.categories.find(c => c.id === id); }
function findMotion(catId, motionId) { const c = findCat(catId); return c && c.motions.find(m => m.id === motionId); }
function findArg(catId, motionId, argId) { const m = findMotion(catId, motionId); return m && (m.arguments || []).find(a => a.id === argId); }

function findOwner(kind, id) {
  if (kind === 'arg') {
    for (const c of state.categories) for (const m of c.motions) {
      const a = (m.arguments || []).find(x => x.id === id);
      if (a) return a;
    }
  } else {
    for (const c of state.categories) {
      const m = c.motions.find(x => x.id === id);
      if (m) return m;
    }
  }
  return null;
}

function move(list, id, dir) {
  const i = list.findIndex(x => x.id === id);
  const j = i + dir;
  if (i < 0 || j < 0 || j >= list.length) return false;
  [list[i], list[j]] = [list[j], list[i]];
  return true;
}

function commit(msg) { save(); render(); if (msg) toast(msg); }

/* ---------- Events ---------- */

document.addEventListener('click', e => {
  if (ui.readonly) return;
  const btn = e.target.closest('[data-act]');
  if (!btn) return;
  const act = btn.dataset.act;
  const catId = btn.dataset.cat, motionId = btn.dataset.motion, id = btn.dataset.id;
  const cat = findCat(catId), motion = findMotion(catId, motionId), arg = findArg(catId, motionId, id);

  if (act === 'new-cat' || act === 'addCategoryBtn') { openEditor({ type: 'category', title: '新建分类', data: {}, onSubmit: d => { state.categories.push({ id: uid('c'), name: d.name, description: d.description, motions: [] }); commit('分类已创建'); } }); return; }

  switch (act) {
    case 'move-cat': move(state.categories, id, Number(btn.dataset.dir)); commit(); break;

    case 'toggle':
      state.collapsed = state.collapsed.includes(id) ? state.collapsed.filter(x => x !== id) : [...state.collapsed, id];
      commit(); break;

    case 'edit-cat':
      openEditor({ type: 'category', title: '编辑分类', data: cat, onSubmit: d => { Object.assign(cat, { name: d.name, description: d.description }); commit('分类已更新'); } }); break;
    case 'del-cat':
      if (confirm(`确定删除分类「${cat.name}」及其全部辩题和论点吗？此操作无法撤销。`)) {
        state.categories = state.categories.filter(c => c.id !== catId); commit('分类已删除');
      } break;

    case 'add-motion':
      openEditor({ type: 'motion', title: '新建辩题', data: {}, onSubmit: d => {
        cat.motions.push({ id: uid('m'), title: d.title, tag: d.tag, context: d.context, annotations: [], arguments: [] });
        state.collapsed = state.collapsed.filter(x => x !== catId); commit('辩题已添加');
      } }); break;
    case 'edit-motion':
      openEditor({ type: 'motion', title: '编辑辩题', data: motion, onSubmit: d => { Object.assign(motion, { title: d.title, tag: d.tag, context: d.context }); commit('辩题已更新'); } }); break;
    case 'del-motion':
      if (confirm(`确定删除辩题「${motion.title}」及其全部论点吗？`)) {
        cat.motions = cat.motions.filter(m => m.id !== motionId); commit('辩题已删除');
      } break;

    case 'add-arg':
      openEditor({ type: 'argument', title: '新建论点', data: {}, onSubmit: d => {
        motion.arguments.push({ id: uid('a'), side: d.side, slot: d.slot, title: d.title, claim: d.claim,
          logic: d.logic, evidence: d.evidence, rebuttal: d.rebuttal, annotations: [] });
        state.collapsed = state.collapsed.filter(x => x !== catId && x !== motionId); commit('论点已添加');
      } }); break;
    case 'edit-arg':
      openEditor({ type: 'argument', title: '编辑论点', data: arg, onSubmit: d => {
        Object.assign(arg, { side: d.side, slot: d.slot, title: d.title, claim: d.claim,
          logic: d.logic, evidence: d.evidence, rebuttal: d.rebuttal }); commit('论点已更新');
      } }); break;
    case 'dup-arg':
      motion.arguments.push({ ...clone(arg), id: uid('a'), title: arg.title + '（副本）',
        annotations: clone(arg.annotations || []).map(n => ({ ...n, id: uid('n') })) });
      commit('论点已复制'); break;
    case 'del-arg':
      if (confirm(`确定删除论点「${arg.title}」吗？`)) {
        motion.arguments = motion.arguments.filter(a => a.id !== id); commit('论点已删除');
      } break;

    case 'move-arg': move(motion.arguments, id, Number(btn.dataset.dir)); commit(); break;

    case 'add-note':
      ui.noteComposer = btn.dataset.kind + ':' + id;
      render();
      const input = el('noteInput'); if (input) input.focus();
      break;
    case 'note-cancel': ui.noteComposer = null; render(); break;
    case 'note-save': {
      const owner = findOwner(btn.dataset.kind, id);
      const text = el('noteInput').value.trim();
      if (!text) { toast('批注内容不能为空'); break; }
      owner.annotations.push(anno(text));
      ui.noteComposer = null; commit('批注已添加'); break;
    }
    case 'del-note': {
      const owner = findOwner(btn.dataset.kind, id);
      owner.annotations = owner.annotations.filter(n => n.id !== btn.dataset.note);
      commit('批注已删除'); break;
    }
  }
});

el('addCategoryBtn').addEventListener('click', () => {
  openEditor({ type: 'category', title: '新建分类', data: {}, onSubmit: d => {
    state.categories.push({ id: uid('c'), name: d.name, description: d.description, motions: [] }); commit('分类已创建');
  } });
});

el('settingsBtn').addEventListener('click', () => {
  openEditor({ type: 'settings', title: '个性化设置', data: state.settings || {}, onSubmit: d => {
    state.settings = { title: d.title || DEFAULT_TITLE, announcement: d.announcement || '' };
    commit('个性化设置已保存');
  } });
});

el('searchInput').addEventListener('input', e => { ui.query = e.target.value; ui.noteComposer = null; render(); });

el('collapseAllBtn').addEventListener('click', () => {
  state.collapsed = [...state.categories.map(c => c.id), ...state.categories.flatMap(c => c.motions.map(m => m.id))];
  ui.noteComposer = null; commit();
});
el('expandAllBtn').addEventListener('click', () => { state.collapsed = []; ui.noteComposer = null; commit(); });

el('modalClose').addEventListener('click', closeEditor);
el('modalCancel').addEventListener('click', closeEditor);
el('modalBackdrop').addEventListener('mousedown', e => { if (e.target === el('modalBackdrop')) closeEditor(); });

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (!el('modalBackdrop').hidden) closeEditor(); else if (ui.noteComposer) { ui.noteComposer = null; render(); } }
  if (e.key === '/' && el('modalBackdrop').hidden && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
    e.preventDefault(); el('searchInput').focus();
  }
});

el('modalBody').addEventListener('click', e => {
  if (e.target.closest('#addStepBtn')) {
    el('logicSteps').insertAdjacentHTML('beforeend', stepRow(''));
    el('logicSteps').lastElementChild.querySelector('input').focus();
  }
  if (e.target.closest('.step-del')) {
    const row = e.target.closest('.step-row');
    if (el('logicSteps').children.length > 1) row.remove(); else row.querySelector('input').value = '';
  }
});

el('modalBody').addEventListener('change', e => {
  if (e.target && e.target.name === 'side') {
    const slot = el('modalBody').querySelector('[name="slot"]');
    if (slot) slot.innerHTML = slotOptions(e.target.value, slot.value);
  }
});

el('modalForm').addEventListener('submit', e => {
  e.preventDefault();
  if (!ui.submit) return;
  const d = collectEditor();
  const required = d.name || d.title;
  if (!required) {
    el('formError').textContent = '请填写带 * 的必填项';
    return;
  }
  const fn = ui.submit;
  closeEditor();
  fn(d);
});

el('toc').addEventListener('click', e => {
  const a = e.target.closest('.toc-item');
  if (a) requestAnimationFrame(() => updateActiveToc());
});

let ticking = false;
window.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { updateActiveToc(); ticking = false; });
}, { passive: true });

/* ---------- Backup ---------- */

el('exportBtn').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `debate-casefile-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast('备份文件已导出');
});

el('importBtn').addEventListener('click', () => el('importFile').click());
el('importFile').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (!parsed || !Array.isArray(parsed.categories)) throw new Error('格式不正确');
      if (!confirm('导入将替换当前全部内容。建议先导出备份。确定继续吗？')) return;
      state = normalize(parsed);
      ui.query = ''; el('searchInput').value = ''; ui.noteComposer = null;
      commit('备份已导入');
    } catch (err) { toast('导入失败：不是有效的 Casefile 备份'); }
  };
  reader.readAsText(file);
  e.target.value = '';
});

function downloadJson(filename, obj) {
  const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

el('snapshotBtn').addEventListener('click', () => {
  downloadJson('data.json', state);
  toast('已生成 data.json，替换项目中的同名文件并重新部署即可更新公开内容');
});

function showAnnouncement() {
  const text = ((state.settings && state.settings.announcement) || '').trim();
  if (!text) return;
  el('announcementText').textContent = text;
  el('announcementBackdrop').hidden = false;
}

el('announcementClose').addEventListener('click', () => {
  el('announcementBackdrop').hidden = true;
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !el('announcementBackdrop').hidden) el('announcementBackdrop').hidden = true;
});

/* ---------- Timer ---------- */

const TIMER_DURATION = 7 * 60;
const timerState = { running: false, elapsed: 0, last: 0, interval: null };

function fmtTimer(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function renderTimer() {
  const display = el('timerDisplay');
  display.classList.remove('warn', 'over-yellow', 'over-red');
  const overtime = timerState.elapsed >= TIMER_DURATION;
  let text;
  if (!overtime) {
    const remain = Math.max(0, Math.ceil(TIMER_DURATION - timerState.elapsed));
    text = fmtTimer(remain);
    if (remain <= 15) display.classList.add('warn');
  } else {
    const over = Math.floor(timerState.elapsed - TIMER_DURATION);
    text = '+' + fmtTimer(over);
    display.classList.add(over < 15 ? 'over-yellow' : 'over-red');
  }
  if (display.textContent !== text) display.textContent = text;
  const progress = Math.min(1, timerState.elapsed / TIMER_DURATION);
  el('timerBarMask').style.width = `${(1 - progress) * 100}%`;
  el('timerBarColors').style.background = overtime ? '#ef4444' : '';
  el('timerStart').textContent = timerState.running ? '暂停' : '开始';
}

function tickTimer() {
  const now = Date.now();
  timerState.elapsed += (now - timerState.last) / 1000;
  timerState.last = now;
  renderTimer();
}

function startTimer() {
  if (timerState.running) return;
  timerState.running = true;
  timerState.last = Date.now();
  timerState.interval = setInterval(tickTimer, 200);
  renderTimer();
}

function pauseTimer() {
  timerState.running = false;
  if (timerState.interval) clearInterval(timerState.interval);
  timerState.interval = null;
  renderTimer();
}

function resetTimer() {
  pauseTimer();
  timerState.elapsed = 0;
  renderTimer();
}

el('timerToggle').addEventListener('click', () => {
  const panel = el('timerPanel');
  if (panel.hidden) {
    panel.hidden = false;
    if (!panel.style.left) {
      panel.style.left = `${Math.max(12, window.innerWidth - 344)}px`;
      panel.style.top = '100px';
    }
    renderTimer();
  } else {
    panel.hidden = true;
  }
});

el('timerClose').addEventListener('click', () => { el('timerPanel').hidden = true; });
el('timerStart').addEventListener('click', () => timerState.running ? pauseTimer() : startTimer());
el('timerReset').addEventListener('click', resetTimer);

let timerDrag = null;
el('timerHandle').addEventListener('pointerdown', e => {
  if (e.target.closest('button')) return;
  const panel = el('timerPanel');
  const r = panel.getBoundingClientRect();
  timerDrag = { dx: e.clientX - r.left, dy: e.clientY - r.top, w: r.width, h: r.height };
  e.currentTarget.setPointerCapture(e.pointerId);
});
el('timerHandle').addEventListener('pointermove', e => {
  if (!timerDrag) return;
  const panel = el('timerPanel');
  const left = Math.min(Math.max(8, e.clientX - timerDrag.dx), window.innerWidth - timerDrag.w - 8);
  const top = Math.min(Math.max(8, e.clientY - timerDrag.dy), window.innerHeight - timerDrag.h - 8);
  panel.style.left = `${left}px`;
  panel.style.top = `${top}px`;
  panel.style.right = 'auto';
  panel.style.bottom = 'auto';
});
el('timerHandle').addEventListener('pointerup', () => { timerDrag = null; });
el('timerHandle').addEventListener('pointercancel', () => { timerDrag = null; });

renderTimer();

async function boot() {
  const editMode = new URLSearchParams(location.search).has('edit');
  if (!editMode) {
    try {
      const res = await fetch('data.json', { cache: 'no-store' });
      if (res.ok) {
        const parsed = await res.json();
        if (parsed && Array.isArray(parsed.categories)) {
          state = normalize(parsed);
          ui.readonly = true;
          document.body.classList.add('readonly');
          el('readonlyBanner').hidden = false;
          el('pageFooter').textContent = '公开快照 · 内容由维护者更新';
        }
      }
    } catch (e) { /* 没有数据文件时使用本地编辑模式 */ }
  }
  render();
  if (ui.readonly) showAnnouncement();
  save();
}

boot();
