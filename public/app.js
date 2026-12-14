import {
  DPL_LIST,
  KELAS_LABELS,
  SD_SUBJECTS,
  getFaseByKelas,
  getTopicsForSubjectAndClass,
  matchElementCP,
  buildModulePlan,
} from './data/sd-curriculum-map.js?v=20261214b';

const $ = (id) => document.getElementById(id);

const state = {
  cpPayload: null,
  topics: [],
  activeTopic: null,
  dpl: [1, 2, 3, 5],
  langkahPertemuan: [],
};

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function populateSubjectOptions() {
  const kelas = Number($('inKelas').value);
  const select = $('inMapel');
  const prev = select.value || 'pendidikan-pancasila';
  const available = SD_SUBJECTS.filter((s) => kelas >= s.minKelas);
  select.innerHTML = available
    .map((s) => `<option value="${s.slug}">${escapeHtml(s.label)}</option>`)
    .join('');
  select.value = available.some((s) => s.slug === prev) ? prev : available[0].slug;
}

function renderDplCheckboxes() {
  $('dplCheckboxes').innerHTML = DPL_LIST.map((d) => {
    const checked = state.dpl.includes(d.id) ? 'checked' : '';
    return `<label class="dpl-item">
      <input type="checkbox" data-dpl="${d.id}" ${checked} />
      <span>${escapeHtml(d.label)}</span>
    </label>`;
  }).join('');

  $('dplCheckboxes').querySelectorAll('input[type="checkbox"]').forEach((cb) => {
    cb.addEventListener('change', () => {
      const id = Number(cb.dataset.dpl);
      if (cb.checked && !state.dpl.includes(id)) state.dpl.push(id);
      if (!cb.checked) state.dpl = state.dpl.filter((x) => x !== id);
      state.dpl.sort((a, b) => a - b);
      renderPrintSheet();
    });
  });
}

function renderStepsEditor() {
  $('stepsEditor').innerHTML = state.langkahPertemuan
    .map((p, idx) => `
      <div class="step-edit-box">
        <h3>Pertemuan ${p.pertemuanKe} (${escapeHtml(p.alokasi)})</h3>
        <label>Fokus TP
          <input type="text" data-step="${idx}" data-field="fokusTp" value="${escapeHtml(p.fokusTp)}" />
        </label>
        <label>Kegiatan Awal
          <textarea rows="2" data-step="${idx}" data-field="awal">${escapeHtml(p.awal)}</textarea>
        </label>
        <label>Memahami (Berkesadaran &amp; Bermakna)
          <textarea rows="2" data-step="${idx}" data-field="memahami">${escapeHtml(p.memahami)}</textarea>
        </label>
        <label>Mengaplikasi (Bermakna &amp; Menggembirakan)
          <textarea rows="2" data-step="${idx}" data-field="mengaplikasi">${escapeHtml(p.mengaplikasi)}</textarea>
        </label>
        <label>Merefleksi (Berkesadaran)
          <textarea rows="2" data-step="${idx}" data-field="merefleksi">${escapeHtml(p.merefleksi)}</textarea>
        </label>
        <label>Kegiatan Penutup
          <textarea rows="2" data-step="${idx}" data-field="penutup">${escapeHtml(p.penutup)}</textarea>
        </label>
      </div>
    `)
    .join('');

  $('stepsEditor').querySelectorAll('input, textarea').forEach((el) => {
    el.addEventListener('input', () => {
      const idx = Number(el.dataset.step);
      const field = el.dataset.field;
      if (state.langkahPertemuan[idx]) {
        state.langkahPertemuan[idx][field] = el.value;
        renderPrintSheet();
      }
    });
  });
}

let staticCachePromise = null;
let liveBooksPromise = null;

function romanClass(kelas) {
  return ['I', 'II', 'III', 'IV', 'V', 'VI'][Number(kelas) - 1] || '';
}

async function fetchStaticKemendikdasmen(slug, fase, kelas, label) {
  if (!staticCachePromise) {
    staticCachePromise = fetch('./data/kemendikdasmen-cache.json').then((r) => {
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return r.json();
    });
  }
  const cache = await staticCachePromise;
  const subjCache = cache.subjects?.[slug];
  const phaseData = subjCache?.phases?.[fase];
  if (!phaseData) throw new Error('Data CP tidak ditemukan');

  // Ambil katalog buku SIBI live langsung dari Kemendikdasmen (CORS *) dengan fallback cache
  let books = cache.sibiBooks || [];
  let liveBookOk = false;
  try {
    if (!liveBooksPromise) {
      liveBooksPromise = fetch('https://api.buku.cloudapp.web.id/katalog/books').then((r) => r.json());
    }
    const allBooks = await liveBooksPromise;
    if (Array.isArray(allBooks)) {
      books = allBooks.filter((b) => b.jenis_buku === 'kurmer' && (b.jenjang || '').includes('SD'));
      liveBookOk = true;
    }
  } catch {
    // Gunakan cache SIBI
  }

  const rom = romanClass(kelas);
  const cleanKey = (label || '').toLowerCase().replace(/\s*\([^)]*\)/g, '').trim();
  const matchedBooks = books.filter((b) => {
    const j = (b.judul || '').toLowerCase();
    const hasGrade = new RegExp(`kelas\\s+(${rom}|${kelas})\\b`, 'i').test(b.judul || '');
    const hasSubj =
      !cleanKey ||
      j.includes(cleanKey) ||
      (cleanKey.includes('ipas') && j.includes('alam dan sosial')) ||
      (cleanKey.includes('koding') && j.includes('koding'));
    return hasGrade && hasSubj && !j.includes('buku audio');
  });

  return {
    cpData: {
      source: liveBookOk ? 'github-pages-live' : 'cache',
      fetchedAt: cache.syncedAt,
      subject: subjCache.label,
      fase: fase.toUpperCase(),
      generalInfo: phaseData.generalInfo || '',
      elements: phaseData.elements || [],
      pdfList: phaseData.pdfList || [],
    },
    bukuData: { books: matchedBooks },
  };
}

async function fetchKemendikdasmenData() {
  const kelas = Number($('inKelas').value);
  const fase = getFaseByKelas(kelas);
  const slug = $('inMapel').value;
  const subjObj = SD_SUBJECTS.find((s) => s.slug === slug);
  $('inFase').value = fase;

  const badge = $('syncBadge');
  badge.className = 'badge badge-loading';
  badge.textContent = 'Mengambil data Kemendikdasmen...';

  try {
    let cpData, bukuData;
    try {
      const [cpRes, bukuRes] = await Promise.all([
        fetch(`./api/kemendikdasmen/cp?subject=${encodeURIComponent(slug)}&fase=${fase.toLowerCase()}`),
        fetch(`./api/kemendikdasmen/buku?kelas=${kelas}&subject=${encodeURIComponent(subjObj?.label || '')}`),
      ]);
      if (!cpRes.ok || !bukuRes.ok) throw new Error('Mode statis');
      const ct = cpRes.headers.get('content-type') || '';
      if (!ct.includes('application/json')) throw new Error('Mode statis');
      cpData = await cpRes.json();
      bukuData = await bukuRes.json();
    } catch {
      const staticRes = await fetchStaticKemendikdasmen(slug, fase.toLowerCase(), kelas, subjObj?.label);
      cpData = staticRes.cpData;
      bukuData = staticRes.bukuData;
    }

    state.cpPayload = cpData;

    if (cpData.source === 'live') {
      badge.className = 'badge badge-live';
      badge.textContent = `Tersinkron Live: Kemendikdasmen (Fase ${fase})`;
    } else if (cpData.source === 'github-pages-live') {
      badge.className = 'badge badge-live';
      badge.textContent = `Kemendikdasmen Sync + SIBI Live (Fase ${fase})`;
    } else {
      badge.className = 'badge badge-cache';
      badge.textContent = `Mode Cache Resmi Kemendikdasmen (Fase ${fase})`;
    }
    $('sourceLink').href = `https://guru.kemendikdasmen.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/mata-pelajaran/fase?level=SD-SMA&subject=${encodeURIComponent(subjObj?.label || '')}&phase=${fase}&label=${encodeURIComponent(subjObj?.label || '')}`;

    const books = bukuData.books || [];
    if (books.length) {
      $('sibiBox').innerHTML = `<strong>Buku Teks Resmi SIBI Kemendikdasmen:</strong><br/>` +
        books.slice(0, 2).map((b) => `• ${escapeHtml(b.judul)}`).join('<br/>');
    } else {
      $('sibiBox').textContent = `Referensi SIBI: Kurikulum Merdeka Jenjang SD/MI Kelas ${KELAS_LABELS[kelas]}`;
    }

    populateTopics();
  } catch (err) {
    badge.className = 'badge badge-cache';
    badge.textContent = `Gagal terhubung (${err.message})`;
  }
}

function populateTopics() {
  const kelas = Number($('inKelas').value);
  const slug = $('inMapel').value;
  const elements = state.cpPayload?.elements || [];
  state.topics = getTopicsForSubjectAndClass(slug, kelas, elements);

  const select = $('inMateriSelect');
  select.innerHTML = state.topics
    .map((t) => `<option value="${t.id}">[Sem ${t.semester}] ${escapeHtml(t.bab)}: ${escapeHtml(t.judul)}</option>`)
    .join('');

  // Prioritaskan materi sesuai semester yang dipilih
  const sem = Number($('inSemester').value);
  const matchSem = state.topics.find((t) => t.semester === sem) || state.topics[0];
  if (matchSem) {
    select.value = matchSem.id;
    applySelectedTopic(matchSem);
  }
}

function applySelectedTopic(topic) {
  state.activeTopic = topic;
  const kelas = Number($('inKelas').value);
  const slug = $('inMapel').value;
  const subjObj = SD_SUBJECTS.find((s) => s.slug === slug);

  if (topic.semester) $('inSemester').value = String(topic.semester);
  $('inMateriText').value = topic.judul;
  $('inJp').value = topic.jp;
  $('inPertemuan').value = topic.pertemuan;

  const cpText = matchElementCP(topic, state.cpPayload);
  $('inCp').value = cpText;

  regeneratePlanFromCpAndTp(subjObj?.label || slug, slug, kelas, topic, cpText);
}

function regeneratePlanFromCpAndTp(subjectLabel, subjectSlug, kelas, topic, cpText, customAtpText = null) {
  const semester = Number($('inSemester').value);
  const jp = Number($('inJp').value) || 6;
  const pertemuan = Number($('inPertemuan').value) || 3;
  const judul = $('inMateriText').value.trim() || topic?.judul || 'Materi Pokok';

  const customAtp = customAtpText
    ? customAtpText.split('\n').map((s) => s.replace(/^\d+\.\s*/, '').trim()).filter(Boolean)
    : null;

  const mergedTopic = {
    ...(topic || {}),
    judul,
    jp,
    pertemuan,
    atp: customAtp?.length ? customAtp : topic?.atp || [],
  };

  const plan = buildModulePlan({
    subjectSlug,
    subjectLabel,
    kelas,
    semester,
    topic: mergedTopic,
    cpText,
  });

  state.dpl = [...plan.dpl];
  renderDplCheckboxes();
  $('inLintas').value = plan.lintasDisiplin;
  if (!customAtpText) $('inAtp').value = plan.atp.join('\n');
  $('inPedagogis').value = plan.pedagogis;
  $('inKemitraan').value = plan.kemitraan;
  $('inLingkungan').value = plan.lingkungan;
  $('inDigital').value = plan.digital;
  $('inAsesmenAwal').value = plan.asesmen.awal;
  $('inAsesmenProses').value = plan.asesmen.proses;
  $('inAsesmenAkhir').value = plan.asesmen.akhir;

  state.langkahPertemuan = plan.langkahPertemuan;
  renderStepsEditor();
  renderPrintSheet();
}

function syncDocTitleControl(shouldFocus = false) {
  const isCustom = $('inDocTitleSelect').value === 'custom';
  $('wrapDocTitleCustom').classList.toggle('hidden', !isCustom);
  if (isCustom && shouldFocus && !$('inDocTitleCustom').value.trim()) {
    $('inDocTitleCustom').focus();
  }
}

function getDocTitle() {
  const sel = $('inDocTitleSelect').value;
  if (sel === 'custom') {
    return $('inDocTitleCustom').value.trim() || 'MODUL AJAR';
  }
  return sel;
}

function renderPrintSheet() {
  const docTitle = getDocTitle();
  const sekolah = $('inSekolah').value;
  const guru = $('inGuru').value;
  const nipGuru = $('inNipGuru').value;
  const kepsek = $('inKepsek').value;
  const nipKepsek = $('inNipKepsek').value;
  const tempatTanggal = $('inTempatTanggal').value;
  const showSign = $('inShowSign').checked;
  const kelas = Number($('inKelas').value);
  const semester = $('inSemester').value;
  const semesterLabel = semester === '1' ? '1 (Ganjil)' : '2 (Genap)';
  const fase = $('inFase').value;
  const slug = $('inMapel').value;
  const pelajaran = SD_SUBJECTS.find((s) => s.slug === slug)?.label || slug;
  const jp = Number($('inJp').value) || 6;
  const pertemuan = Number($('inPertemuan').value) || 3;
  const materi = $('inMateriText').value;

  const romanKelas = (KELAS_LABELS[kelas] || '').split(' ')[0];
  document.title = `${docTitle} - ${pelajaran} Kelas ${romanKelas}`;
  const atpItems = $('inAtp').value
    .split('\n')
    .map((s) => s.replace(/^\d+\.\s*/, '').trim())
    .filter(Boolean);

  const dplRows = DPL_LIST.map((d) => {
    const icon = state.dpl.includes(d.id) ? '&#9745;' : '&#9744;';
    return `<li>${icon} ${escapeHtml(d.label)}</li>`;
  }).join('');

  const pertemuanRows = state.langkahPertemuan
    .map((p) => `
      <tr class="avoid-break">
        <td class="label-col">
          <strong>Pertemuan ${p.pertemuanKe}</strong><br/>
          <span>(${escapeHtml(p.alokasi)})</span>
          <div class="step-tp-note"><em>Fokus TP:</em><br/>${escapeHtml(p.fokusTp)}</div>
        </td>
        <td class="step-block">
          <p><strong>Kegiatan Awal:</strong> ${escapeHtml(p.awal)}</p>
          <p><strong>Memahami:</strong> ${escapeHtml(p.memahami)}</p>
          <p><strong>Mengaplikasi:</strong> ${escapeHtml(p.mengaplikasi)}</p>
          <p><strong>Merefleksi:</strong> ${escapeHtml(p.merefleksi)}</p>
          <p><strong>Kegiatan Penutup:</strong> ${escapeHtml(p.penutup)}</p>
        </td>
      </tr>
    `)
    .join('');

  $('printSheet').innerHTML = `
    <h1 class="doc-title">${escapeHtml(docTitle)}</h1>

    <table class="meta-table">
      <tr><td class="meta-label">Sekolah</td><td class="meta-colon">:</td><td>${escapeHtml(sekolah)}</td></tr>
      <tr><td class="meta-label">Guru</td><td class="meta-colon">:</td><td>${escapeHtml(guru)}</td></tr>
      <tr><td class="meta-label">Pelajaran</td><td class="meta-colon">:</td><td>${escapeHtml(pelajaran)}</td></tr>
      <tr><td class="meta-label">Kelas/Semester</td><td class="meta-colon">:</td><td>${escapeHtml(romanKelas)} / ${escapeHtml(semesterLabel)}</td></tr>
      <tr><td class="meta-label">Fase</td><td class="meta-colon">:</td><td>${escapeHtml(fase)}</td></tr>
      <tr><td class="meta-label">Alokasi Waktu</td><td class="meta-colon">:</td><td>${jp} JP (${pertemuan} kali pertemuan)</td></tr>
    </table>

    <table class="summary-table">
      <tr class="shaded"><td>Kelas</td><td>${escapeHtml(KELAS_LABELS[kelas])} / Fase ${escapeHtml(fase)}</td></tr>
      <tr><td>Materi</td><td><strong>${escapeHtml(materi)}</strong></td></tr>
      <tr class="shaded"><td>Pertemuan</td><td>${pertemuan} Pertemuan (${jp} x 35 menit)</td></tr>
    </table>

    <div class="section-heading">Identifikasi</div>
    <table class="section-table">
      <tr>
        <td class="label-col">Dimensi Profil Lulusan</td>
        <td><ul class="dpl-print-list">${dplRows}</ul></td>
      </tr>
      <tr>
        <td class="label-col">Lintas Disiplin Ilmu</td>
        <td>${escapeHtml($('inLintas').value)}</td>
      </tr>
    </table>

    <div class="section-heading">Desain Pembelajaran</div>
    <table class="section-table">
      <tr>
        <td class="label-col">Capaian Pembelajaran (CP)</td>
        <td>${escapeHtml($('inCp').value)}</td>
      </tr>
      <tr>
        <td class="label-col">Alur Tujuan Pembelajaran (ATP)</td>
        <td>
          <ol class="atp-print-list">
            ${atpItems.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
          </ol>
        </td>
      </tr>
      <tr class="avoid-break">
        <td class="label-col">Praktik Pedagogis</td>
        <td>${escapeHtml($('inPedagogis').value)}</td>
      </tr>
      <tr class="avoid-break">
        <td class="label-col">Kemitraan Pembelajaran</td>
        <td>${escapeHtml($('inKemitraan').value)}</td>
      </tr>
      <tr class="avoid-break">
        <td class="label-col">Lingkungan Pembelajaran</td>
        <td>${escapeHtml($('inLingkungan').value)}</td>
      </tr>
      <tr class="avoid-break">
        <td class="label-col">Pemanfaatan Digital</td>
        <td>${escapeHtml($('inDigital').value)}</td>
      </tr>
    </table>

    <div class="section-heading">Pengalaman Belajar</div>
    <table class="section-table">
      ${pertemuanRows}
    </table>

    <div class="section-heading">Asesmen Pembelajaran</div>
    <table class="section-table avoid-break">
      <tr><td class="label-col">Asesmen Awal</td><td>${escapeHtml($('inAsesmenAwal').value)}</td></tr>
      <tr><td class="label-col">Asesmen Proses</td><td>${escapeHtml($('inAsesmenProses').value)}</td></tr>
      <tr><td class="label-col">Asesmen Akhir</td><td>${escapeHtml($('inAsesmenAkhir').value)}</td></tr>
    </table>
    ${showSign ? `
    <div class="signature-block avoid-break">
      <table class="signature-table">
        <tr>
          <td>
            Mengetahui,<br/>
            Kepala Sekolah
            <div class="signature-space"></div>
            <div class="signature-name">${escapeHtml(kepsek)}</div>
            <div>${escapeHtml(nipKepsek)}</div>
          </td>
          <td>
            ${escapeHtml(tempatTanggal)}<br/>
            Wali Kelas ${escapeHtml(romanKelas)},
            <div class="signature-space"></div>
            <div class="signature-name">${escapeHtml(guru)}</div>
            <div>${escapeHtml(nipGuru)}</div>
          </td>
        </tr>
      </table>
    </div>` : ''}
  `;
}

// Event bindings
$('inKelas').addEventListener('change', () => {
  populateSubjectOptions();
  fetchKemendikdasmenData();
});

$('inMapel').addEventListener('change', () => {
  fetchKemendikdasmenData();
});

$('inSemester').addEventListener('change', () => {
  const sem = Number($('inSemester').value);
  const match = state.topics.find((t) => t.semester === sem);
  if (match) {
    $('inMateriSelect').value = match.id;
    applySelectedTopic(match);
  } else {
    renderPrintSheet();
  }
});

$('inMateriSelect').addEventListener('change', () => {
  const chosen = state.topics.find((t) => t.id === $('inMateriSelect').value);
  if (chosen) applySelectedTopic(chosen);
});

$('btnResetTopic').addEventListener('click', () => {
  const slug = $('inMapel').value;
  const label = SD_SUBJECTS.find((s) => s.slug === slug)?.label || slug;
  regeneratePlanFromCpAndTp(label, slug, Number($('inKelas').value), state.activeTopic, $('inCp').value, $('inAtp').value);
});

$('btnPrint').addEventListener('click', () => window.print());

['inDocTitleCustom', 'inSekolah', 'inGuru', 'inNipGuru', 'inKepsek', 'inNipKepsek', 'inTempatTanggal', 'inMateriText', 'inJp', 'inPertemuan', 'inLintas', 'inCp', 'inAtp', 'inPedagogis', 'inKemitraan', 'inLingkungan', 'inDigital', 'inAsesmenAwal', 'inAsesmenProses', 'inAsesmenAkhir'].forEach((id) => {
  $(id).addEventListener('input', renderPrintSheet);
});
$('inDocTitleSelect').addEventListener('change', () => {
  syncDocTitleControl(true);
  renderPrintSheet();
});
$('inShowSign').addEventListener('change', renderPrintSheet);

// Init
syncDocTitleControl(false);
populateSubjectOptions();
fetchKemendikdasmenData();
