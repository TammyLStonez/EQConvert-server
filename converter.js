import JSZip from 'jszip'

// ═══════════════════════════════════════════════════════════════
//  SYMBOL TABLES
// ═══════════════════════════════════════════════════════════════

const GREEK = {
  alpha:'α', beta:'β',  gamma:'γ',  delta:'δ',  epsilon:'ε', varepsilon:'ε',
  zeta:'ζ',  eta:'η',   theta:'θ',  vartheta:'ϑ',iota:'ι',  kappa:'κ',
  lambda:'λ',mu:'μ',    nu:'ν',     xi:'ξ',     pi:'π',     varpi:'ϖ',
  rho:'ρ',   varrho:'ϱ',sigma:'σ',  varsigma:'ς',tau:'τ',   upsilon:'υ',
  phi:'φ',   varphi:'φ',chi:'χ',    psi:'ψ',    omega:'ω',
  Alpha:'Α', Beta:'Β',  Gamma:'Γ',  Delta:'Δ',  Epsilon:'Ε',Zeta:'Ζ',
  Eta:'Η',   Theta:'Θ', Iota:'Ι',   Kappa:'Κ',  Lambda:'Λ', Mu:'Μ',
  Nu:'Ν',    Xi:'Ξ',    Pi:'Π',     Rho:'Ρ',    Sigma:'Σ',  Tau:'Τ',
  Upsilon:'Υ',Phi:'Φ',  Chi:'Χ',    Psi:'Ψ',    Omega:'Ω',
};

const OPERATORS = {
  times:'×',   div:'÷',    cdot:'·',   pm:'±',     mp:'∓',
  oplus:'⊕',   otimes:'⊗', odot:'⊙',  circ:'∘',   bullet:'•',
  star:'★',    ast:'∗',    dagger:'†', ddagger:'‡',
  cap:'∩',     cup:'∪',    setminus:'∖',
  subset:'⊂',  supset:'⊃', subseteq:'⊆', supseteq:'⊇',
  sqsubset:'⊏',sqsupset:'⊐',sqsubseteq:'⊑',sqsupseteq:'⊒',
  in:'∈',      notin:'∉',  ni:'∋',     emptyset:'∅', varnothing:'∅',
  forall:'∀',  exists:'∃', nexists:'∄',
  neg:'¬',     lnot:'¬',   land:'∧',   lor:'∨',    wedge:'∧', vee:'∨',
  barwedge:'⊼',veebar:'⊻',
  sum:'∑',     prod:'∏',   coprod:'∐',
  int:'∫',     iint:'∬',   iiint:'∭', iiiint:'⨌', oint:'∮',
  partial:'∂', nabla:'∇',  infty:'∞',  sqrt:'√',
  ldots:'…',   cdots:'⋯',  vdots:'⋮',  ddots:'⋱',
  perp:'⊥',    parallel:'∥',angle:'∠', measuredangle:'∡', sphericalangle:'∢',
  triangle:'△',
  hbar:'ℏ',    ell:'ℓ',    wp:'℘',     aleph:'ℵ',  beth:'ℶ', gimel:'ℷ',
  complement:'∁', top:'⊤', bot:'⊥',
};

const RELATIONS = {
  leq:'≤',     le:'≤',      geq:'≥',    ge:'≥',
  neq:'≠',     ne:'≠',      approx:'≈', approxeq:'≊',
  sim:'∼',     simeq:'≃',   cong:'≅',   equiv:'≡',
  propto:'∝',  ll:'≪',      gg:'≫',
  prec:'≺',    succ:'≻',    preceq:'⪯', succeq:'⪰',
  models:'⊨',  vdash:'⊢',   dashv:'⊣',
  asymp:'≍',   doteq:'≐',   fallingdotseq:'≒', risingdotseq:'≓',
  lesssim:'≲', gtrsim:'≳',  lessgtr:'≶',gtrless:'≷',
  lesseqgtr:'⋚',gtreqless:'⋛',
  mid:'∣',     nmid:'∤',    nleq:'≰',   ngeq:'≱',
  nprec:'⊀',   nsucc:'⊁',   nsim:'≁',   ncong:'≇',
};

const ARROWS = {
  // Standard
  to:'→',           rightarrow:'→',      Rightarrow:'⇒',
  leftarrow:'←',    gets:'←',            Leftarrow:'⇐',
  leftrightarrow:'↔',Leftrightarrow:'⇔',
  uparrow:'↑',      Uparrow:'⇑',
  downarrow:'↓',    Downarrow:'⇓',
  updownarrow:'↕',  Updownarrow:'⇕',
  nearrow:'↗',      searrow:'↘',         nwarrow:'↖',   swarrow:'↙',
  mapsto:'↦',       longmapsto:'⟼',
  longrightarrow:'⟶',longleftarrow:'⟵', longleftrightarrow:'⟷',
  Longrightarrow:'⟹',Longleftarrow:'⟸',Longleftrightarrow:'⟺',
  // implies / iff  ← explicitly requested
  implies:'⟹',     impliedby:'⟸',       iff:'⟺',
  // Harpoons
  rightharpoonup:'⇀',  rightharpoondown:'⇁',
  leftharpoonup:'↼',   leftharpoondown:'↽',
  rightleftharpoons:'⇌',leftrightharpoons:'⇋',
  upharpoonright:'↾',  upharpoonleft:'↿',
  downharpoonright:'⇂',downharpoonleft:'⇃',
  // Hooks & misc
  hookrightarrow:'↪',  hookleftarrow:'↩',
  looparrowright:'↬',  looparrowleft:'↫',
  curvearrowright:'↷', curvearrowleft:'↶',
  circlearrowright:'↻',circlearrowleft:'↺',
  dashrightarrow:'⇢',  dashleftarrow:'⇠',
  rightsquigarrow:'↝', leftrightsquigarrow:'↭',
  twoheadrightarrow:'↠',twoheadleftarrow:'↞',
  rightarrowtail:'↣',  leftarrowtail:'↢',
};

const MISC = {
  langle:'⟨',   rangle:'⟩',
  lceil:'⌈',    rceil:'⌉',
  lfloor:'⌊',   rfloor:'⌋',
  Vert:'‖',     vert:'|',
  quad:'\u2003',qquad:'\u2003\u2003',
  ',':'\u2009', ';':'\u2004',   // thin/medium spaces
  '!':'',                        // negative space → remove
  therefore:'∴',because:'∵',
  checkmark:'✓',square:'□',     blacksquare:'■',
  diamond:'◇',  lozenge:'◊',
  flat:'♭',     natural:'♮',    sharp:'♯',
  clubsuit:'♣', diamondsuit:'♦',heartsuit:'♥',spadesuit:'♠',
  // Degree — ° and temperature
  degree:'°',   circ:'°',       // \circ alone → °; special-cased below for °C/°F/°K
  prime:'′',    dprime:'″',     backprime:'‵',
  // Blackboard bold
  'mathbb{R}':'ℝ','mathbb{Z}':'ℤ','mathbb{N}':'ℕ',
  'mathbb{Q}':'ℚ','mathbb{C}':'ℂ','mathbb{F}':'𝔽',
};

//Merges all objects together into one new combined object
const ALL_SYMBOLS = Object.assign({}, GREEK, OPERATORS, RELATIONS, ARROWS, MISC)

// ── Vulgar fractions (common ones with dedicated Unicode chars) ──
const VULGAR_FRACTIONS = {
  '1,2':'½', '1,3':'⅓', '2,3':'⅔',
  '1,4':'¼', '3,4':'¾',
  '1,5':'⅕', '2,5':'⅖', '3,5':'⅗', '4,5':'⅘',
  '1,6':'⅙', '5,6':'⅚',
  '1,7':'⅐',
  '1,8':'⅛', '3,8':'⅜', '5,8':'⅝', '7,8':'⅞',
  '1,9':'⅑',
  '1,10':'⅒',
};

// ── Superscript map ──
const SUP_MAP = {
  '0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹',
  '+':'⁺','-':'⁻','=':'⁼','(':'⁽',')':'⁾',
  'a':'ᵃ','b':'ᵇ','c':'ᶜ','d':'ᵈ','e':'ᵉ','f':'ᶠ','g':'ᵍ','h':'ʰ','i':'ⁱ','j':'ʲ',
  'k':'ᵏ','l':'ˡ','m':'ᵐ','n':'ⁿ','o':'ᵒ','p':'ᵖ','r':'ʳ','s':'ˢ','t':'ᵗ',
  'u':'ᵘ','v':'ᵛ','w':'ʷ','x':'ˣ','y':'ʸ','z':'ᶻ',
}

//Subscript map
const SUB_MAP = {
  '0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉',
  '+':'₊','-':'₋','=':'₌','(':'₍',')':'₎',
  'a':'ₐ','e':'ₑ','h':'ₕ','i':'ᵢ','j':'ⱼ','k':'ₖ','l':'ₗ',
  'm':'ₘ','n':'ₙ','o':'ₒ','p':'ₚ','r':'ᵣ','s':'ₛ','t':'ₜ','u':'ᵤ','v':'ᵥ','x':'ₓ',
  // no uppercase at all — none exist in Unicode as subscript
}

// ── Helpers ──
function applyScript(str, map) {
  let result = ''
  let needsFallback = false
  for (const ch of str) {
    if (map[ch] !== undefined) {
      result += map[ch]
    } else {
      needsFallback = true
      break
    }
  }
  return needsFallback ? null : result
}

function stripBraces(s) {
  s = (s || '').trim()
  return (s.startsWith('{') && s.endsWith('}')) ? s.slice(1, -1) : s
}

function applySupScript(raw) {
  const content = stripBraces(raw)
  const inner = convertLatex(content)
  const mapped = applyScript(inner, SUP_MAP)
  if (mapped !== null) return mapped
  return inner.length === 1 ? `^${inner}` : `^(${inner})`
}

function applySubScript(raw) {
  const content = stripBraces(raw)
  const inner = convertLatex(content)
  const mapped = applyScript(inner, SUB_MAP)
  if (mapped !== null) return mapped
  return inner.length === 1 ? `_${inner}` : `_(${inner})`
}

//Core recursive converter function that handles fractions and symbol lookups
export function convertLatex(expr) {
  // Step 1: fractions (recursive)
  expr = expr.replace(
    /\\frac\{((?:[^{}]|\{[^{}]*\})*)\}\{((?:[^{}]|\{[^{}]*\})*)\}/g,
    (fullMatch, rawNum, rawDen) => {
      const num = convertLatex(rawNum)
      const den = convertLatex(rawDen)

      const vk = `${num.trim()},${den.trim()}`
      if (VULGAR_FRACTIONS[vk]) return VULGAR_FRACTIONS[vk]

      if (num.length <= 5 && den.length <= 5 && !/[+\-*/()]/.test(num + den)) {
        return `${num}/${den}`
      }

      const wrapNum = /[+\-]/.test(num) ? `(${num})` : num
      const wrapDen = /[+\-]/.test(den) ? `(${den})` : den
      return `${wrapNum}/${wrapDen}`
    }
  )

  // Step 2: superscripts (^{...} or ^x)
  expr = expr.replace(
    /\^\{((?:[^{}]|\{[^{}]*\})*)\}|\^([^{}\s\\])/g,
    (fullMatch, braced, bare) => {
      return applySupScript(braced !== undefined ? braced : bare)
    }
  )

  // Step 3: subscripts (_{...} or _x)
  expr = expr.replace(
    /_\{((?:[^{}]|\{[^{}]*\})*)\}|_([^{}\s\\])/g,
    (fullMatch, braced, bare) => {
      return applySubScript(braced !== undefined ? braced : bare)
    }
  )

  // Step 4: everything else — plain symbol lookup
  expr = expr.replace(/\\([a-zA-Z]+)/g, (match, letters) => {
    return ALL_SYMBOLS[letters] || match
  })

  return expr
}

//.docx parser
function unescapeXml(s) {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
}

function escapeXml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function extractParaText(paraXml) {
  return [...paraXml.matchAll(/<w:t(?:\s[^>]*)?>([^<]*)<\/w:t>/g)]
    .map(m => m[1]).join('')
}

function rebuildPara(paraXml, newText) {
  const rprM = paraXml.match(/<w:rPr>([\s\S]*?)<\/w:rPr>/)
  const rpr = rprM ? `<w:rPr>${rprM[1]}</w:rPr>` : ''
  const sp = (newText.includes(' ') || newText.includes('\n'))
    ? ' xml:space="preserve"' : ''
  const newRun = `<w:r>${rpr}<w:t${sp}>${escapeXml(newText)}</w:t></w:r>`
  const stripped = paraXml.replace(/<w:r\b[\s\S]*?<\/w:r>/g, '')
  return stripped.includes('</w:p>')
    ? stripped.replace('</w:p>', newRun + '</w:p>')
    : stripped + newRun
}

function hasLatex(text) {
  return /\\|[\^_]/.test(text)
}

function processXmlBody(xml) {
  return xml.replace(/<w:p\b[\s\S]*?<\/w:p>/g, (paraXml) => {
    const raw = extractParaText(paraXml)
    if (!raw) return paraXml

    const decoded = unescapeXml(raw)
    if (!hasLatex(decoded)) return paraXml

    const converted = convertLatex(decoded)
    if (converted === decoded) return paraXml

    return rebuildPara(paraXml, converted)
  })
}


export async function processDocx(fileBuffer) {
  const zip = await JSZip.loadAsync(fileBuffer)
  const originalXml = await zip.file('word/document.xml').async('string')
  const convertedXml = processXmlBody(originalXml)
  zip.file('word/document.xml', convertedXml)
  return zip.generateAsync({ type: 'nodebuffer' })
}