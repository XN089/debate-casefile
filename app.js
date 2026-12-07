/* Debate Casefile 鈥?绾墠绔湰鍦拌祫鏂欏簱锛屾暟鎹繚瀛樺湪 localStorage */

const STORAGE_KEY = 'debate-casefile-v1';
const SLOTS = ['鈥?, 'PM', 'LO', 'MG', 'MO', 'GW', 'OW', 'GL', 'OL'];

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
  collapsed: [],
  categories: [
    {
      id: 'c_env', name: '鐜涓庤兘婧?, description: '姹℃煋娌荤悊銆佹皵鍊欐斂绛栥€佽兘婧愯浆鍨?,
      motions: [
        {
          id: 'm_plastic', title: 'This House would ban single-use plastics', tag: 'Domestic Policy',
          context: '瀹氫箟锛氫竴娆℃€у鏂欐寚浣跨敤涓€娆″悗鍗宠涓㈠純鐨勫鏂欏寘瑁呫€侀鍏蜂笌璐墿琚嬨€傜鐢ㄨ寖鍥翠负闆跺敭涓庨楗満鏅€?,
          annotations: [anno('娉ㄦ剰鍖哄垎銆岀鐢ㄣ€嶄笌銆屾敹璐广€嶏細OPP 瀹规槗鏀诲嚮鍏ㄩ潰绂佺敤涓嶅彲琛岋紝鍙澶囧垎绾у疄鏂界殑鏇夸唬鏂规銆?, '12-07 09:30')],
          arguments: [
            {
              id: 'a_plastic_gov', side: 'GOV', slot: 'PM', title: '鍑忓皯娴锋磱濉戞枡鍏ユ捣閲?,
              claim: '涓€娆℃€у鏂欏洖鏀剁巼浣庛€佺敓鍛藉懆鏈熺煭锛屾槸娴锋磱濉戞枡姹℃煋鐨勯噸瑕佹潵婧愶紱浠庝緵缁欑绂佺敤鑳界洿鎺ュ噺灏戝叆娴烽噺銆?,
              logic: ['涓€娆℃€у鏂欐秷璐归噺澶т笖鍥炴敹鐜囨瀬浣?, '鏈鍥炴敹鐨勫鏂欑粡闆ㄦ按涓庢渤娴佽繘鍏ユ捣娲?, '娴锋磱鐢熺墿璇骞跺舰鎴愬井濉戞枡锛岃繘鍏ラ鐗╅摼', '绂佺敤鍓婂噺甯傚満渚涚粰 鈫?婧愬ご鍑忓皯鍏ユ捣閲?],
              evidence: 'UNEP 浼拌姣忓勾绾?1100 涓囧惃濉戞枡杩涘叆娴锋磱鐢熸€佺郴缁熴€?,
              rebuttal: '棰勫垽 OPP锛氭浛浠ｆ潗鏂欙紙绾搞€佺敓鐗╁鏂欙級纰宠冻杩瑰彲鑳芥洿楂樸€傚洖搴旓細鍋氱敓鍛藉懆鏈熸瘮杈冿紝涓旀斂绛栧厑璁稿鍖荤枟绛夊満鏅渚嬪銆?,
              annotations: [anno('閫昏緫閾剧 2 姝ユ渶闇€瑕佹暟鎹敮鎾戯紝璧涘墠鏌ヤ竴鏉″叿浣撴祦鍩熸暟鎹€?, '12-07 09:32')]
            },
            {
              id: 'a_plastic_opp', side: 'OPP', slot: 'LO', title: '绂佺敤鎴愭湰杞珌缁欎綆鏀跺叆缇や綋',
              claim: '涓€娆℃€у鏂欏粔浠蜂笖鍗敓锛屽叏闈㈢鐢ㄤ細鎶珮鍖呰鎴愭湰锛屾渶缁堢敱娑堣垂鑰呬笌灏忓晢鎴锋壙鎷呫€?,
              logic: ['鏇夸唬鍖呰鏉愭枡鍗曚綅鎴愭湰鏇撮珮', '灏忓晢鎴蜂笌浣庢敹鍏ユ秷璐硅€呬环鏍煎脊鎬ф洿澶?, '鎴愭湰涓婂崌 鈫?鐢熸椿璐熸媴鍔犻噸銆佸崼鐢熸爣鍑嗕笅闄?, '搴旀敼鐢ㄦ娂閲戣繑杩樹笌鍥炴敹婵€鍔辫€岄潪绂佺敤'],
              evidence: '',
              rebuttal: '棰勫垽 GOV锛氬彲鐢ㄨˉ璐寸紦鍐层€傚洖搴旓細琛ヨ创鐨勮储鏀挎垚鏈笌鎵ц闅惧害鍚屾牱闇€瑕佽璁″叆銆?,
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
              id: 'a_nuclear_gov', side: 'GOV', slot: 'PM', title: '鏍哥數鎻愪緵绋冲畾鐨勫熀鑽风數鍔?,
              claim: '椋庡厜鍑哄姏闂存瓏鎬у己锛屾牳鐢靛彲鍏ㄥぉ鍊欑ǔ瀹氫緵鐢碉紝鏄彲鍐嶇敓鑳芥簮缁勫悎鐨勫繀瑕佽ˉ鍏呫€?,
              logic: ['浣庣⒊杞瀷闇€瑕佹寔缁ǔ瀹氱殑鐢靛姏渚涚粰', '椋庡厜渚濊禆澶╂皵锛屽瓨鍦ㄦ棩鍐呬笌瀛ｈ妭娉㈠姩', '鍌ㄨ兘鎴愭湰涓庤妯＄洰鍓嶉毦浠ュ畬鍏ㄨˉ瓒虫尝鍔?, '鏍哥數鎻愪緵浣庣⒊鍩鸿嵎 鈫?鎻愰珮鐢电綉鍙潬鎬?],
              evidence: '', rebuttal: '', annotations: []
            }
          ]
        }
      ]
    },
    {
      id: 'c_edu', name: '鏁欒偛涓庡鏈?, description: '璇勪及鏂瑰紡銆佽绋嬭璁°€佹暀鑲插叕骞?,
      motions: [
        {
          id: 'm_grades', title: 'This House would abolish letter grades in universities', tag: 'Education',
          context: '瀹氫箟锛氬彇娑堝瓧姣嶇瓑绾э紝鏀逛负閫氳繃/涓嶉€氳繃涓庤缁嗕功闈㈠弽棣堛€?,
          annotations: [],
          arguments: [
            {
              id: 'a_grades_gov', side: 'GOV', slot: 'PM', title: '瀛楁瘝绛夌骇鎸ゅ帇娣卞害瀛︿範',
              claim: '绛夌骇瀵煎悜浣垮鐢熻拷姹傚垎鏁版渶澶у寲鑰岄潪鐞嗚В锛屽噺灏戞帰绱㈡€у涔犱笌鍙嶉璐ㄩ噺銆?,
              logic: ['绛夌骇鏄█缂轰笖楂樺彲瑙佸害鐨勫閮ㄦ縺鍔?, '瀛︾敓鎹浼樺寲鎶曞叆锛屼紭鍏堥€夋嫨鏄撳緱鍒嗕换鍔?, '鎺㈢储涓庤瘯閿欒鍥為伩 鈫?娣卞害瀛︿範鍙楁崯', '鍙栨秷绛夌骇銆佸己鍖栧弽棣堝彲閲嶅缓瀛︿範鍔ㄦ満'],
              evidence: '', rebuttal: '棰勫垽 OPP锛氶泧涓婚渶瑕佺瓫閫変俊鍙枫€傚洖搴旓細鍙敤浣滃搧闆嗕笌鏍囧噯鍖栬兘鍔涙祴璇勬浛浠ｃ€?, annotations: []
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
  return {
    version: 1,
    collapsed: safeArr(d.collapsed),
    categories: safeArr(d.categories).map(c => ({
      id: c.id || uid('c'), name: c.name || '鏈懡鍚嶅垎绫?, description: c.description || '',
      motions: safeArr(c.motions).map(m => ({
        id: m.id || uid('m'), title: m.title || '鏈懡鍚嶈京棰?, tag: m.tag || '', context: m.context || '',
        annotations: safeArr(m.annotations).map(n => ({ id: n.id || uid('n'), text: n.text || '', createdAt: n.createdAt || '' })),
        arguments: safeArr(m.arguments).map(a => ({
          id: a.id || uid('a'), side: a.side || 'GOV', slot: a.slot || '鈥?, title: a.title || '鏈懡鍚嶈鐐?,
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
  } catch (e) { /* 棣栨浣跨敤鎴栧瓨鍌ㄤ笉鍙敤 */ }
  return clone(SEED);
}

function save() {
  if (ui.readonly) return;
  const status = el('saveStatus');
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    status.classList.remove('warn');
    status.innerHTML = `<span class="dot"></span>宸蹭繚瀛?路 ${stamp().slice(-5)}`;
  } catch (e) {
    status.classList.add('warn');
    status.innerHTML = '<span class="dot"></span>鑷姩淇濆瓨涓嶅彲鐢紝璇峰鍑哄浠?;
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
  return `<button class="icon-btn" data-act="toggle" data-id="${esc(id)}" title="${collapsed ? '灞曞紑' : '鎶樺彔'}">${collapsed ? '鈻? : '鈻?}</button>`;
}

function annotationsHtml(owner, kind) {
  const list = owner.annotations || [];
  const composing = ui.noteComposer === kind + ':' + owner.id;
  return `
    <div class="annotations">
      <div class="anno-head">
        <span class="anno-label">鎵规敞 路 ${list.length}</span>
        <button class="link-btn" data-act="add-note" data-kind="${kind}" data-id="${esc(owner.id)}">锛?娣诲姞鎵规敞</button>
      </div>
      ${list.length ? `<div class="anno-list">${list.map(n => `
        <div class="anno-item">
          <span class="anno-time">${esc(n.createdAt)}</span>
          <span class="anno-text">${hl(n.text)}</span>
          <button class="icon-btn danger" data-act="del-note" data-kind="${kind}" data-id="${esc(owner.id)}" data-note="${esc(n.id)}" title="鍒犻櫎鎵规敞">脳</button>
        </div>`).join('')}</div>` : ''}
      ${composing ? `<div class="note-composer">
        <textarea id="noteInput" placeholder="鍐欎笅鎵规敞锛氶€昏緫閾剧殑闂銆佸彲鑳界殑鏀诲嚮鐐广€侀渶瑕佽ˉ鐨勬暟鎹€?></textarea>
        <div class="note-actions">
          <button class="btn btn-primary btn-sm" data-act="note-save" data-kind="${kind}" data-id="${esc(owner.id)}">淇濆瓨鎵规敞</button>
          <button class="btn btn-ghost btn-sm" data-act="note-cancel">鍙栨秷</button>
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
          ${a.slot && a.slot !== '鈥? ? `<span class="slot-badge">${esc(a.slot)}</span>` : ''}
          <h4 class="arg-title">${hl(a.title)}</h4>
        </div>
        <div class="card-actions">
          <button class="icon-btn" data-act="move-arg" data-cat="${esc(catId)}" data-motion="${esc(motionId)}" data-id="${esc(a.id)}" data-dir="-1" title="涓婄Щ" ${index === 0 ? 'disabled' : ''}>鈫?/button>
          <button class="icon-btn" data-act="move-arg" data-cat="${esc(catId)}" data-motion="${esc(motionId)}" data-id="${esc(a.id)}" data-dir="1" title="涓嬬Щ" ${index === total - 1 ? 'disabled' : ''}>鈫?/button>
          <button class="icon-btn" data-act="dup-arg" data-cat="${esc(catId)}" data-motion="${esc(motionId)}" data-id="${esc(a.id)}" title="澶嶅埗璁虹偣">猝?/button>
          <button class="icon-btn" data-act="edit-arg" data-cat="${esc(catId)}" data-motion="${esc(motionId)}" data-id="${esc(a.id)}" title="缂栬緫璁虹偣">鉁?/button>
          <button class="icon-btn danger" data-act="del-arg" data-cat="${esc(catId)}" data-motion="${esc(motionId)}" data-id="${esc(a.id)}" title="鍒犻櫎璁虹偣">脳</button>
        </div>
      </div>
      <div class="arg-body">
        ${a.claim ? `<div class="row"><div class="row-label">鏍稿績涓诲紶</div><div class="row-text">${hl(a.claim)}</div></div>` : ''}
        ${logic.length ? `<div class="row"><div class="row-label">閫昏緫閾?/div><div class="row-text"><div class="logic-chain">${logic.map((s, i) => `${i ? '<span class="logic-arrow">鈫?/span>' : ''}<span class="logic-step">${hl(s)}</span>`).join('')}</div></div></div>` : ''}
        ${a.evidence ? `<div class="row"><div class="row-label">璇佹嵁</div><div class="row-text">${hl(a.evidence)}</div></div>` : ''}
        ${a.rebuttal ? `<div class="row"><div class="row-label">鏀婚槻</div><div class="row-text">${hl(a.rebuttal)}</div></div>` : ''}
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
          <button class="btn btn-ghost btn-sm" data-act="add-arg" data-cat="${esc(catId)}" data-motion="${esc(m.id)}">锛?璁虹偣</button>
          <button class="icon-btn" data-act="edit-motion" data-cat="${esc(catId)}" data-motion="${esc(m.id)}" title="缂栬緫杈╅">鉁?/button>
          <button class="icon-btn danger" data-act="del-motion" data-cat="${esc(catId)}" data-motion="${esc(m.id)}" title="鍒犻櫎杈╅">脳</button>
        </div>
      </div>
      <div class="motion-body" ${collapsed ? 'hidden' : ''}>
        ${m.context ? `<div class="motion-context">${hl(m.context)}</div>` : ''}
        ${annotationsHtml(m, 'motion')}
        ${args.length ? `<div class="arguments">${args.map((a, i) => argumentHtml(a, catId, m.id, i, args.length)).join('')}</div>`
          : `<div class="no-result" style="text-align:left;padding:14px 0">杩樻病鏈夎鐐癸紝鐐瑰嚮銆岋紜 璁虹偣銆嶅紑濮嬭褰曘€?/div>`}
        <div class="add-bar"><button class="add-btn" data-act="add-arg" data-cat="${esc(catId)}" data-motion="${esc(m.id)}">锛?娣诲姞璁虹偣</button></div>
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
          <div class="category-kicker">Category 路 ${c.motions.length} motions / ${count} arguments</div>
          <h2 class="category-title">${hl(c.name)}</h2>
          ${c.description ? `<p class="category-desc">${hl(c.description)}</p>` : ''}
        </div>
        <div class="head-actions">
          <button class="icon-btn" data-act="move-cat" data-id="${esc(c.id)}" data-dir="-1" title="涓婄Щ鍒嗙被">鈫?/button>
          <button class="icon-btn" data-act="move-cat" data-id="${esc(c.id)}" data-dir="1" title="涓嬬Щ鍒嗙被">鈫?/button>
          ${toggleBtn(c.id, collapsed)}
          <button class="btn btn-ghost btn-sm" data-act="add-motion" data-cat="${esc(c.id)}">锛?杈╅</button>
          <button class="icon-btn" data-act="edit-cat" data-cat="${esc(c.id)}" title="缂栬緫鍒嗙被">鉁?/button>
          <button class="icon-btn danger" data-act="del-cat" data-cat="${esc(c.id)}" title="鍒犻櫎鍒嗙被">脳</button>
        </div>
      </div>
      <div class="category-body" ${collapsed ? 'hidden' : ''}>
        ${c.motions.length ? c.motions.map(m => motionHtml(m, c.id)).join('')
          : `<div class="no-result" style="text-align:left;padding:16px">杩欎釜鍒嗙被杩樻病鏈夎京棰橈紝鐐瑰嚮銆岋紜 杈╅銆嶅紑濮嬫坊鍔犮€?/div>`}
        <div class="add-bar"><button class="add-btn" data-act="add-motion" data-cat="${esc(c.id)}">锛?娣诲姞杈╅</button></div>
      </div>
    </section>`;
}

function renderToc(data) {
  const toc = el('toc');
  let n = 0;
  if (!data.length) {
    toc.innerHTML = `<div class="toc-empty">${ui.query ? '娌℃湁鍖归厤鐨勬潯鐩? : '杩樻病鏈夊唴瀹癸紝鍏堟柊寤轰竴涓垎绫诲惂'}</div>`;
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
  el('tocCount').textContent = n ? `${n} 涓潯鐩甡 : '';
}

function renderContent(data) {
  const content = el('content');
  if (!state.categories.length) {
    content.innerHTML = `<div class="empty-state">
      <div class="big">鈼?/div><h2>寮€濮嬪缓绔嬩綘鐨?Casefile</h2>
      <p>鍏堝垱寤轰竴涓垎绫伙紙渚嬪銆岀幆澧冦€嶃€屾暀鑲层€嶃€屽浗闄呭叧绯汇€嶏級锛屽啀娣诲姞杈╅涓庤鐐广€?/p>
      <button class="btn btn-primary" data-act="new-cat">锛?鏂板缓绗竴涓垎绫?/button>
    </div>`;
  } else if (!data.length) {
    content.innerHTML = `<div class="empty-state"><div class="big">鈱?/div><h2>娌℃湁鎵惧埌鐩稿叧鍐呭</h2><p>璇曡瘯鏇寸煭鐨勫叧閿瘝锛屾垨娓呯┖鎼滅储妗嗐€?/p></div>`;
  } else {
    content.innerHTML = data.map(categoryHtml).join('');
  }
}

function render() {
  const y = window.scrollY;
  const data = filtered();
  renderToc(data);
  renderContent(data);
  const total = state.categories.reduce((n, c) => n + c.motions.length + c.motions.reduce((k, m) => k + (m.arguments || []).length, 0), 0);
  el('pageSub').textContent = ui.query
    ? `鎼滅储銆?{ui.query.trim()}銆嵚?鏄剧ず ${data.length} 涓垎绫籤
    : `${state.categories.length} 涓垎绫?路 ${total} 鏉¤褰?路 ${ui.readonly ? '鍏紑蹇収锛屼粎渚涙祻瑙? : '鐐瑰嚮宸︿晶鐩綍鍙烦杞?}`;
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
  return `<div class="step-row"><span class="step-num">鈥?/span><input class="step-input" type="text" value="${esc(value)}" placeholder="渚嬪锛氭斂绛栭檷浣庝緵缁?><button type="button" class="icon-btn danger step-del" title="鍒犻櫎杩欎竴姝?>脳</button></div>`;
}

function openEditor(cfg) {
  ui.submit = cfg.onSubmit;
  el('modalTitle').textContent = cfg.title;
  let html = '';
  if (cfg.type === 'category') {
    html = field('鍒嗙被鍚嶇О *', 'name', cfg.data.name, { placeholder: '渚嬪锛氱幆澧冩斂绛? }) +
      field('鎻忚堪', 'description', cfg.data.description, { textarea: true, placeholder: '杩欎釜鍒嗙被娑电洊鍝簺绫诲瀷鐨勮京棰樷€? });
  } else if (cfg.type === 'motion') {
    html = field('杈╅ *', 'title', cfg.data.title, { placeholder: 'This House believes that鈥? }) +
      field('鏍囩', 'tag', cfg.data.tag, { placeholder: '渚嬪锛欴omestic Policy / Economy' }) +
      field('鑳屾櫙涓庡畾涔?, 'context', cfg.data.context, { textarea: true, placeholder: '瀹氫箟銆佽寖鍥淬€佸巻鍙茶儗鏅€? });
  } else {
    const side = String(cfg.data.side || 'GOV').toUpperCase();
    html = `<div class="field-row">
        <div class="field"><label>绔嬪満</label><select name="side">
          <option value="GOV" ${side !== 'OPP' ? 'selected' : ''}>GOV / 姝ｆ柟</option>
          <option value="OPP" ${side === 'OPP' ? 'selected' : ''}>OPP / 鍙嶆柟</option>
        </select></div>
        <div class="field"><label>璁腑</label><select name="slot">
          ${SLOTS.map(s => `<option value="${s}" ${s === (cfg.data.slot || '鈥?) ? 'selected' : ''}>${s}</option>`).join('')}
        </select></div>
      </div>` +
      field('璁虹偣鏍囬 *', 'title', cfg.data.title, { placeholder: '涓€鍙ヨ瘽姒傛嫭杩欎釜璁虹偣' }) +
      field('鏍稿績涓诲紶', 'claim', cfg.data.claim, { textarea: true, placeholder: '杩欎釜璁虹偣鍒板簳鍦ㄨ浠€涔堬紵' }) +
      `<div class="field"><label>閫昏緫閾?<span class="hint">鎸夐『搴忓～鍐欙紝灞曠ず涓?A 鈫?B 鈫?C</span></label>
        <div class="logic-steps" id="logicSteps">${(cfg.data.logic && cfg.data.logic.length ? cfg.data.logic : ['']).map(stepRow).join('')}</div>
        <button type="button" class="btn btn-ghost btn-sm" id="addStepBtn">锛?娣诲姞涓€姝?/button>
      </div>` +
      field('璇佹嵁 / 鏁版嵁', 'evidence', cfg.data.evidence, { textarea: true, placeholder: '鎶ュ憡銆佹暟瀛椼€佹渚嬧€? }) +
      field('鏀婚槻棰勫垽', 'rebuttal', cfg.data.rebuttal, { textarea: true, placeholder: '瀵规柟鍙兘鎬庝箞鎵擄紵浣犲浣曞洖搴旓紵' });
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
    logic, evidence: get('evidence'), rebuttal: get('rebuttal') };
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

  if (act === 'new-cat' || act === 'addCategoryBtn') { openEditor({ type: 'category', title: '鏂板缓鍒嗙被', data: {}, onSubmit: d => { state.categories.push({ id: uid('c'), name: d.name, description: d.description, motions: [] }); commit('鍒嗙被宸插垱寤?); } }); return; }

  switch (act) {
    case 'move-cat': move(state.categories, id, Number(btn.dataset.dir)); commit(); break;

    case 'toggle':
      state.collapsed = state.collapsed.includes(id) ? state.collapsed.filter(x => x !== id) : [...state.collapsed, id];
      commit(); break;

    case 'edit-cat':
      openEditor({ type: 'category', title: '缂栬緫鍒嗙被', data: cat, onSubmit: d => { Object.assign(cat, { name: d.name, description: d.description }); commit('鍒嗙被宸叉洿鏂?); } }); break;
    case 'del-cat':
      if (confirm(`纭畾鍒犻櫎鍒嗙被銆?{cat.name}銆嶅強鍏跺叏閮ㄨ京棰樺拰璁虹偣鍚楋紵姝ゆ搷浣滄棤娉曟挙閿€銆俙)) {
        state.categories = state.categories.filter(c => c.id !== catId); commit('鍒嗙被宸插垹闄?);
      } break;

    case 'add-motion':
      openEditor({ type: 'motion', title: '鏂板缓杈╅', data: {}, onSubmit: d => {
        cat.motions.push({ id: uid('m'), title: d.title, tag: d.tag, context: d.context, annotations: [], arguments: [] });
        state.collapsed = state.collapsed.filter(x => x !== catId); commit('杈╅宸叉坊鍔?);
      } }); break;
    case 'edit-motion':
      openEditor({ type: 'motion', title: '缂栬緫杈╅', data: motion, onSubmit: d => { Object.assign(motion, { title: d.title, tag: d.tag, context: d.context }); commit('杈╅宸叉洿鏂?); } }); break;
    case 'del-motion':
      if (confirm(`纭畾鍒犻櫎杈╅銆?{motion.title}銆嶅強鍏跺叏閮ㄨ鐐瑰悧锛焋)) {
        cat.motions = cat.motions.filter(m => m.id !== motionId); commit('杈╅宸插垹闄?);
      } break;

    case 'add-arg':
      openEditor({ type: 'argument', title: '鏂板缓璁虹偣', data: {}, onSubmit: d => {
        motion.arguments.push({ id: uid('a'), side: d.side, slot: d.slot, title: d.title, claim: d.claim,
          logic: d.logic, evidence: d.evidence, rebuttal: d.rebuttal, annotations: [] });
        state.collapsed = state.collapsed.filter(x => x !== catId && x !== motionId); commit('璁虹偣宸叉坊鍔?);
      } }); break;
    case 'edit-arg':
      openEditor({ type: 'argument', title: '缂栬緫璁虹偣', data: arg, onSubmit: d => {
        Object.assign(arg, { side: d.side, slot: d.slot, title: d.title, claim: d.claim,
          logic: d.logic, evidence: d.evidence, rebuttal: d.rebuttal }); commit('璁虹偣宸叉洿鏂?);
      } }); break;
    case 'dup-arg':
      motion.arguments.push({ ...clone(arg), id: uid('a'), title: arg.title + '锛堝壇鏈級',
        annotations: clone(arg.annotations || []).map(n => ({ ...n, id: uid('n') })) });
      commit('璁虹偣宸插鍒?); break;
    case 'del-arg':
      if (confirm(`纭畾鍒犻櫎璁虹偣銆?{arg.title}銆嶅悧锛焋)) {
        motion.arguments = motion.arguments.filter(a => a.id !== id); commit('璁虹偣宸插垹闄?);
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
      if (!text) { toast('鎵规敞鍐呭涓嶈兘涓虹┖'); break; }
      owner.annotations.push(anno(text));
      ui.noteComposer = null; commit('鎵规敞宸叉坊鍔?); break;
    }
    case 'del-note': {
      const owner = findOwner(btn.dataset.kind, id);
      owner.annotations = owner.annotations.filter(n => n.id !== btn.dataset.note);
      commit('鎵规敞宸插垹闄?); break;
    }
  }
});

el('addCategoryBtn').addEventListener('click', () => {
  openEditor({ type: 'category', title: '鏂板缓鍒嗙被', data: {}, onSubmit: d => {
    state.categories.push({ id: uid('c'), name: d.name, description: d.description, motions: [] }); commit('鍒嗙被宸插垱寤?);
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

el('modalForm').addEventListener('submit', e => {
  e.preventDefault();
  if (!ui.submit) return;
  const d = collectEditor();
  const required = d.name || d.title;
  if (!required) {
    el('formError').textContent = '璇峰～鍐欏甫 * 鐨勫繀濉」';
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
  toast('澶囦唤鏂囦欢宸插鍑?);
});

el('importBtn').addEventListener('click', () => el('importFile').click());
el('importFile').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (!parsed || !Array.isArray(parsed.categories)) throw new Error('鏍煎紡涓嶆纭?);
      if (!confirm('瀵煎叆灏嗘浛鎹㈠綋鍓嶅叏閮ㄥ唴瀹广€傚缓璁厛瀵煎嚭澶囦唤銆傜‘瀹氱户缁悧锛?)) return;
      state = normalize(parsed);
      ui.query = ''; el('searchInput').value = ''; ui.noteComposer = null;
      commit('澶囦唤宸插鍏?);
    } catch (err) { toast('瀵煎叆澶辫触锛氫笉鏄湁鏁堢殑 Casefile 澶囦唤'); }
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
  toast('宸茬敓鎴?data.json锛屾浛鎹㈤」鐩腑鐨勫悓鍚嶆枃浠跺苟閲嶆柊閮ㄧ讲鍗冲彲鏇存柊鍏紑鍐呭');
});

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
          el('pageFooter').textContent = '鍏紑蹇収 路 鍐呭鐢辩淮鎶よ€呮洿鏂?;
        }
      }
    } catch (e) { /* 娌℃湁鏁版嵁鏂囦欢鏃朵娇鐢ㄦ湰鍦扮紪杈戞ā寮?*/ }
  }
  render();
  save();
}

boot();
