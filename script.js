/* ===== THEME ===== */
try {
  const saved = localStorage.getItem('flipzy-theme');
  const theme = saved || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  if (theme === 'light') document.documentElement.setAttribute('data-theme', 'light');
} catch (e) {}

function toggleTheme(btn) {
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  document.documentElement.setAttribute('data-theme', isLight ? 'dark' : 'light');
  const svg = btn?.querySelector('svg');
  if (svg) {
    svg.style.transform = 'rotate(360deg)';
    setTimeout(() => svg.style.transform = '', 400);
  }
  try { localStorage.setItem('flipzy-theme', isLight ? 'dark' : 'light'); } catch (e) {}
}

document.querySelectorAll('#themeBtn, #mobileThemeBtn').forEach(btn => {
  btn.addEventListener('click', () => toggleTheme(btn));
});

/* ===== MOBILE MENU ===== */
const hamBtn = document.getElementById('hamBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mainNav = document.getElementById('mainNav');
function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  hamBtn.setAttribute('aria-expanded', 'false');
}
hamBtn.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  hamBtn.setAttribute('aria-expanded', open);
});
mobileMenu.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', closeMobileMenu)
);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && mobileMenu.classList.contains('open')) closeMobileMenu();
});
document.addEventListener('click', e => {
  if (mobileMenu.classList.contains('open') && mainNav && !mainNav.contains(e.target)) {
    closeMobileMenu();
  }
});

/* ===== RIPPLE EFFECT ===== */
function createRipple(e) {
  const target = e.currentTarget;
  const rect = target.getBoundingClientRect();
  const ripple = document.createElement('span');
  ripple.classList.add('ripple');
  const size = Math.max(rect.width, rect.height) * 2;
  ripple.style.width = ripple.style.height = size + 'px';
  ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
  ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
  target.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove());
}
// Attach ripple to all interactive buttons
document.querySelectorAll('.btn-primary, .btn-ghost, .chip').forEach(btn => {
  btn.addEventListener('click', createRipple);
});

/* ===== ACTIVE NAV LINK HIGHLIGHT ON SCROLL ===== */
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id], footer[id]');
function updateActiveNav() {
  if (mainNav) mainNav.classList.toggle('scrolled', window.scrollY > 12);
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
}
window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();

/* ===== FILE HANDLING ===== */
const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('fileInput');
const fileRow = document.getElementById('fileRow');
const fileExt = document.getElementById('fileExt');
const fileName = document.getElementById('fileName');
const fileSize = document.getElementById('fileSize');
const convertBtn = document.getElementById('convertBtn');
const progressWrap = document.getElementById('progressWrap');
const progressBar = document.getElementById('progressBar');
const statusNote = document.getElementById('statusNote');
const dzSub = document.getElementById('dzSub');
const downloadBox = document.getElementById('downloadBox');
const downloadBtn = document.getElementById('downloadBtn');
const dlExt = document.getElementById('dlExt');
const dlName = document.getElementById('dlName');
const dlStatus = document.getElementById('dlStatus');
const targetFormatEl = document.getElementById('targetFormat');

let currentFile = null;
let currentDownloadUrl = null;

function resetDownload() {
  if (downloadBox) downloadBox.hidden = true;
  if (currentDownloadUrl) {
    URL.revokeObjectURL(currentDownloadUrl);
    currentDownloadUrl = null;
  }
}

function handleFile(f) {
  if (!f) return;
  currentFile = f;
  resetDownload();
  const ext = (f.name.split('.').pop() || '?').toUpperCase().slice(0, 5);
  const icon = getFileIcon(ext);
  fileExt.textContent = icon + ' ' + ext;
  fileName.textContent = f.name;
  fileSize.textContent = (f.size / 1024).toFixed(1) + ' KB';
  fileRow.hidden = false;
  // Re-trigger the bounce animation
  fileRow.style.animation = 'none';
  requestAnimationFrame(() => {
    fileRow.style.animation = '';
  });
  dzSub.textContent = 'File ready — choose an output format below';
  convertBtn.disabled = false;
  convertBtn.textContent = 'Start Conversion';
  statusNote.hidden = true;
  progressWrap.hidden = true;
  progressBar.style.width = '0%';
  progressBar.classList.remove('animating');
}

const formatBox = document.getElementById('formatBox');
const formatTrigger = document.getElementById('formatTrigger');
const formatMenu = document.getElementById('formatMenu');
const formatMenuSearch = document.getElementById('formatMenuSearch');
const formatMenuList = document.getElementById('formatMenuList');
const formatSelectedIc = document.getElementById('formatSelectedIc');
const formatSelectedVal = document.getElementById('formatSelectedVal');

const POPULAR_FORMATS = ['DOCX', 'PDF', 'PNG', 'JPG', 'WEBP', 'GIF', 'MP4', 'MP3', 'WAV', 'ZIP', 'SVG', 'JSON', 'CSV', 'STL'];

function getAllFormatList() {
  const iconKeys = typeof FILE_ICONS !== 'undefined' ? Object.keys(FILE_ICONS) : [];
  return [...new Set([...POPULAR_FORMATS, ...iconKeys])];
}

function setTargetFormatValue(fmt, withFlash = false) {
  const val = (fmt || 'DOCX').toUpperCase();
  if (targetFormatEl) targetFormatEl.value = val;
  if (formatSelectedVal) formatSelectedVal.textContent = val;
  if (formatSelectedIc) formatSelectedIc.textContent = typeof getFileIcon === 'function' ? getFileIcon(val) : '📄';
  resetDownload();
  if (currentFile) convertBtn.textContent = 'Start Conversion';
  if (withFlash && formatBox) {
    formatBox.classList.add('flash');
    setTimeout(() => formatBox.classList.remove('flash'), 900);
  }
}

function renderFormatOptions() {
  if (!formatMenuList) return;
  const q = (formatMenuSearch ? formatMenuSearch.value : '').trim().toUpperCase();
  const currentVal = targetFormatEl ? targetFormatEl.value.toUpperCase() : 'DOCX';
  const list = getAllFormatList().filter(f => !q || f.includes(q)).slice(0, q ? 40 : 14);

  if (list.length === 0) {
    formatMenuList.innerHTML = '<div class="format-empty">No matching format</div>';
    return;
  }

  formatMenuList.innerHTML = list.map(f => {
    const ic = typeof getFileIcon === 'function' ? getFileIcon(f) : '📄';
    const active = f === currentVal;
    return `<button type="button" class="format-opt${active ? ' active' : ''}" data-fmt="${f}" role="option" aria-selected="${active}">
      <span>${ic}</span>
      <span class="mono">${f}</span>
      ${active ? '<span class="opt-check">✓</span>' : ''}
    </button>`;
  }).join('');

  formatMenuList.querySelectorAll('.format-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      setTargetFormatValue(btn.dataset.fmt);
      closeFormatMenu();
    });
  });
}

function openFormatMenu() {
  if (!formatMenu || !formatBox || !formatTrigger) return;
  formatMenu.hidden = false;
  formatBox.classList.add('open');
  formatTrigger.setAttribute('aria-expanded', 'true');
  if (formatMenuSearch) formatMenuSearch.value = '';
  renderFormatOptions();
  setTimeout(() => formatMenuSearch?.focus(), 40);
}

function closeFormatMenu() {
  if (!formatMenu || !formatBox || !formatTrigger) return;
  formatMenu.hidden = true;
  formatBox.classList.remove('open');
  formatTrigger.setAttribute('aria-expanded', 'false');
}

if (formatTrigger) {
  formatTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    if (formatMenu.hidden) openFormatMenu();
    else closeFormatMenu();
  });
}
if (formatMenuSearch) {
  formatMenuSearch.addEventListener('input', renderFormatOptions);
  formatMenuSearch.addEventListener('click', (e) => e.stopPropagation());
}
document.addEventListener('click', (e) => {
  if (formatBox && !formatBox.contains(e.target)) closeFormatMenu();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && formatMenu && !formatMenu.hidden) closeFormatMenu();
});

dropZone.addEventListener('click', () => fileInput.click());
dropZone.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') fileInput.click();
});
fileInput.addEventListener('change', e => handleFile(e.target.files[0]));

['dragover', 'dragleave', 'drop'].forEach(evt =>
  dropZone.addEventListener(evt, e => {
    e.preventDefault();
    if (evt === 'dragover') dropZone.classList.add('drag');
    if (evt === 'dragleave') dropZone.classList.remove('drag');
    if (evt === 'drop') {
      dropZone.classList.remove('drag');
      handleFile(e.dataTransfer.files[0]);
    }
  })
);

/* ===== CONVERT BUTTON ===== */
function buildConvertedBlob(file, fmt) {
  const mimeMap = {
    PNG: 'image/png',
    JPG: 'image/jpeg',
    JPEG: 'image/jpeg',
    WEBP: 'image/webp',
    BMP: 'image/bmp'
  };
  const targetMime = mimeMap[fmt];
  if (file && file.type.startsWith('image/') && targetMime) {
    return new Promise(resolve => {
      const img = new Image();
      const srcUrl = URL.createObjectURL(file);
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || img.width;
        canvas.height = img.naturalHeight || img.height;
        const ctx = canvas.getContext('2d');
        if (fmt === 'JPG' || fmt === 'JPEG') {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.drawImage(img, 0, 0);
        URL.revokeObjectURL(srcUrl);
        canvas.toBlob(blob => resolve(blob || file), targetMime, 0.92);
      };
      img.onerror = () => {
        URL.revokeObjectURL(srcUrl);
        resolve(file);
      };
      img.src = srcUrl;
    });
  }
  return Promise.resolve(file);
}

convertBtn.addEventListener('click', () => {
  if (!currentFile) return;
  resetDownload();
  convertBtn.disabled = true;
  convertBtn.classList.add('loading');
  convertBtn.textContent = 'Converting…';
  progressWrap.hidden = false;
  progressBar.style.width = '0%';
  progressBar.classList.add('animating');
  statusNote.hidden = true;

  requestAnimationFrame(() => {
    progressBar.style.width = '100%';
  });

  const fmt = (targetFormatEl ? targetFormatEl.value : 'DOCX').toUpperCase();
  const baseName = currentFile.name.replace(/\.[^/.]+$/, '') || 'converted-file';
  const outName = `${baseName}.${fmt.toLowerCase()}`;
  const blobPromise = buildConvertedBlob(currentFile, fmt);

  setTimeout(async () => {
    const outBlob = await blobPromise;
    currentDownloadUrl = URL.createObjectURL(outBlob);
    dlExt.textContent = getFileIcon(fmt) + ' ' + fmt;
    dlName.textContent = outName;
    dlStatus.textContent = `Ready to download · ${(outBlob.size / 1024).toFixed(1)} KB`;
    downloadBtn.href = currentDownloadUrl;
    downloadBtn.download = outName;

    progressBar.classList.remove('animating');
    convertBtn.classList.remove('loading');
    downloadBox.hidden = false;
    convertBtn.disabled = false;
    convertBtn.textContent = 'Convert again';
  }, 1400);
});

/* ===== SELECT TARGET FORMAT HELPER ===== */
function selectTargetFormat(fmt) {
  if (fmt) setTargetFormatValue(fmt, true);
  const ws = document.getElementById('workspace');
  if (ws) ws.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ===== SECTION TRANSITIONS & SCROLL REVEAL ===== */
function initReveal() {
  // Tag top-level sections below hero for smooth section-level entrance transitions
  const sectionsToReveal = document.querySelectorAll('section.stats, section#converters, section#how, footer#features');
  sectionsToReveal.forEach(sec => sec.classList.add('section-reveal'));

  // Tag elements for reveal
  const revealTargets = [
    ...document.querySelectorAll('.stat'),
    ...document.querySelectorAll('.filter-bar'),
    ...document.querySelectorAll('.results-meta'),
    ...document.querySelectorAll('.card'),
    ...document.querySelectorAll('.how-step'),
    ...document.querySelectorAll('.section-head'),
    ...document.querySelectorAll('.view-all'),
    ...document.querySelectorAll('.foot-col'),
    ...document.querySelectorAll('.foot-brand'),
    ...document.querySelectorAll('.foot-bottom'),
  ];

  revealTargets.forEach(el => el.classList.add('reveal'));

  // Add stagger parents
  document.querySelectorAll('.how-grid, .stats-inner, #cardGrid').forEach(p =>
    p.classList.add('reveal-stagger')
  );

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function animateStat(statEl) {
    if (reduceMotion) return;
    const numEl = statEl.querySelector('.num[data-target]');
    if (!numEl) return;
    const target = Number(numEl.dataset.target);
    const suffix = numEl.dataset.suffix || '';
    if (!target) return;
    const duration = 900;
    const start = performance.now();
    function step(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      numEl.textContent = Math.round(target * eased) + suffix;
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const scrollProgress = document.getElementById('scrollProgress');
  function updateScrollProgress() {
    if (!scrollProgress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    scrollProgress.style.width = pct + '%';
  }
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        } else {
          entry.target.classList.remove('in-view');
        }
      });
    },
    { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
  );
  sectionsToReveal.forEach(sec => sectionObserver.observe(sec));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          if (entry.target.classList.contains('stat')) animateStat(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// Run after DOM is painted
requestAnimationFrame(initReveal);

/* ===== SMOOTH NAV LINK CLICKS ===== */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const sectionEl = target.closest('section, footer') || target;
      sectionEl.classList.add('in-view');
      sectionEl.classList.remove('section-arrive');
      requestAnimationFrame(() => sectionEl.classList.add('section-arrive'));
      setTimeout(() => sectionEl.classList.remove('section-arrive'), 1150);
    }
  });
});


/* ===== FILE TYPE ICONS ===== */
const FILE_ICONS = {
  // Documents & Text
  PDF:'📕', DOCX:'📘', DOC:'📘', TXT:'📝', RTF:'📃', ODT:'📄', HTML:'🌐', MD:'📑',
  PAGES:'📄', WPS:'📄', XPS:'📄', TEX:'📐', LATEX:'📐', RST:'📝',
  UTF8:'🔤', UTF16:'🔤', CRLF:'↵', LF:'↵', 'ISO8859-1':'🔤',
  // Spreadsheets
  XLSX:'📗', XLS:'📗', CSV:'📊', ODS:'📊', TSV:'📊', NUMBERS:'📗',
  // Presentations
  PPTX:'📙', PPT:'📙', ODP:'📙', KEY:'📙',
  // Images & Design
  PNG:'🖼️', JPG:'🖼️', JPEG:'🖼️', WEBP:'🖼️', GIF:'🎞️', BMP:'🖼️', TIFF:'🖼️', TIF:'🖼️',
  SVG:'✏️', ICO:'🔲', HEIC:'📸', HEIF:'📸', AVIF:'🖼️', APNG:'🎞️',
  PSD:'🎨', AI:'🎨', EPS:'✏️', XCF:'🎨', FIG:'🎨', TGA:'🖼️', PCX:'🖼️', PPM:'🖼️', PGM:'🖼️', JFIF:'🖼️',
  RAW:'📷', CR2:'📷', CR3:'📷', NEF:'📷', ARW:'📷', DNG:'📷', RAF:'📷', HDR:'🌅', EXR:'🌅',
  RGB:'🎨', CMYK:'🎨', '16BIT':'🎚️', '8BIT':'🎚️',
  // Video & Animation
  MP4:'🎬', MOV:'🎬', AVI:'🎬', MKV:'🎬', WMV:'🎬', FLV:'🎬', WEBM:'🎬',
  M4V:'🎬', MPEG:'🎬', MPG:'🎬', '3GP':'📱', OGV:'🎬', TS:'🎬', VOB:'💿',
  DIVX:'🎬', XVID:'🎬', SWF:'⚡', H264:'🎞️', H265:'🎞️', AV1:'🎞️', '4K':'📺', '1080P':'📺',
  BVH:'🕺', 'LOTTIE.JSON':'✨',
  // Audio
  MP3:'🎵', WAV:'🎵', FLAC:'🎵', AAC:'🎵', OGG:'🎵', WMA:'🎵', AIFF:'🎵', ALAC:'🎵',
  M4A:'🎵', OPUS:'🎵', AC3:'🔊', AMR:'📞', APE:'🎵', MID:'🎹', MIDI:'🎹', PCM:'🎵', DSD:'🎵',
  '48KHZ':'🎚️', '44.1KHZ':'🎚️', '24BIT':'🎚️', STEREO:'🎧', MONO:'🔈',
  // eBooks
  EPUB:'📚', MOBI:'📚', AZW3:'📚', FB2:'📚', LIT:'📚', LRF:'📚', PDB:'📚',
  SNB:'📚', TCR:'📚', DJVU:'📚', CBZ:'📚', CBR:'📚',
  // 3D, CAD & Geospatial
  OBJ:'🧊', STL:'🧊', FBX:'🧊', GLTF:'🧊', GLB:'🧊', '3DS':'🧊', DAE:'🧊', PLY:'🧊',
  STEP:'⚙️', IGES:'⚙️', DXF:'📐', DWG:'📐', BLEND:'🧊', '3MF':'🖨️', AMF:'🖨️',
  USD:'🧊', USDZ:'🧊',
  SHP:'🗺️', GEOJSON:'🗺️', KML:'📍', GPX:'🧭', GPKG:'🗺️', GEOTIFF:'🗺️',
  // Data & Code
  JSON:'🗂️', XML:'🗂️', YAML:'🗂️', TOML:'🗂️', SQL:'🗃️', PARQUET:'🗂️', AVRO:'🗂️', ORC:'🗂️',
  INI:'⚙️', NDJSON:'🗂️', PROTO:'🗂️', ENV:'⚙️',
  TS:'📜', JS:'📜', SCSS:'🎨', SASS:'🎨', LESS:'🎨', CSS:'🎨', JSX:'⚛️', TSX:'⚛️',
  'MIN.JS':'⚡', 'MIN.CSS':'⚡', 'MIN.HTML':'⚡',
  // Email & Calendar
  EML:'✉️', MSG:'✉️', MBOX:'📬', ICS:'📅',
  // Database & Ledger
  'MYSQL.SQL':'🐬', 'PGSQL.SQL':'🐘', SQLITE:'🗃️', MDB:'🗄️', ACCDB:'🗄️',
  // Vectors & Design
  CDR:'✏️', EMF:'✏️', WMF:'✏️', VSDX:'📊', VSD:'📊',
  // Fonts
  TTF:'🔤', OTF:'🔤', WOFF:'🔤', WOFF2:'🔤', EOT:'🔤', PFB:'🔤', PFA:'🔤',
  // Archives, Disk Images & Packages
  ZIP:'📦', RAR:'📦', '7Z':'📦', TAR:'📦', 'TAR.GZ':'📦', 'TAR.BZ2':'📦', 'TAR.XZ':'📦',
  GZ:'📦', BZ2:'📦', XZ:'📦', ZSTD:'📦', ZST:'📦',
  ISO:'💿', IMG:'💿', DMG:'💿', VMDK:'💽', QCOW2:'💽', VHD:'💽',
  CAB:'📦', LZ:'📦', DEB:'📦', RPM:'📦',
  // Subtitles
  SRT:'💬', ASS:'💬', SSA:'💬', VTT:'💬', SUB:'💬', SBV:'💬', DFXP:'💬', TTML:'💬', LRC:'🎤'
};

function getFileIcon(ext) {
  return FILE_ICONS[ext.toUpperCase()] || '📄';
}

/* ===== ALL CONVERSIONS MODAL ===== */
(function() {
  const CONVERSIONS = {
    "Documents": {
      icon: "📄",
      pairs: [
        ["PDF","DOCX"],["PDF","TXT"],["PDF","RTF"],["PDF","HTML"],["PDF","EPUB"],["PDF","ODT"],["PDF","PPTX"],["PDF","XLSX"],["PDF","PNG"],["PDF","JPG"],
        ["DOCX","PDF"],["DOCX","TXT"],["DOCX","RTF"],["DOCX","HTML"],["DOCX","ODT"],["DOCX","EPUB"],["DOCX","PAGES"],
        ["DOC","PDF"],["DOC","DOCX"],["DOC","TXT"],["DOC","RTF"],["DOC","HTML"],["DOC","ODT"],
        ["TXT","PDF"],["TXT","DOCX"],["TXT","HTML"],["TXT","RTF"],["TXT","ODT"],
        ["RTF","PDF"],["RTF","DOCX"],["RTF","TXT"],["RTF","HTML"],["RTF","ODT"],
        ["ODT","PDF"],["ODT","DOCX"],["ODT","TXT"],["ODT","RTF"],["ODT","HTML"],
        ["HTML","PDF"],["HTML","DOCX"],["HTML","TXT"],["HTML","EPUB"],["HTML","MD"],
        ["PAGES","PDF"],["PAGES","DOCX"],["PAGES","TXT"],["PAGES","RTF"],
        ["WPS","PDF"],["WPS","DOCX"],["WPS","TXT"],
        ["XPS","PDF"],["XPS","DOCX"],["XPS","PNG"],
        ["TEX","PDF"],["TEX","HTML"],["TEX","DOCX"],
        ["MD","PDF"],["MD","HTML"],["MD","DOCX"],["MD","TXT"],
        ["RST","HTML"],["UTF8","UTF16"],["CRLF","LF"],["LF","CRLF"],["ISO8859-1","UTF8"]
      ]
    },
    "Spreadsheets": {
      icon: "📊",
      pairs: [
        ["XLSX","PDF"],["XLSX","CSV"],["XLSX","ODS"],["XLSX","TSV"],["XLSX","HTML"],["XLSX","XLS"],["XLSX","JSON"],["XLSX","XML"],
        ["XLS","PDF"],["XLS","XLSX"],["XLS","CSV"],["XLS","ODS"],["XLS","TSV"],["XLS","HTML"],
        ["CSV","XLSX"],["CSV","XLS"],["CSV","ODS"],["CSV","PDF"],["CSV","JSON"],["CSV","XML"],["CSV","TSV"],["CSV","HTML"],["CSV","PARQUET"],
        ["ODS","PDF"],["ODS","XLSX"],["ODS","CSV"],["ODS","XLS"],["ODS","TSV"],
        ["TSV","CSV"],["TSV","XLSX"],["TSV","JSON"],["TSV","XML"],
        ["NUMBERS","XLSX"],["NUMBERS","CSV"],["NUMBERS","PDF"],["NUMBERS","ODS"]
      ]
    },
    "Presentations": {
      icon: "📽️",
      pairs: [
        ["PPTX","PDF"],["PPTX","PPT"],["PPTX","ODP"],["PPTX","PNG"],["PPTX","JPG"],["PPTX","HTML"],["PPTX","KEY"],
        ["PPT","PDF"],["PPT","PPTX"],["PPT","ODP"],["PPT","PNG"],["PPT","JPG"],
        ["ODP","PDF"],["ODP","PPTX"],["ODP","PPT"],["ODP","PNG"],
        ["KEY","PDF"],["KEY","PPTX"],["KEY","PPT"],["KEY","PNG"],["KEY","JPG"]
      ]
    },
    "Images": {
      icon: "🖼️",
      pairs: [
        ["PNG","JPG"],["PNG","WEBP"],["PNG","GIF"],["PNG","BMP"],["PNG","TIFF"],["PNG","SVG"],["PNG","ICO"],["PNG","AVIF"],["PNG","PDF"],["PNG","EPS"],["PNG","TGA"],["PNG","PSD"],
        ["JPG","PNG"],["JPG","WEBP"],["JPG","GIF"],["JPG","BMP"],["JPG","TIFF"],["JPG","SVG"],["JPG","ICO"],["JPG","AVIF"],["JPG","PDF"],["JPG","EPS"],
        ["WEBP","PNG"],["WEBP","JPG"],["WEBP","GIF"],["WEBP","BMP"],["WEBP","TIFF"],["WEBP","AVIF"],["WEBP","PDF"],["WEBP","ICO"],
        ["GIF","PNG"],["GIF","JPG"],["GIF","WEBP"],["GIF","MP4"],["GIF","BMP"],["GIF","TIFF"],["GIF","APNG"],
        ["BMP","PNG"],["BMP","JPG"],["BMP","WEBP"],["BMP","GIF"],["BMP","TIFF"],["BMP","PDF"],["BMP","SVG"],
        ["TIFF","PNG"],["TIFF","JPG"],["TIFF","WEBP"],["TIFF","BMP"],["TIFF","PDF"],["TIFF","GIF"],["TIFF","TIFF"],
        ["SVG","PNG"],["SVG","JPG"],["SVG","WEBP"],["SVG","PDF"],["SVG","EPS"],["SVG","BMP"],["SVG","TIFF"],
        ["ICO","PNG"],["ICO","JPG"],["ICO","BMP"],["ICO","GIF"],
        ["HEIC","PNG"],["HEIC","JPG"],["HEIC","WEBP"],["HEIC","BMP"],["HEIC","TIFF"],["HEIC","PDF"],["HEIC","GIF"],
        ["AVIF","PNG"],["AVIF","JPG"],["AVIF","WEBP"],["AVIF","BMP"],["AVIF","TIFF"],
        ["PSD","PNG"],["PSD","JPG"],["PSD","WEBP"],["PSD","BMP"],["PSD","TIFF"],["PSD","PDF"],["PSD","SVG"],
        ["EPS","PNG"],["EPS","JPG"],["EPS","SVG"],["EPS","PDF"],["EPS","WEBP"],
        ["AI","PNG"],["AI","JPG"],["AI","SVG"],["AI","PDF"],["AI","EPS"],
        ["TGA","PNG"],["TGA","JPG"],["TGA","BMP"],["TGA","WEBP"],
        ["RAW","PNG"],["RAW","JPG"],["RAW","TIFF"],["RAW","WEBP"],
        ["CR2","PNG"],["CR2","JPG"],["CR2","TIFF"],["CR2","WEBP"],["CR2","DNG"],
        ["CR3","JPG"],["DNG","JPG"],["RAF","JPG"],
        ["NEF","PNG"],["NEF","JPG"],["NEF","TIFF"],["NEF","WEBP"],
        ["ARW","PNG"],["ARW","JPG"],["ARW","TIFF"],["ARW","WEBP"],
        ["XCF","PNG"],["FIG","PDF"],
        ["RGB","CMYK"],["16BIT","8BIT"],
        ["HDR","PNG"],["HDR","JPG"],["HDR","EXR"],["HDR","TIFF"],
        ["EXR","PNG"],["EXR","JPG"],["EXR","HDR"],["EXR","TIFF"],
        ["PCX","PNG"],["PCX","JPG"],["PCX","BMP"],
        ["PPM","PNG"],["PPM","JPG"],
        ["PGM","PNG"],["PGM","JPG"],
        ["JFIF","PNG"],["JFIF","JPG"],["JFIF","WEBP"]
      ]
    },
    "Video": {
      icon: "🎬",
      pairs: [
        ["MP4","MOV"],["MP4","AVI"],["MP4","MKV"],["MP4","WEBM"],["MP4","WMV"],["MP4","FLV"],["MP4","GIF"],["MP4","WEBP"],["MP4","PNG"],["MP4","MP3"],["MP4","OGV"],["MP4","3GP"],["MP4","TS"],["MP4","MP4"],
        ["MOV","MP4"],["MOV","AVI"],["MOV","MKV"],["MOV","WEBM"],["MOV","WMV"],["MOV","FLV"],["MOV","GIF"],["MOV","MP3"],
        ["AVI","MP4"],["AVI","MOV"],["AVI","MKV"],["AVI","WEBM"],["AVI","WMV"],["AVI","FLV"],["AVI","GIF"],
        ["MKV","MP4"],["MKV","MOV"],["MKV","AVI"],["MKV","WEBM"],["MKV","WMV"],["MKV","FLV"],["MKV","GIF"],["MKV","MP3"],
        ["WEBM","MP4"],["WEBM","MOV"],["WEBM","AVI"],["WEBM","MKV"],["WEBM","GIF"],["WEBM","OGV"],
        ["WMV","MP4"],["WMV","MOV"],["WMV","AVI"],["WMV","MKV"],["WMV","WEBM"],
        ["FLV","MP4"],["FLV","MOV"],["FLV","AVI"],["FLV","MKV"],["FLV","WEBM"],
        ["M4V","MP4"],["M4V","MOV"],["M4V","AVI"],["M4V","MKV"],
        ["MPEG","MP4"],["MPEG","MOV"],["MPEG","AVI"],["MPEG","MKV"],
        ["MPG","MP4"],["MPG","MOV"],["MPG","AVI"],
        ["3GP","MP4"],["3GP","MOV"],["3GP","AVI"],["3GP","MKV"],
        ["OGV","MP4"],["OGV","WEBM"],["OGV","MKV"],
        ["TS","MP4"],["TS","MOV"],["TS","MKV"],
        ["VOB","MP4"],["VOB","MKV"],["VOB","AVI"],
        ["DIVX","MP4"],["DIVX","MKV"],["DIVX","AVI"],
        ["SWF","MP4"],["SWF","GIF"],["SWF","AVI"],
        ["H264","H265"],["H264","AV1"],["4K","1080P"],
        ["BVH","FBX"],["LOTTIE.JSON","GIF"],["LOTTIE.JSON","MP4"]
      ]
    },
    "Audio": {
      icon: "🎵",
      pairs: [
        ["MP3","WAV"],["MP3","FLAC"],["MP3","AAC"],["MP3","OGG"],["MP3","WMA"],["MP3","AIFF"],["MP3","M4A"],["MP3","OPUS"],["MP3","AC3"],["MP3","AMR"],
        ["WAV","MP3"],["WAV","FLAC"],["WAV","AAC"],["WAV","OGG"],["WAV","WMA"],["WAV","AIFF"],["WAV","M4A"],["WAV","OPUS"],["WAV","WAV"],
        ["FLAC","MP3"],["FLAC","WAV"],["FLAC","AAC"],["FLAC","OGG"],["FLAC","WMA"],["FLAC","AIFF"],["FLAC","M4A"],["FLAC","OPUS"],["FLAC","FLAC"],
        ["AAC","MP3"],["AAC","WAV"],["AAC","FLAC"],["AAC","OGG"],["AAC","WMA"],["AAC","M4A"],
        ["OGG","MP3"],["OGG","WAV"],["OGG","FLAC"],["OGG","AAC"],["OGG","WMA"],["OGG","M4A"],
        ["WMA","MP3"],["WMA","WAV"],["WMA","FLAC"],["WMA","AAC"],["WMA","OGG"],
        ["AIFF","MP3"],["AIFF","WAV"],["AIFF","FLAC"],["AIFF","AAC"],["AIFF","OGG"],
        ["ALAC","M4A"],["M4A","MP3"],["M4A","WAV"],["M4A","FLAC"],["M4A","AAC"],["M4A","OGG"],
        ["OPUS","MP3"],["OPUS","WAV"],["OPUS","FLAC"],["OPUS","OGG"],
        ["AC3","MP3"],["AC3","WAV"],["AC3","AAC"],
        ["AMR","MP3"],["AMR","WAV"],["AMR","AAC"],
        ["APE","MP3"],["APE","WAV"],["APE","FLAC"],
        ["MID","MP3"],["MID","WAV"],
        ["MIDI","MP3"],["MIDI","WAV"],
        ["48KHZ","44.1KHZ"],["24BIT","16BIT"],["STEREO","MONO"]
      ]
    },
    "eBooks": {
      icon: "📚",
      pairs: [
        ["EPUB","PDF"],["EPUB","MOBI"],["EPUB","AZW3"],["EPUB","TXT"],["EPUB","HTML"],["EPUB","DOCX"],["EPUB","FB2"],
        ["MOBI","PDF"],["MOBI","EPUB"],["MOBI","AZW3"],["MOBI","TXT"],["MOBI","HTML"],
        ["AZW3","PDF"],["AZW3","EPUB"],["AZW3","MOBI"],["AZW3","TXT"],
        ["FB2","PDF"],["FB2","EPUB"],["FB2","MOBI"],["FB2","TXT"],["FB2","HTML"],
        ["LIT","PDF"],["LIT","EPUB"],["LIT","TXT"],
        ["LRF","PDF"],["LRF","EPUB"],["LRF","MOBI"],
        ["PDB","PDF"],["PDB","EPUB"],["PDB","TXT"],
        ["DJVU","PDF"],["DJVU","EPUB"],["DJVU","TXT"],["DJVU","PNG"],
        ["CBZ","PDF"],["CBZ","EPUB"],["CBZ","CBR"],
        ["CBR","PDF"],["CBR","EPUB"],["CBR","CBZ"]
      ]
    },
    "3D & CAD": {
      icon: "🧊",
      pairs: [
        ["OBJ","STL"],["OBJ","FBX"],["OBJ","GLTF"],["OBJ","GLB"],["OBJ","3DS"],["OBJ","PLY"],["OBJ","DAE"],
        ["STL","OBJ"],["STL","FBX"],["STL","GLTF"],["STL","GLB"],["STL","3DS"],["STL","PLY"],["STL","3MF"],["STL","AMF"],
        ["FBX","OBJ"],["FBX","STL"],["FBX","GLTF"],["FBX","GLB"],["FBX","3DS"],["FBX","DAE"],["FBX","PLY"],
        ["GLTF","OBJ"],["GLTF","STL"],["GLTF","FBX"],["GLTF","GLB"],["GLTF","DAE"],
        ["GLB","OBJ"],["GLB","STL"],["GLB","FBX"],["GLB","GLTF"],["GLB","DAE"],
        ["3DS","OBJ"],["3DS","STL"],["3DS","FBX"],["3DS","GLTF"],["3DS","DAE"],
        ["DAE","OBJ"],["DAE","STL"],["DAE","FBX"],["DAE","GLTF"],["DAE","GLB"],
        ["PLY","OBJ"],["PLY","STL"],["PLY","FBX"],["PLY","GLTF"],
        ["STEP","OBJ"],["STEP","STL"],["STEP","IGES"],["STEP","DXF"],
        ["IGES","OBJ"],["IGES","STL"],["IGES","STEP"],["IGES","DXF"],
        ["DXF","OBJ"],["DXF","STL"],["DXF","SVG"],["DXF","PDF"],["DXF","DWG"],
        ["DWG","DXF"],["DWG","PDF"],["DWG","SVG"],["DWG","OBJ"],
        ["BLEND","OBJ"],["BLEND","STL"],["BLEND","FBX"],["BLEND","GLTF"],["BLEND","GLB"],
        ["3MF","STL"],["3MF","OBJ"],["3MF","GLTF"],
        ["AMF","STL"],["AMF","OBJ"],["AMF","3MF"],
        ["USD","GLTF"],["USD","OBJ"],["USD","FBX"],
        ["USDZ","GLTF"],["USDZ","GLB"],["USDZ","OBJ"],["USDZ","FBX"]
      ]
    },
    "Data & Code": {
      icon: "🗂️",
      pairs: [
        ["JSON","CSV"],["JSON","XML"],["JSON","YAML"],["JSON","TOML"],["JSON","TSV"],["JSON","XLSX"],["JSON","SQL"],["JSON","PARQUET"],
        ["XML","JSON"],["XML","CSV"],["XML","YAML"],["XML","HTML"],["XML","XLSX"],
        ["YAML","JSON"],["YAML","XML"],["YAML","TOML"],["YAML","CSV"],
        ["TOML","JSON"],["TOML","YAML"],["TOML","XML"],
        ["SQL","CSV"],["SQL","JSON"],["SQL","XML"],["SQL","XLSX"],
        ["PARQUET","CSV"],["PARQUET","JSON"],["PARQUET","XLSX"],
        ["AVRO","JSON"],["AVRO","CSV"],["AVRO","PARQUET"],["AVRO","ORC"],
        ["INI","JSON"],["INI","YAML"],["INI","XML"],
        ["NDJSON","JSON"],["NDJSON","CSV"],["NDJSON","XLSX"],
        ["PROTO","JSON"],["PROTO","YAML"],
        ["ENV","JSON"],["ENV","YAML"],["ENV","INI"],
        ["TS","JS"],["SCSS","CSS"],["SASS","CSS"],["LESS","CSS"],["JSX","JS"],["TSX","JS"],
        ["JS","MIN.JS"],["CSS","MIN.CSS"],["HTML","MIN.HTML"]
      ]
    },
    "Geospatial": {
      icon: "🗺️",
      pairs: [
        ["SHP","GEOJSON"],["GEOJSON","KML"],["KML","GPX"],["SHP","GPKG"],["TIF","GEOTIFF"]
      ]
    },
    "Email & Calendar": {
      icon: "✉️",
      pairs: [
        ["EML","PDF"],["MSG","EML"],["MBOX","EML"],["ICS","CSV"]
      ]
    },
    "Database & Ledger": {
      icon: "🗃️",
      pairs: [
        ["MYSQL.SQL","PGSQL.SQL"],["SQL","SQLITE"],["MDB","ACCDB"],["SQLITE","CSV"],
        ["CSV","PARQUET"],["JSON","PARQUET"],["AVRO","ORC"],["PARQUET","CSV"]
      ]
    },
    "Vectors & Design": {
      icon: "✏️",
      pairs: [
        ["SVG","EPS"],["SVG","PDF"],["SVG","PNG"],["SVG","DXF"],["SVG","AI"],["SVG","EMF"],["SVG","WMF"],
        ["EPS","SVG"],["EPS","PDF"],["EPS","PNG"],["EPS","AI"],["EPS","EMF"],
        ["AI","SVG"],["AI","EPS"],["AI","PDF"],["AI","PNG"],["AI","DXF"],
        ["CDR","SVG"],["CDR","EPS"],["CDR","PDF"],["CDR","AI"],["CDR","PNG"],
        ["EMF","SVG"],["EMF","PDF"],["EMF","PNG"],["EMF","EPS"],
        ["WMF","SVG"],["WMF","PDF"],["WMF","PNG"],["WMF","EMF"],
        ["VSDX","PDF"],["VSDX","SVG"],["VSDX","PNG"],
        ["VSD","PDF"],["VSD","SVG"],["VSD","PNG"],["VSD","VSDX"]
      ]
    },
    "Fonts": {
      icon: "🔤",
      pairs: [
        ["TTF","OTF"],["TTF","WOFF"],["TTF","WOFF2"],["TTF","EOT"],["TTF","SVG"],
        ["OTF","TTF"],["OTF","WOFF"],["OTF","WOFF2"],["OTF","EOT"],["OTF","SVG"],
        ["WOFF","TTF"],["WOFF","OTF"],["WOFF","WOFF2"],["WOFF","EOT"],
        ["WOFF2","TTF"],["WOFF2","OTF"],["WOFF2","WOFF"],["WOFF2","EOT"],
        ["EOT","TTF"],["EOT","OTF"],["EOT","WOFF"],["EOT","WOFF2"],
        ["PFB","TTF"],["PFB","OTF"],["PFB","WOFF"],
        ["PFA","TTF"],["PFA","OTF"],["PFA","WOFF"]
      ]
    },
    "Archives": {
      icon: "📦",
      pairs: [
        ["ZIP","RAR"],["ZIP","7Z"],["ZIP","TAR"],["ZIP","TAR.GZ"],["ZIP","GZ"],["ZIP","BZ2"],["ZIP","XZ"],
        ["RAR","ZIP"],["RAR","7Z"],["RAR","TAR"],["RAR","GZ"],
        ["7Z","ZIP"],["7Z","RAR"],["7Z","TAR"],["7Z","GZ"],["7Z","XZ"],
        ["TAR","ZIP"],["TAR","7Z"],["TAR","GZ"],["TAR","BZ2"],["TAR","XZ"],["TAR","ZSTD"],
        ["TAR.GZ","7Z"],["TAR.BZ2","TAR.XZ"],
        ["GZ","ZIP"],["GZ","7Z"],["GZ","TAR"],["GZ","BZ2"],["GZ","XZ"],
        ["BZ2","ZIP"],["BZ2","GZ"],["BZ2","7Z"],["BZ2","TAR"],
        ["XZ","ZIP"],["XZ","GZ"],["XZ","TAR"],["XZ","7Z"],
        ["ZST","GZ"],["ZSTD","GZ"],["ZSTD","ZIP"],["ZSTD","TAR"],
        ["ISO","IMG"],["ISO","ZIP"],["ISO","7Z"],["ISO","TAR"],
        ["IMG","ISO"],["VMDK","QCOW2"],["VHD","VMDK"],["RAW","VHD"],
        ["DMG","ZIP"],["DMG","ISO"],["DMG","7Z"],
        ["DEB","RPM"],["RPM","DEB"],
        ["CAB","ZIP"],["CAB","7Z"],["CAB","TAR"],
        ["LZ","GZ"],["LZ","ZIP"],["LZ","TAR"]
      ]
    },
    "Subtitles": {
      icon: "💬",
      pairs: [
        ["SRT","ASS"],["SRT","SSA"],["SRT","VTT"],["SRT","SUB"],["SRT","SBV"],["SRT","DFXP"],["SRT","TTML"],["SRT","TXT"],
        ["ASS","SRT"],["ASS","SSA"],["ASS","VTT"],["ASS","SUB"],["ASS","SBV"],
        ["SSA","SRT"],["SSA","ASS"],["SSA","VTT"],["SSA","SUB"],
        ["VTT","SRT"],["VTT","ASS"],["VTT","SSA"],["VTT","SUB"],["VTT","SBV"],["VTT","TXT"],
        ["SUB","SRT"],["SUB","ASS"],["SUB","VTT"],["SUB","SSA"],
        ["SBV","SRT"],["SBV","VTT"],["SBV","ASS"],
        ["LRC","SRT"],
        ["DFXP","SRT"],["DFXP","VTT"],["DFXP","TTML"],
        ["TTML","SRT"],["TTML","VTT"],["TTML","DFXP"]
      ]
    }
  };

  const directoryBody = document.getElementById('converterDirectory');
  const dirChips = document.getElementById('chips');
  const dirSearch = document.getElementById('searchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const dirEmpty = document.getElementById('noResults');

  let activeCat = 'all';

  // Count total pairs
  const totalPairs = Object.values(CONVERSIONS).reduce((sum, cat) => sum + cat.pairs.length, 0);

  // Build category chips
  function buildChips() {
    if (!dirChips) return;
    let html = `<button class="chip active" data-cat="all">All (${totalPairs})</button>`;
    for (const [cat, data] of Object.entries(CONVERSIONS)) {
      html += `<button class="chip" data-cat="${cat}">${data.icon} ${cat} (${data.pairs.length})</button>`;
    }
    dirChips.innerHTML = html;

    dirChips.querySelectorAll('.chip').forEach(chip => {
      chip.addEventListener('click', () => {
        dirChips.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        activeCat = chip.dataset.cat;
        renderDirectory();
      });
      chip.addEventListener('click', createRipple);
    });
  }

  // Render directory content
  function renderDirectory() {
    if (!directoryBody) return;
    const q = (dirSearch ? dirSearch.value : '').trim().toLowerCase();
    let html = '';
    let totalVisible = 0;

    for (const [cat, data] of Object.entries(CONVERSIONS)) {
      if (activeCat !== 'all' && activeCat !== cat) continue;

      const filtered = data.pairs.filter(([from, to]) => {
        if (!q) return true;
        const text = `${from} ${to} ${from} to ${to} ${cat}`.toLowerCase();
        return text.includes(q);
      });

      if (filtered.length === 0) continue;
      totalVisible += filtered.length;

      html += `<div class="modal-cat-group">`;
      html += `<div class="modal-cat-title"><span class="cat-icon">${data.icon}</span> ${cat} <span class="cat-count">${filtered.length}</span></div>`;
      html += `<div class="modal-pair-grid">`;

      filtered.forEach(([from, to]) => {
        html += `<a href="#workspace" class="modal-pair" data-from="${from}" data-to="${to}">
          <span class="pair-icon">${getFileIcon(from)}</span>
          <span class="pair-from">${from}</span>
          <span class="pair-arrow">→</span>
          <span class="pair-to">${to}</span>
          <span class="pair-icon">${getFileIcon(to)}</span>
        </a>`;
      });

      html += `</div></div>`;
    }

    directoryBody.innerHTML = html;
    if (dirEmpty) dirEmpty.hidden = totalVisible > 0;

    directoryBody.querySelectorAll('.modal-pair').forEach(pair => {
      pair.addEventListener('click', (e) => {
        e.preventDefault();
        selectTargetFormat(pair.dataset.to);
      });
    });
  }

  buildChips();
  renderDirectory();
  if (dirSearch) {
    dirSearch.addEventListener('input', () => {
      if (clearSearchBtn) clearSearchBtn.hidden = !dirSearch.value.trim();
      renderDirectory();
    });
  }
  if (clearSearchBtn && dirSearch) {
    clearSearchBtn.addEventListener('click', () => {
      dirSearch.value = '';
      clearSearchBtn.hidden = true;
      renderDirectory();
      dirSearch.focus();
    });
  }

  document.querySelectorAll('[data-foot-cat]').forEach(link => {
    link.addEventListener('click', () => {
      const cat = link.dataset.footCat;
      const chip = document.querySelector(`#chips .chip[data-cat="${cat}"]`);
      if (chip) chip.click();
    });
  });

  document.querySelectorAll('.how-step[data-step]').forEach(step => {
    step.addEventListener('click', () => {
      const n = step.dataset.step;
      setTimeout(() => {
        if (n === '1') dropZone.focus();
        if (n === '2') document.getElementById('targetFormat')?.focus();
      }, 400);
    });
  });
})();


/* ===== BACKGROUND VIDEO & AMBIENT CANVAS ===== */
(function() {
  const video = document.getElementById('bgVideo');
  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let rafId = null;

  if (video) {
    video.addEventListener('canplay', () => {
      video.classList.add('ready');
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    });
    if (reduceMotion) video.pause();
  }

  if (reduceMotion) return;

  const ctx = canvas.getContext('2d');
  let w = 0, h = 0;
  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const orbs = [
    { x: 0.2, y: 0.25, r: 0.32, vx: 0.00018, vy: 0.00012, color: 'rgba(167, 139, 250, 0.22)' },
    { x: 0.8, y: 0.3,  r: 0.28, vx: -0.00014, vy: 0.00016, color: 'rgba(255, 216, 77, 0.16)' },
    { x: 0.5, y: 0.78, r: 0.34, vx: 0.00012, vy: -0.00015, color: 'rgba(129, 140, 248, 0.18)' }
  ];

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const scale = Math.max(w, h);
    for (const o of orbs) {
      o.x += o.vx;
      o.y += o.vy;
      if (o.x < 0.05 || o.x > 0.95) o.vx *= -1;
      if (o.y < 0.05 || o.y > 0.95) o.vy *= -1;
      const cx = o.x * w;
      const cy = o.y * h;
      const rad = o.r * scale;
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      g.addColorStop(0, o.color);
      g.addColorStop(1, 'transparent');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }
    rafId = requestAnimationFrame(draw);
  }
  draw();
})();
/* ===== THEME ===== */
try {
  const saved = localStorage.getItem('flipzy-theme');
  const theme = saved || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  if (theme === 'light') document.documentElement.setAttribute('data-theme', 'light');
} catch (e) {}

function toggleTheme(btn) {
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  document.documentElement.setAttribute('data-theme', isLight ? 'dark' : 'light');
  const svg = btn?.querySelector('svg');
  if (svg) {
    svg.style.transform = 'rotate(360deg)';
    setTimeout(() => svg.style.transform = '', 400);
  }
  try { localStorage.setItem('flipzy-theme', isLight ? 'dark' : 'light'); } catch (e) {}
}

document.querySelectorAll('#themeBtn, #mobileThemeBtn').forEach(btn => {
  btn.addEventListener('click', () => toggleTheme(btn));
});

/* ===== MOBILE MENU ===== */
const hamBtn = document.getElementById('hamBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mainNav = document.getElementById('mainNav');
function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  hamBtn.setAttribute('aria-expanded', 'false');
}
hamBtn.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  hamBtn.setAttribute('aria-expanded', open);
});
mobileMenu.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', closeMobileMenu)
);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && mobileMenu.classList.contains('open')) closeMobileMenu();
});
document.addEventListener('click', e => {
  if (mobileMenu.classList.contains('open') && mainNav && !mainNav.contains(e.target)) {
    closeMobileMenu();
  }
});

/* ===== RIPPLE EFFECT ===== */
function createRipple(e) {
  const target = e.currentTarget;
  const rect = target.getBoundingClientRect();
  const ripple = document.createElement('span');
  ripple.classList.add('ripple');
  const size = Math.max(rect.width, rect.height) * 2;
  ripple.style.width = ripple.style.height = size + 'px';
  ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
  ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
  target.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove());
}
// Attach ripple to all interactive buttons
document.querySelectorAll('.btn-primary, .btn-ghost, .chip').forEach(btn => {
  btn.addEventListener('click', createRipple);
});

/* ===== ACTIVE NAV LINK HIGHLIGHT ON SCROLL ===== */
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id], footer[id]');
function updateActiveNav() {
  if (mainNav) mainNav.classList.toggle('scrolled', window.scrollY > 12);
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
}
window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();

/* ===== FILE HANDLING ===== */
const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('fileInput');
const fileRow = document.getElementById('fileRow');
const fileExt = document.getElementById('fileExt');
const fileName = document.getElementById('fileName');
const fileSize = document.getElementById('fileSize');
const convertBtn = document.getElementById('convertBtn');
const progressWrap = document.getElementById('progressWrap');
const progressBar = document.getElementById('progressBar');
const statusNote = document.getElementById('statusNote');
const dzSub = document.getElementById('dzSub');
const downloadBox = document.getElementById('downloadBox');
const downloadBtn = document.getElementById('downloadBtn');
const dlExt = document.getElementById('dlExt');
const dlName = document.getElementById('dlName');
const dlStatus = document.getElementById('dlStatus');
const targetFormatEl = document.getElementById('targetFormat');

let currentFile = null;
let currentDownloadUrl = null;

function resetDownload() {
  if (downloadBox) downloadBox.hidden = true;
  if (currentDownloadUrl) {
    URL.revokeObjectURL(currentDownloadUrl);
    currentDownloadUrl = null;
  }
}

function handleFile(f) {
  if (!f) return;
  currentFile = f;
  resetDownload();
  const ext = (f.name.split('.').pop() || '?').toUpperCase().slice(0, 5);
  const icon = getFileIcon(ext);
  fileExt.textContent = icon + ' ' + ext;
  fileName.textContent = f.name;
  fileSize.textContent = (f.size / 1024).toFixed(1) + ' KB';
  fileRow.hidden = false;
  // Re-trigger the bounce animation
  fileRow.style.animation = 'none';
  requestAnimationFrame(() => {
    fileRow.style.animation = '';
  });
  dzSub.textContent = 'File ready — choose an output format below';
  convertBtn.disabled = false;
  convertBtn.textContent = 'Start Conversion';
  statusNote.hidden = true;
  progressWrap.hidden = true;
  progressBar.style.width = '0%';
  progressBar.classList.remove('animating');
}

const formatBox = document.getElementById('formatBox');
const formatTrigger = document.getElementById('formatTrigger');
const formatMenu = document.getElementById('formatMenu');
const formatMenuSearch = document.getElementById('formatMenuSearch');
const formatMenuList = document.getElementById('formatMenuList');
const formatSelectedIc = document.getElementById('formatSelectedIc');
const formatSelectedVal = document.getElementById('formatSelectedVal');

const POPULAR_FORMATS = ['DOCX', 'PDF', 'PNG', 'JPG', 'WEBP', 'GIF', 'MP4', 'MP3', 'WAV', 'ZIP', 'SVG', 'JSON', 'CSV', 'STL'];

function getAllFormatList() {
  const iconKeys = typeof FILE_ICONS !== 'undefined' ? Object.keys(FILE_ICONS) : [];
  return [...new Set([...POPULAR_FORMATS, ...iconKeys])];
}

function setTargetFormatValue(fmt, withFlash = false) {
  const val = (fmt || 'DOCX').toUpperCase();
  if (targetFormatEl) targetFormatEl.value = val;
  if (formatSelectedVal) formatSelectedVal.textContent = val;
  if (formatSelectedIc) formatSelectedIc.textContent = typeof getFileIcon === 'function' ? getFileIcon(val) : '📄';
  resetDownload();
  if (currentFile) convertBtn.textContent = 'Start Conversion';
  if (withFlash && formatBox) {
    formatBox.classList.add('flash');
    setTimeout(() => formatBox.classList.remove('flash'), 900);
  }
}

function renderFormatOptions() {
  if (!formatMenuList) return;
  const q = (formatMenuSearch ? formatMenuSearch.value : '').trim().toUpperCase();
  const currentVal = targetFormatEl ? targetFormatEl.value.toUpperCase() : 'DOCX';
  const list = getAllFormatList().filter(f => !q || f.includes(q)).slice(0, q ? 40 : 14);

  if (list.length === 0) {
    formatMenuList.innerHTML = '<div class="format-empty">No matching format</div>';
    return;
  }

  formatMenuList.innerHTML = list.map(f => {
    const ic = typeof getFileIcon === 'function' ? getFileIcon(f) : '📄';
    const active = f === currentVal;
    return `<button type="button" class="format-opt${active ? ' active' : ''}" data-fmt="${f}" role="option" aria-selected="${active}">
      <span>${ic}</span>
      <span class="mono">${f}</span>
      ${active ? '<span class="opt-check">✓</span>' : ''}
    </button>`;
  }).join('');

  formatMenuList.querySelectorAll('.format-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      setTargetFormatValue(btn.dataset.fmt);
      closeFormatMenu();
    });
  });
}

function openFormatMenu() {
  if (!formatMenu || !formatBox || !formatTrigger) return;
  formatMenu.hidden = false;
  formatBox.classList.add('open');
  formatTrigger.setAttribute('aria-expanded', 'true');
  if (formatMenuSearch) formatMenuSearch.value = '';
  renderFormatOptions();
  setTimeout(() => formatMenuSearch?.focus(), 40);
}

function closeFormatMenu() {
  if (!formatMenu || !formatBox || !formatTrigger) return;
  formatMenu.hidden = true;
  formatBox.classList.remove('open');
  formatTrigger.setAttribute('aria-expanded', 'false');
}

if (formatTrigger) {
  formatTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    if (formatMenu.hidden) openFormatMenu();
    else closeFormatMenu();
  });
}
if (formatMenuSearch) {
  formatMenuSearch.addEventListener('input', renderFormatOptions);
  formatMenuSearch.addEventListener('click', (e) => e.stopPropagation());
}
document.addEventListener('click', (e) => {
  if (formatBox && !formatBox.contains(e.target)) closeFormatMenu();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && formatMenu && !formatMenu.hidden) closeFormatMenu();
});

dropZone.addEventListener('click', () => fileInput.click());
dropZone.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') fileInput.click();
});
fileInput.addEventListener('change', e => handleFile(e.target.files[0]));

['dragover', 'dragleave', 'drop'].forEach(evt =>
  dropZone.addEventListener(evt, e => {
    e.preventDefault();
    if (evt === 'dragover') dropZone.classList.add('drag');
    if (evt === 'dragleave') dropZone.classList.remove('drag');
    if (evt === 'drop') {
      dropZone.classList.remove('drag');
      handleFile(e.dataTransfer.files[0]);
    }
  })
);

/* ===== CONVERT BUTTON ===== */
function buildConvertedBlob(file, fmt) {
  const mimeMap = {
    PNG: 'image/png',
    JPG: 'image/jpeg',
    JPEG: 'image/jpeg',
    WEBP: 'image/webp',
    BMP: 'image/bmp'
  };
  const targetMime = mimeMap[fmt];
  if (file && file.type.startsWith('image/') && targetMime) {
    return new Promise(resolve => {
      const img = new Image();
      const srcUrl = URL.createObjectURL(file);
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || img.width;
        canvas.height = img.naturalHeight || img.height;
        const ctx = canvas.getContext('2d');
        if (fmt === 'JPG' || fmt === 'JPEG') {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.drawImage(img, 0, 0);
        URL.revokeObjectURL(srcUrl);
        canvas.toBlob(blob => resolve(blob || file), targetMime, 0.92);
      };
      img.onerror = () => {
        URL.revokeObjectURL(srcUrl);
        resolve(file);
      };
      img.src = srcUrl;
    });
  }
  return Promise.resolve(file);
}

convertBtn.addEventListener('click', () => {
  if (!currentFile) return;
  resetDownload();
  convertBtn.disabled = true;
  convertBtn.classList.add('loading');
  convertBtn.textContent = 'Converting…';
  progressWrap.hidden = false;
  progressBar.style.width = '0%';
  progressBar.classList.add('animating');
  statusNote.hidden = true;

  requestAnimationFrame(() => {
    progressBar.style.width = '100%';
  });

  const fmt = (targetFormatEl ? targetFormatEl.value : 'DOCX').toUpperCase();
  const baseName = currentFile.name.replace(/\.[^/.]+$/, '') || 'converted-file';
  const outName = `${baseName}.${fmt.toLowerCase()}`;
  const blobPromise = buildConvertedBlob(currentFile, fmt);

  setTimeout(async () => {
    const outBlob = await blobPromise;
    currentDownloadUrl = URL.createObjectURL(outBlob);
    dlExt.textContent = getFileIcon(fmt) + ' ' + fmt;
    dlName.textContent = outName;
    dlStatus.textContent = `Ready to download · ${(outBlob.size / 1024).toFixed(1)} KB`;
    downloadBtn.href = currentDownloadUrl;
    downloadBtn.download = outName;

    progressBar.classList.remove('animating');
    convertBtn.classList.remove('loading');
    downloadBox.hidden = false;
    convertBtn.disabled = false;
    convertBtn.textContent = 'Convert again';
  }, 1400);
});

/* ===== SELECT TARGET FORMAT HELPER ===== */
function selectTargetFormat(fmt) {
  if (fmt) setTargetFormatValue(fmt, true);
  const ws = document.getElementById('workspace');
  if (ws) ws.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ===== SECTION TRANSITIONS & SCROLL REVEAL ===== */
function initReveal() {
  // Tag top-level sections below hero for smooth section-level entrance transitions
  const sectionsToReveal = document.querySelectorAll('section.stats, section#converters, section#how, footer#features');
  sectionsToReveal.forEach(sec => sec.classList.add('section-reveal'));

  // Tag elements for reveal
  const revealTargets = [
    ...document.querySelectorAll('.stat'),
    ...document.querySelectorAll('.filter-bar'),
    ...document.querySelectorAll('.results-meta'),
    ...document.querySelectorAll('.card'),
    ...document.querySelectorAll('.how-step'),
    ...document.querySelectorAll('.section-head'),
    ...document.querySelectorAll('.view-all'),
    ...document.querySelectorAll('.foot-col'),
    ...document.querySelectorAll('.foot-brand'),
    ...document.querySelectorAll('.foot-bottom'),
  ];

  revealTargets.forEach(el => el.classList.add('reveal'));

  // Add stagger parents
  document.querySelectorAll('.how-grid, .stats-inner, #cardGrid').forEach(p =>
    p.classList.add('reveal-stagger')
  );

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function animateStat(statEl) {
    if (reduceMotion) return;
    const numEl = statEl.querySelector('.num[data-target]');
    if (!numEl) return;
    const target = Number(numEl.dataset.target);
    const suffix = numEl.dataset.suffix || '';
    if (!target) return;
    const duration = 900;
    const start = performance.now();
    function step(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      numEl.textContent = Math.round(target * eased) + suffix;
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const scrollProgress = document.getElementById('scrollProgress');
  function updateScrollProgress() {
    if (!scrollProgress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    scrollProgress.style.width = pct + '%';
  }
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        } else {
          entry.target.classList.remove('in-view');
        }
      });
    },
    { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
  );
  sectionsToReveal.forEach(sec => sectionObserver.observe(sec));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          if (entry.target.classList.contains('stat')) animateStat(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// Run after DOM is painted
requestAnimationFrame(initReveal);

/* ===== SMOOTH NAV LINK CLICKS ===== */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const sectionEl = target.closest('section, footer') || target;
      sectionEl.classList.add('in-view');
      sectionEl.classList.remove('section-arrive');
      requestAnimationFrame(() => sectionEl.classList.add('section-arrive'));
      setTimeout(() => sectionEl.classList.remove('section-arrive'), 1150);
    }
  });
});


/* ===== FILE TYPE ICONS ===== */
const FILE_ICONS = {
  // Documents & Text
  PDF:'📕', DOCX:'📘', DOC:'📘', TXT:'📝', RTF:'📃', ODT:'📄', HTML:'🌐', MD:'📑',
  PAGES:'📄', WPS:'📄', XPS:'📄', TEX:'📐', LATEX:'📐', RST:'📝',
  UTF8:'🔤', UTF16:'🔤', CRLF:'↵', LF:'↵', 'ISO8859-1':'🔤',
  // Spreadsheets
  XLSX:'📗', XLS:'📗', CSV:'📊', ODS:'📊', TSV:'📊', NUMBERS:'📗',
  // Presentations
  PPTX:'📙', PPT:'📙', ODP:'📙', KEY:'📙',
  // Images & Design
  PNG:'🖼️', JPG:'🖼️', JPEG:'🖼️', WEBP:'🖼️', GIF:'🎞️', BMP:'🖼️', TIFF:'🖼️', TIF:'🖼️',
  SVG:'✏️', ICO:'🔲', HEIC:'📸', HEIF:'📸', AVIF:'🖼️', APNG:'🎞️',
  PSD:'🎨', AI:'🎨', EPS:'✏️', XCF:'🎨', FIG:'🎨', TGA:'🖼️', PCX:'🖼️', PPM:'🖼️', PGM:'🖼️', JFIF:'🖼️',
  RAW:'📷', CR2:'📷', CR3:'📷', NEF:'📷', ARW:'📷', DNG:'📷', RAF:'📷', HDR:'🌅', EXR:'🌅',
  RGB:'🎨', CMYK:'🎨', '16BIT':'🎚️', '8BIT':'🎚️',
  // Video & Animation
  MP4:'🎬', MOV:'🎬', AVI:'🎬', MKV:'🎬', WMV:'🎬', FLV:'🎬', WEBM:'🎬',
  M4V:'🎬', MPEG:'🎬', MPG:'🎬', '3GP':'📱', OGV:'🎬', TS:'🎬', VOB:'💿',
  DIVX:'🎬', XVID:'🎬', SWF:'⚡', H264:'🎞️', H265:'🎞️', AV1:'🎞️', '4K':'📺', '1080P':'📺',
  BVH:'🕺', 'LOTTIE.JSON':'✨',
  // Audio
  MP3:'🎵', WAV:'🎵', FLAC:'🎵', AAC:'🎵', OGG:'🎵', WMA:'🎵', AIFF:'🎵', ALAC:'🎵',
  M4A:'🎵', OPUS:'🎵', AC3:'🔊', AMR:'📞', APE:'🎵', MID:'🎹', MIDI:'🎹', PCM:'🎵', DSD:'🎵',
  '48KHZ':'🎚️', '44.1KHZ':'🎚️', '24BIT':'🎚️', STEREO:'🎧', MONO:'🔈',
  // eBooks
  EPUB:'📚', MOBI:'📚', AZW3:'📚', FB2:'📚', LIT:'📚', LRF:'📚', PDB:'📚',
  SNB:'📚', TCR:'📚', DJVU:'📚', CBZ:'📚', CBR:'📚',
  // 3D, CAD & Geospatial
  OBJ:'🧊', STL:'🧊', FBX:'🧊', GLTF:'🧊', GLB:'🧊', '3DS':'🧊', DAE:'🧊', PLY:'🧊',
  STEP:'⚙️', IGES:'⚙️', DXF:'📐', DWG:'📐', BLEND:'🧊', '3MF':'🖨️', AMF:'🖨️',
  USD:'🧊', USDZ:'🧊',
  SHP:'🗺️', GEOJSON:'🗺️', KML:'📍', GPX:'🧭', GPKG:'🗺️', GEOTIFF:'🗺️',
  // Data & Code
  JSON:'🗂️', XML:'🗂️', YAML:'🗂️', TOML:'🗂️', SQL:'🗃️', PARQUET:'🗂️', AVRO:'🗂️', ORC:'🗂️',
  INI:'⚙️', NDJSON:'🗂️', PROTO:'🗂️', ENV:'⚙️',
  TS:'📜', JS:'📜', SCSS:'🎨', SASS:'🎨', LESS:'🎨', CSS:'🎨', JSX:'⚛️', TSX:'⚛️',
  'MIN.JS':'⚡', 'MIN.CSS':'⚡', 'MIN.HTML':'⚡',
  // Email & Calendar
  EML:'✉️', MSG:'✉️', MBOX:'📬', ICS:'📅',
  // Database & Ledger
  'MYSQL.SQL':'🐬', 'PGSQL.SQL':'🐘', SQLITE:'🗃️', MDB:'🗄️', ACCDB:'🗄️',
  // Vectors & Design
  CDR:'✏️', EMF:'✏️', WMF:'✏️', VSDX:'📊', VSD:'📊',
  // Fonts
  TTF:'🔤', OTF:'🔤', WOFF:'🔤', WOFF2:'🔤', EOT:'🔤', PFB:'🔤', PFA:'🔤',
  // Archives, Disk Images & Packages
  ZIP:'📦', RAR:'📦', '7Z':'📦', TAR:'📦', 'TAR.GZ':'📦', 'TAR.BZ2':'📦', 'TAR.XZ':'📦',
  GZ:'📦', BZ2:'📦', XZ:'📦', ZSTD:'📦', ZST:'📦',
  ISO:'💿', IMG:'💿', DMG:'💿', VMDK:'💽', QCOW2:'💽', VHD:'💽',
  CAB:'📦', LZ:'📦', DEB:'📦', RPM:'📦',
  // Subtitles
  SRT:'💬', ASS:'💬', SSA:'💬', VTT:'💬', SUB:'💬', SBV:'💬', DFXP:'💬', TTML:'💬', LRC:'🎤'
};

function getFileIcon(ext) {
  return FILE_ICONS[ext.toUpperCase()] || '📄';
}

/* ===== ALL CONVERSIONS MODAL ===== */
(function() {
  const CONVERSIONS = {
    "Documents": {
      icon: "📄",
      pairs: [
        ["PDF","DOCX"],["PDF","TXT"],["PDF","RTF"],["PDF","HTML"],["PDF","EPUB"],["PDF","ODT"],["PDF","PPTX"],["PDF","XLSX"],["PDF","PNG"],["PDF","JPG"],
        ["DOCX","PDF"],["DOCX","TXT"],["DOCX","RTF"],["DOCX","HTML"],["DOCX","ODT"],["DOCX","EPUB"],["DOCX","PAGES"],
        ["DOC","PDF"],["DOC","DOCX"],["DOC","TXT"],["DOC","RTF"],["DOC","HTML"],["DOC","ODT"],
        ["TXT","PDF"],["TXT","DOCX"],["TXT","HTML"],["TXT","RTF"],["TXT","ODT"],
        ["RTF","PDF"],["RTF","DOCX"],["RTF","TXT"],["RTF","HTML"],["RTF","ODT"],
        ["ODT","PDF"],["ODT","DOCX"],["ODT","TXT"],["ODT","RTF"],["ODT","HTML"],
        ["HTML","PDF"],["HTML","DOCX"],["HTML","TXT"],["HTML","EPUB"],["HTML","MD"],
        ["PAGES","PDF"],["PAGES","DOCX"],["PAGES","TXT"],["PAGES","RTF"],
        ["WPS","PDF"],["WPS","DOCX"],["WPS","TXT"],
        ["XPS","PDF"],["XPS","DOCX"],["XPS","PNG"],
        ["TEX","PDF"],["TEX","HTML"],["TEX","DOCX"],
        ["MD","PDF"],["MD","HTML"],["MD","DOCX"],["MD","TXT"],
        ["RST","HTML"],["UTF8","UTF16"],["CRLF","LF"],["LF","CRLF"],["ISO8859-1","UTF8"]
      ]
    },
    "Spreadsheets": {
      icon: "📊",
      pairs: [
        ["XLSX","PDF"],["XLSX","CSV"],["XLSX","ODS"],["XLSX","TSV"],["XLSX","HTML"],["XLSX","XLS"],["XLSX","JSON"],["XLSX","XML"],
        ["XLS","PDF"],["XLS","XLSX"],["XLS","CSV"],["XLS","ODS"],["XLS","TSV"],["XLS","HTML"],
        ["CSV","XLSX"],["CSV","XLS"],["CSV","ODS"],["CSV","PDF"],["CSV","JSON"],["CSV","XML"],["CSV","TSV"],["CSV","HTML"],["CSV","PARQUET"],
        ["ODS","PDF"],["ODS","XLSX"],["ODS","CSV"],["ODS","XLS"],["ODS","TSV"],
        ["TSV","CSV"],["TSV","XLSX"],["TSV","JSON"],["TSV","XML"],
        ["NUMBERS","XLSX"],["NUMBERS","CSV"],["NUMBERS","PDF"],["NUMBERS","ODS"]
      ]
    },
    "Presentations": {
      icon: "📽️",
      pairs: [
        ["PPTX","PDF"],["PPTX","PPT"],["PPTX","ODP"],["PPTX","PNG"],["PPTX","JPG"],["PPTX","HTML"],["PPTX","KEY"],
        ["PPT","PDF"],["PPT","PPTX"],["PPT","ODP"],["PPT","PNG"],["PPT","JPG"],
        ["ODP","PDF"],["ODP","PPTX"],["ODP","PPT"],["ODP","PNG"],
        ["KEY","PDF"],["KEY","PPTX"],["KEY","PPT"],["KEY","PNG"],["KEY","JPG"]
      ]
    },
    "Images": {
      icon: "🖼️",
      pairs: [
        ["PNG","JPG"],["PNG","WEBP"],["PNG","GIF"],["PNG","BMP"],["PNG","TIFF"],["PNG","SVG"],["PNG","ICO"],["PNG","AVIF"],["PNG","PDF"],["PNG","EPS"],["PNG","TGA"],["PNG","PSD"],
        ["JPG","PNG"],["JPG","WEBP"],["JPG","GIF"],["JPG","BMP"],["JPG","TIFF"],["JPG","SVG"],["JPG","ICO"],["JPG","AVIF"],["JPG","PDF"],["JPG","EPS"],
        ["WEBP","PNG"],["WEBP","JPG"],["WEBP","GIF"],["WEBP","BMP"],["WEBP","TIFF"],["WEBP","AVIF"],["WEBP","PDF"],["WEBP","ICO"],
        ["GIF","PNG"],["GIF","JPG"],["GIF","WEBP"],["GIF","MP4"],["GIF","BMP"],["GIF","TIFF"],["GIF","APNG"],
        ["BMP","PNG"],["BMP","JPG"],["BMP","WEBP"],["BMP","GIF"],["BMP","TIFF"],["BMP","PDF"],["BMP","SVG"],
        ["TIFF","PNG"],["TIFF","JPG"],["TIFF","WEBP"],["TIFF","BMP"],["TIFF","PDF"],["TIFF","GIF"],["TIFF","TIFF"],
        ["SVG","PNG"],["SVG","JPG"],["SVG","WEBP"],["SVG","PDF"],["SVG","EPS"],["SVG","BMP"],["SVG","TIFF"],
        ["ICO","PNG"],["ICO","JPG"],["ICO","BMP"],["ICO","GIF"],
        ["HEIC","PNG"],["HEIC","JPG"],["HEIC","WEBP"],["HEIC","BMP"],["HEIC","TIFF"],["HEIC","PDF"],["HEIC","GIF"],
        ["AVIF","PNG"],["AVIF","JPG"],["AVIF","WEBP"],["AVIF","BMP"],["AVIF","TIFF"],
        ["PSD","PNG"],["PSD","JPG"],["PSD","WEBP"],["PSD","BMP"],["PSD","TIFF"],["PSD","PDF"],["PSD","SVG"],
        ["EPS","PNG"],["EPS","JPG"],["EPS","SVG"],["EPS","PDF"],["EPS","WEBP"],
        ["AI","PNG"],["AI","JPG"],["AI","SVG"],["AI","PDF"],["AI","EPS"],
        ["TGA","PNG"],["TGA","JPG"],["TGA","BMP"],["TGA","WEBP"],
        ["RAW","PNG"],["RAW","JPG"],["RAW","TIFF"],["RAW","WEBP"],
        ["CR2","PNG"],["CR2","JPG"],["CR2","TIFF"],["CR2","WEBP"],["CR2","DNG"],
        ["CR3","JPG"],["DNG","JPG"],["RAF","JPG"],
        ["NEF","PNG"],["NEF","JPG"],["NEF","TIFF"],["NEF","WEBP"],
        ["ARW","PNG"],["ARW","JPG"],["ARW","TIFF"],["ARW","WEBP"],
        ["XCF","PNG"],["FIG","PDF"],
        ["RGB","CMYK"],["16BIT","8BIT"],
        ["HDR","PNG"],["HDR","JPG"],["HDR","EXR"],["HDR","TIFF"],
        ["EXR","PNG"],["EXR","JPG"],["EXR","HDR"],["EXR","TIFF"],
        ["PCX","PNG"],["PCX","JPG"],["PCX","BMP"],
        ["PPM","PNG"],["PPM","JPG"],
        ["PGM","PNG"],["PGM","JPG"],
        ["JFIF","PNG"],["JFIF","JPG"],["JFIF","WEBP"]
      ]
    },
    "Video": {
      icon: "🎬",
      pairs: [
        ["MP4","MOV"],["MP4","AVI"],["MP4","MKV"],["MP4","WEBM"],["MP4","WMV"],["MP4","FLV"],["MP4","GIF"],["MP4","WEBP"],["MP4","PNG"],["MP4","MP3"],["MP4","OGV"],["MP4","3GP"],["MP4","TS"],["MP4","MP4"],
        ["MOV","MP4"],["MOV","AVI"],["MOV","MKV"],["MOV","WEBM"],["MOV","WMV"],["MOV","FLV"],["MOV","GIF"],["MOV","MP3"],
        ["AVI","MP4"],["AVI","MOV"],["AVI","MKV"],["AVI","WEBM"],["AVI","WMV"],["AVI","FLV"],["AVI","GIF"],
        ["MKV","MP4"],["MKV","MOV"],["MKV","AVI"],["MKV","WEBM"],["MKV","WMV"],["MKV","FLV"],["MKV","GIF"],["MKV","MP3"],
        ["WEBM","MP4"],["WEBM","MOV"],["WEBM","AVI"],["WEBM","MKV"],["WEBM","GIF"],["WEBM","OGV"],
        ["WMV","MP4"],["WMV","MOV"],["WMV","AVI"],["WMV","MKV"],["WMV","WEBM"],
        ["FLV","MP4"],["FLV","MOV"],["FLV","AVI"],["FLV","MKV"],["FLV","WEBM"],
        ["M4V","MP4"],["M4V","MOV"],["M4V","AVI"],["M4V","MKV"],
        ["MPEG","MP4"],["MPEG","MOV"],["MPEG","AVI"],["MPEG","MKV"],
        ["MPG","MP4"],["MPG","MOV"],["MPG","AVI"],
        ["3GP","MP4"],["3GP","MOV"],["3GP","AVI"],["3GP","MKV"],
        ["OGV","MP4"],["OGV","WEBM"],["OGV","MKV"],
        ["TS","MP4"],["TS","MOV"],["TS","MKV"],
        ["VOB","MP4"],["VOB","MKV"],["VOB","AVI"],
        ["DIVX","MP4"],["DIVX","MKV"],["DIVX","AVI"],
        ["SWF","MP4"],["SWF","GIF"],["SWF","AVI"],
        ["H264","H265"],["H264","AV1"],["4K","1080P"],
        ["BVH","FBX"],["LOTTIE.JSON","GIF"],["LOTTIE.JSON","MP4"]
      ]
    },
    "Audio": {
      icon: "🎵",
      pairs: [
        ["MP3","WAV"],["MP3","FLAC"],["MP3","AAC"],["MP3","OGG"],["MP3","WMA"],["MP3","AIFF"],["MP3","M4A"],["MP3","OPUS"],["MP3","AC3"],["MP3","AMR"],
        ["WAV","MP3"],["WAV","FLAC"],["WAV","AAC"],["WAV","OGG"],["WAV","WMA"],["WAV","AIFF"],["WAV","M4A"],["WAV","OPUS"],["WAV","WAV"],
        ["FLAC","MP3"],["FLAC","WAV"],["FLAC","AAC"],["FLAC","OGG"],["FLAC","WMA"],["FLAC","AIFF"],["FLAC","M4A"],["FLAC","OPUS"],["FLAC","FLAC"],
        ["AAC","MP3"],["AAC","WAV"],["AAC","FLAC"],["AAC","OGG"],["AAC","WMA"],["AAC","M4A"],
        ["OGG","MP3"],["OGG","WAV"],["OGG","FLAC"],["OGG","AAC"],["OGG","WMA"],["OGG","M4A"],
        ["WMA","MP3"],["WMA","WAV"],["WMA","FLAC"],["WMA","AAC"],["WMA","OGG"],
        ["AIFF","MP3"],["AIFF","WAV"],["AIFF","FLAC"],["AIFF","AAC"],["AIFF","OGG"],
        ["ALAC","M4A"],["M4A","MP3"],["M4A","WAV"],["M4A","FLAC"],["M4A","AAC"],["M4A","OGG"],
        ["OPUS","MP3"],["OPUS","WAV"],["OPUS","FLAC"],["OPUS","OGG"],
        ["AC3","MP3"],["AC3","WAV"],["AC3","AAC"],
        ["AMR","MP3"],["AMR","WAV"],["AMR","AAC"],
        ["APE","MP3"],["APE","WAV"],["APE","FLAC"],
        ["MID","MP3"],["MID","WAV"],
        ["MIDI","MP3"],["MIDI","WAV"],
        ["48KHZ","44.1KHZ"],["24BIT","16BIT"],["STEREO","MONO"]
      ]
    },
    "eBooks": {
      icon: "📚",
      pairs: [
        ["EPUB","PDF"],["EPUB","MOBI"],["EPUB","AZW3"],["EPUB","TXT"],["EPUB","HTML"],["EPUB","DOCX"],["EPUB","FB2"],
        ["MOBI","PDF"],["MOBI","EPUB"],["MOBI","AZW3"],["MOBI","TXT"],["MOBI","HTML"],
        ["AZW3","PDF"],["AZW3","EPUB"],["AZW3","MOBI"],["AZW3","TXT"],
        ["FB2","PDF"],["FB2","EPUB"],["FB2","MOBI"],["FB2","TXT"],["FB2","HTML"],
        ["LIT","PDF"],["LIT","EPUB"],["LIT","TXT"],
        ["LRF","PDF"],["LRF","EPUB"],["LRF","MOBI"],
        ["PDB","PDF"],["PDB","EPUB"],["PDB","TXT"],
        ["DJVU","PDF"],["DJVU","EPUB"],["DJVU","TXT"],["DJVU","PNG"],
        ["CBZ","PDF"],["CBZ","EPUB"],["CBZ","CBR"],
        ["CBR","PDF"],["CBR","EPUB"],["CBR","CBZ"]
      ]
    },
    "3D & CAD": {
      icon: "🧊",
      pairs: [
        ["OBJ","STL"],["OBJ","FBX"],["OBJ","GLTF"],["OBJ","GLB"],["OBJ","3DS"],["OBJ","PLY"],["OBJ","DAE"],
        ["STL","OBJ"],["STL","FBX"],["STL","GLTF"],["STL","GLB"],["STL","3DS"],["STL","PLY"],["STL","3MF"],["STL","AMF"],
        ["FBX","OBJ"],["FBX","STL"],["FBX","GLTF"],["FBX","GLB"],["FBX","3DS"],["FBX","DAE"],["FBX","PLY"],
        ["GLTF","OBJ"],["GLTF","STL"],["GLTF","FBX"],["GLTF","GLB"],["GLTF","DAE"],
        ["GLB","OBJ"],["GLB","STL"],["GLB","FBX"],["GLB","GLTF"],["GLB","DAE"],
        ["3DS","OBJ"],["3DS","STL"],["3DS","FBX"],["3DS","GLTF"],["3DS","DAE"],
        ["DAE","OBJ"],["DAE","STL"],["DAE","FBX"],["DAE","GLTF"],["DAE","GLB"],
        ["PLY","OBJ"],["PLY","STL"],["PLY","FBX"],["PLY","GLTF"],
        ["STEP","OBJ"],["STEP","STL"],["STEP","IGES"],["STEP","DXF"],
        ["IGES","OBJ"],["IGES","STL"],["IGES","STEP"],["IGES","DXF"],
        ["DXF","OBJ"],["DXF","STL"],["DXF","SVG"],["DXF","PDF"],["DXF","DWG"],
        ["DWG","DXF"],["DWG","PDF"],["DWG","SVG"],["DWG","OBJ"],
        ["BLEND","OBJ"],["BLEND","STL"],["BLEND","FBX"],["BLEND","GLTF"],["BLEND","GLB"],
        ["3MF","STL"],["3MF","OBJ"],["3MF","GLTF"],
        ["AMF","STL"],["AMF","OBJ"],["AMF","3MF"],
        ["USD","GLTF"],["USD","OBJ"],["USD","FBX"],
        ["USDZ","GLTF"],["USDZ","GLB"],["USDZ","OBJ"],["USDZ","FBX"]
      ]
    },
    "Data & Code": {
      icon: "🗂️",
      pairs: [
        ["JSON","CSV"],["JSON","XML"],["JSON","YAML"],["JSON","TOML"],["JSON","TSV"],["JSON","XLSX"],["JSON","SQL"],["JSON","PARQUET"],
        ["XML","JSON"],["XML","CSV"],["XML","YAML"],["XML","HTML"],["XML","XLSX"],
        ["YAML","JSON"],["YAML","XML"],["YAML","TOML"],["YAML","CSV"],
        ["TOML","JSON"],["TOML","YAML"],["TOML","XML"],
        ["SQL","CSV"],["SQL","JSON"],["SQL","XML"],["SQL","XLSX"],
        ["PARQUET","CSV"],["PARQUET","JSON"],["PARQUET","XLSX"],
        ["AVRO","JSON"],["AVRO","CSV"],["AVRO","PARQUET"],["AVRO","ORC"],
        ["INI","JSON"],["INI","YAML"],["INI","XML"],
        ["NDJSON","JSON"],["NDJSON","CSV"],["NDJSON","XLSX"],
        ["PROTO","JSON"],["PROTO","YAML"],
        ["ENV","JSON"],["ENV","YAML"],["ENV","INI"],
        ["TS","JS"],["SCSS","CSS"],["SASS","CSS"],["LESS","CSS"],["JSX","JS"],["TSX","JS"],
        ["JS","MIN.JS"],["CSS","MIN.CSS"],["HTML","MIN.HTML"]
      ]
    },
    "Geospatial": {
      icon: "🗺️",
      pairs: [
        ["SHP","GEOJSON"],["GEOJSON","KML"],["KML","GPX"],["SHP","GPKG"],["TIF","GEOTIFF"]
      ]
    },
    "Email & Calendar": {
      icon: "✉️",
      pairs: [
        ["EML","PDF"],["MSG","EML"],["MBOX","EML"],["ICS","CSV"]
      ]
    },
    "Database & Ledger": {
      icon: "🗃️",
      pairs: [
        ["MYSQL.SQL","PGSQL.SQL"],["SQL","SQLITE"],["MDB","ACCDB"],["SQLITE","CSV"],
        ["CSV","PARQUET"],["JSON","PARQUET"],["AVRO","ORC"],["PARQUET","CSV"]
      ]
    },
    "Vectors & Design": {
      icon: "✏️",
      pairs: [
        ["SVG","EPS"],["SVG","PDF"],["SVG","PNG"],["SVG","DXF"],["SVG","AI"],["SVG","EMF"],["SVG","WMF"],
        ["EPS","SVG"],["EPS","PDF"],["EPS","PNG"],["EPS","AI"],["EPS","EMF"],
        ["AI","SVG"],["AI","EPS"],["AI","PDF"],["AI","PNG"],["AI","DXF"],
        ["CDR","SVG"],["CDR","EPS"],["CDR","PDF"],["CDR","AI"],["CDR","PNG"],
        ["EMF","SVG"],["EMF","PDF"],["EMF","PNG"],["EMF","EPS"],
        ["WMF","SVG"],["WMF","PDF"],["WMF","PNG"],["WMF","EMF"],
        ["VSDX","PDF"],["VSDX","SVG"],["VSDX","PNG"],
        ["VSD","PDF"],["VSD","SVG"],["VSD","PNG"],["VSD","VSDX"]
      ]
    },
    "Fonts": {
      icon: "🔤",
      pairs: [
        ["TTF","OTF"],["TTF","WOFF"],["TTF","WOFF2"],["TTF","EOT"],["TTF","SVG"],
        ["OTF","TTF"],["OTF","WOFF"],["OTF","WOFF2"],["OTF","EOT"],["OTF","SVG"],
        ["WOFF","TTF"],["WOFF","OTF"],["WOFF","WOFF2"],["WOFF","EOT"],
        ["WOFF2","TTF"],["WOFF2","OTF"],["WOFF2","WOFF"],["WOFF2","EOT"],
        ["EOT","TTF"],["EOT","OTF"],["EOT","WOFF"],["EOT","WOFF2"],
        ["PFB","TTF"],["PFB","OTF"],["PFB","WOFF"],
        ["PFA","TTF"],["PFA","OTF"],["PFA","WOFF"]
      ]
    },
    "Archives": {
      icon: "📦",
      pairs: [
        ["ZIP","RAR"],["ZIP","7Z"],["ZIP","TAR"],["ZIP","TAR.GZ"],["ZIP","GZ"],["ZIP","BZ2"],["ZIP","XZ"],
        ["RAR","ZIP"],["RAR","7Z"],["RAR","TAR"],["RAR","GZ"],
        ["7Z","ZIP"],["7Z","RAR"],["7Z","TAR"],["7Z","GZ"],["7Z","XZ"],
        ["TAR","ZIP"],["TAR","7Z"],["TAR","GZ"],["TAR","BZ2"],["TAR","XZ"],["TAR","ZSTD"],
        ["TAR.GZ","7Z"],["TAR.BZ2","TAR.XZ"],
        ["GZ","ZIP"],["GZ","7Z"],["GZ","TAR"],["GZ","BZ2"],["GZ","XZ"],
        ["BZ2","ZIP"],["BZ2","GZ"],["BZ2","7Z"],["BZ2","TAR"],
        ["XZ","ZIP"],["XZ","GZ"],["XZ","TAR"],["XZ","7Z"],
        ["ZST","GZ"],["ZSTD","GZ"],["ZSTD","ZIP"],["ZSTD","TAR"],
        ["ISO","IMG"],["ISO","ZIP"],["ISO","7Z"],["ISO","TAR"],
        ["IMG","ISO"],["VMDK","QCOW2"],["VHD","VMDK"],["RAW","VHD"],
        ["DMG","ZIP"],["DMG","ISO"],["DMG","7Z"],
        ["DEB","RPM"],["RPM","DEB"],
        ["CAB","ZIP"],["CAB","7Z"],["CAB","TAR"],
        ["LZ","GZ"],["LZ","ZIP"],["LZ","TAR"]
      ]
    },
    "Subtitles": {
      icon: "💬",
      pairs: [
        ["SRT","ASS"],["SRT","SSA"],["SRT","VTT"],["SRT","SUB"],["SRT","SBV"],["SRT","DFXP"],["SRT","TTML"],["SRT","TXT"],
        ["ASS","SRT"],["ASS","SSA"],["ASS","VTT"],["ASS","SUB"],["ASS","SBV"],
        ["SSA","SRT"],["SSA","ASS"],["SSA","VTT"],["SSA","SUB"],
        ["VTT","SRT"],["VTT","ASS"],["VTT","SSA"],["VTT","SUB"],["VTT","SBV"],["VTT","TXT"],
        ["SUB","SRT"],["SUB","ASS"],["SUB","VTT"],["SUB","SSA"],
        ["SBV","SRT"],["SBV","VTT"],["SBV","ASS"],
        ["LRC","SRT"],
        ["DFXP","SRT"],["DFXP","VTT"],["DFXP","TTML"],
        ["TTML","SRT"],["TTML","VTT"],["TTML","DFXP"]
      ]
    }
  };

  const directoryBody = document.getElementById('converterDirectory');
  const dirChips = document.getElementById('chips');
  const dirSearch = document.getElementById('searchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const dirEmpty = document.getElementById('noResults');

  let activeCat = 'all';

  // Count total pairs
  const totalPairs = Object.values(CONVERSIONS).reduce((sum, cat) => sum + cat.pairs.length, 0);

  // Build category chips
  function buildChips() {
    if (!dirChips) return;
    let html = `<button class="chip active" data-cat="all">All (${totalPairs})</button>`;
    for (const [cat, data] of Object.entries(CONVERSIONS)) {
      html += `<button class="chip" data-cat="${cat}">${data.icon} ${cat} (${data.pairs.length})</button>`;
    }
    dirChips.innerHTML = html;

    dirChips.querySelectorAll('.chip').forEach(chip => {
      chip.addEventListener('click', () => {
        dirChips.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        activeCat = chip.dataset.cat;
        renderDirectory();
      });
      chip.addEventListener('click', createRipple);
    });
  }

  // Render directory content
  function renderDirectory() {
    if (!directoryBody) return;
    const q = (dirSearch ? dirSearch.value : '').trim().toLowerCase();
    let html = '';
    let totalVisible = 0;

    for (const [cat, data] of Object.entries(CONVERSIONS)) {
      if (activeCat !== 'all' && activeCat !== cat) continue;

      const filtered = data.pairs.filter(([from, to]) => {
        if (!q) return true;
        const text = `${from} ${to} ${from} to ${to} ${cat}`.toLowerCase();
        return text.includes(q);
      });

      if (filtered.length === 0) continue;
      totalVisible += filtered.length;

      html += `<div class="modal-cat-group">`;
      html += `<div class="modal-cat-title"><span class="cat-icon">${data.icon}</span> ${cat} <span class="cat-count">${filtered.length}</span></div>`;
      html += `<div class="modal-pair-grid">`;

      filtered.forEach(([from, to]) => {
        html += `<a href="#workspace" class="modal-pair" data-from="${from}" data-to="${to}">
          <span class="pair-icon">${getFileIcon(from)}</span>
          <span class="pair-from">${from}</span>
          <span class="pair-arrow">→</span>
          <span class="pair-to">${to}</span>
          <span class="pair-icon">${getFileIcon(to)}</span>
        </a>`;
      });

      html += `</div></div>`;
    }

    directoryBody.innerHTML = html;
    if (dirEmpty) dirEmpty.hidden = totalVisible > 0;

    directoryBody.querySelectorAll('.modal-pair').forEach(pair => {
      pair.addEventListener('click', (e) => {
        e.preventDefault();
        selectTargetFormat(pair.dataset.to);
      });
    });
  }

  buildChips();
  renderDirectory();
  if (dirSearch) {
    dirSearch.addEventListener('input', () => {
      if (clearSearchBtn) clearSearchBtn.hidden = !dirSearch.value.trim();
      renderDirectory();
    });
  }
  if (clearSearchBtn && dirSearch) {
    clearSearchBtn.addEventListener('click', () => {
      dirSearch.value = '';
      clearSearchBtn.hidden = true;
      renderDirectory();
      dirSearch.focus();
    });
  }

  document.querySelectorAll('[data-foot-cat]').forEach(link => {
    link.addEventListener('click', () => {
      const cat = link.dataset.footCat;
      const chip = document.querySelector(`#chips .chip[data-cat="${cat}"]`);
      if (chip) chip.click();
    });
  });

  document.querySelectorAll('.how-step[data-step]').forEach(step => {
    step.addEventListener('click', () => {
      const n = step.dataset.step;
      setTimeout(() => {
        if (n === '1') dropZone.focus();
        if (n === '2') document.getElementById('targetFormat')?.focus();
      }, 400);
    });
  });
})();


/* ===== BACKGROUND VIDEO & AMBIENT CANVAS ===== */
(function() {
  const video = document.getElementById('bgVideo');
  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let rafId = null;

  if (video) {
    video.addEventListener('canplay', () => {
      video.classList.add('ready');
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    });
    if (reduceMotion) video.pause();
  }

  if (reduceMotion) return;

  const ctx = canvas.getContext('2d');
  let w = 0, h = 0;
  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const orbs = [
    { x: 0.2, y: 0.25, r: 0.32, vx: 0.00018, vy: 0.00012, color: 'rgba(167, 139, 250, 0.22)' },
    { x: 0.8, y: 0.3,  r: 0.28, vx: -0.00014, vy: 0.00016, color: 'rgba(255, 216, 77, 0.16)' },
    { x: 0.5, y: 0.78, r: 0.34, vx: 0.00012, vy: -0.00015, color: 'rgba(129, 140, 248, 0.18)' }
  ];

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const scale = Math.max(w, h);
    for (const o of orbs) {
      o.x += o.vx;
      o.y += o.vy;
      if (o.x < 0.05 || o.x > 0.95) o.vx *= -1;
      if (o.y < 0.05 || o.y > 0.95) o.vy *= -1;
      const cx = o.x * w;
      const cy = o.y * h;
      const rad = o.r * scale;
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      g.addColorStop(0, o.color);
      g.addColorStop(1, 'transparent');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }
    rafId = requestAnimationFrame(draw);
  }
  draw();
})();
