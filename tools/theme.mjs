// Each pair is [light, dark]. Status colours stay stable when the accent changes.
const neutral = {
  text:                ['#202632', '#EBF0F7'],
  'text-variant':      ['#485569', '#B5C1D1'],
  outline:             ['#626F81', '#9FAFC3'],
  'outline-variant':   ['#DFE4EB', '#394453'],
  warn:                ['#864608', '#F4BA79'],
  'on-warn':           ['#FFFFFF', '#341F0B'],
  error:               ['#AD2B43', '#FFA3B0'],
  'error-container':   ['#FCE6E9', '#522530'],
  'inverse-surface':    ['#232C39', '#E5EAF2'],
  'on-inverse-surface': ['#F6F8FC', '#202632'],
  'graph-waiting':      ['#F4DFBC', '#473722'],
  'graph-done':         ['#EEF0F3', '#252D36'],
};

// Independent of accent: increasing contrast must never replace the selected hue.
const enhanced = {
  text: ['#101621', '#FFFFFF'], 'text-variant': ['#303C4D', '#DAE3EF'],
  outline: ['#414F64', '#CBDAEC'], 'outline-variant': ['#AFB9C8', '#66778C'],
  'graph-done': ['#FAFBFC', '#1C242E'],
};

function tokens(pairs, mode) {
  return Object.fromEntries(Object.entries(pairs).map(([key, pair]) => [key, pair[mode]]));
}

// Deliberately different chart series for each accent so two categories never share a hue.
const accents = [
  {
    id: 'cobalt', name: { zh: '钴蓝', en: 'Cobalt' },
    surfaces: {
      surface: ['#F1F4F8', '#10151C'], 'surface-low': ['#F8FAFD', '#181F29'],
      group: ['#FFFFFF', '#202936'], 'surface-container': ['#E7ECF3', '#273343'],
      'surface-high': ['#DFE6EF', '#313E50'],
    },
    primary: ['#214FB6', '#9BBCFF'], ink: ['#123270', '#102B59'],
    container: ['#E3EBFF', '#203457'], selection: ['#C9DCFF', '#2B4C80'],
    ready: ['#A6C8F7', '#254D81'], edge: ['#5676AD', '#809FCC'], rail: ['#627DAF', '#839FCF'],
    chart: [['#A35621', '#EDAB7A'], ['#147263', '#79CCB4'], ['#7455A4', '#C2A6FA'], ['#AC405F', '#F295AD']],
  },
  {
    id: 'graphite', name: { zh: '石墨', en: 'Graphite' },
    surfaces: {
      surface: ['#F2F3F5', '#121416'], 'surface-low': ['#F9FAFB', '#1C1F23'],
      group: ['#FFFFFF', '#25292F'], 'surface-container': ['#E9EBEE', '#2E333A'],
      'surface-high': ['#E1E4E9', '#383E47'],
    },
    primary: ['#374151', '#D3DAE5'], ink: ['#263243', '#222C3A'],
    container: ['#E2E7EE', '#313C4C'], selection: ['#C7D3E2', '#46566C'],
    ready: ['#B5C3D5', '#414F64'], edge: ['#657389', '#96A6BD'], rail: ['#727E90', '#A1ADBD'],
    chart: [['#9B5924', '#E4AE7E'], ['#227360', '#84C8B1'], ['#3E65A2', '#87AFEF'], ['#994C6C', '#DE94B8']],
  },
  {
    id: 'pine', name: { zh: '松针', en: 'Pine' },
    surfaces: {
      surface: ['#EFF5F2', '#0F1716'], 'surface-low': ['#F7FBF9', '#182220'],
      group: ['#FFFFFF', '#202C29'], 'surface-container': ['#E4EEE9', '#263734'],
      'surface-high': ['#DBE7E1', '#30423E'],
    },
    primary: ['#176451', '#86D4BC'], ink: ['#093D30', '#092F25'],
    container: ['#DDF2EB', '#153E35'], selection: ['#BCE6D7', '#20594B'],
    ready: ['#8FCEB7', '#145442'], edge: ['#447D70', '#74AD9C'], rail: ['#4D8476', '#72B6A2'],
    chart: [['#A35326', '#EAA66F'], ['#365EAA', '#93B6F5'], ['#75529B', '#C4A5F0'], ['#A63B62', '#F89CB9']],
  },
  {
    id: 'iris', name: { zh: '鸢尾', en: 'Iris' },
    surfaces: {
      surface: ['#F4F2F8', '#15131D'], 'surface-low': ['#FAF9FD', '#1E1C29'],
      group: ['#FFFFFF', '#292635'], 'surface-container': ['#ECE9F3', '#332F42'],
      'surface-high': ['#E5E1EF', '#403B50'],
    },
    primary: ['#5C4BA8', '#BCB0FF'], ink: ['#362775', '#271F53'],
    container: ['#ECE8FF', '#332D59'], selection: ['#DAD1FC', '#493D79'],
    ready: ['#C6B8F6', '#4D4380'], edge: ['#776AAA', '#A093D6'], rail: ['#7D73AC', '#A69ACF'],
    chart: [['#9E561F', '#F1B06C'], ['#136F60', '#72CBAF'], ['#245FA5', '#8BBDFE'], ['#AA4059', '#F19AAC']],
  },
];

function accentTokens(a, mode) {
  const [light, dark] = a.primary;
  const surfaces = tokens(a.surfaces, mode);
  // All four gradient stops must match the canvas, even after switching accents.
  for (let i = 1; i <= 4; ++i) surfaces[`background-${i}`] = surfaces.surface;
  return {
    ...surfaces,
    primary: a.primary[mode], 'on-primary': mode ? a.ink[1] : '#FFFFFF',
    'primary-container': a.container[mode],
    'on-primary-container': mode ? '#F2F5FA' : a.ink[0],
    selection: a.selection[mode], 'on-selection': mode ? '#FAFBFF' : a.ink[0],
    'inverse-primary': mode ? light : dark,
    rail: a.rail[mode], 'graph-ready': a.ready[mode], 'graph-edge': a.edge[mode],
    'chart-1': a.primary[mode],
    ...Object.fromEntries(a.chart.map((pair, i) => [`chart-${i + 2}`, pair[mode]])),
  };
}

function palette(mode) {
  return { ...tokens(neutral, mode), ...accentTokens(accents[0], mode) };
}

const style = {
  radius: { card: 8, control: 6, dialog: 12 },
  cards: 'inset', edge: 'line', separators: 'inset', controls: 'plain',
  title: { weight: 600, tracking: 0 }, text: { weight: 400, leading: 'standard' },
  icons: 'regular', rows: { look: 'list', density: 'compact', done: 'both' },
  checkbox: { shape: 'rounded', stroke: 2, mark: 'fill' },
  bar: { look: 'solid', marker: 'underline' }, panels: 'solid',
  buttons: 'filled', inputs: 'outlined', badges: 'outlined', today: 'outline',
  graph: { radius: 6, edges: 'elbow', width: 2 },
  motion: { look: 'plain', speed: 110 }, done: 'none',
};

// In the host, selecting the first choice restores the base instead of applying a patch.
function setting(id, zh, en, choices, patch) {
  return { id, name: { zh, en }, choices: choices.map(([value, zh, en], index) => ({
    id: value, name: { zh, en }, ...(index ? { style: patch(value) } : {}),
  })) };
}

const options = [
  { id: 'accent', name: { zh: '强调色', en: 'Accent' }, choices: accents.map((a, i) => ({
    id: a.id, name: a.name, ...(i ? { light: accentTokens(a, 0), dark: accentTokens(a, 1) } : {}),
  })) },
  setting('density', '事项间距', 'Row spacing', [
    ['compact', '紧凑', 'Compact'], ['standard', '标准', 'Standard'], ['relaxed', '舒展', 'Relaxed'],
  ], density => ({ rows: { density }, ...(density === 'relaxed' ? { text: { leading: 'relaxed' } } : {}) })),
  setting('completed', '已完成事项', 'Completed tasks', [
    ['both', '划线并淡化', 'Strike and fade'], ['strike', '仅划线', 'Strike only'], ['fade', '仅淡化', 'Fade only'],
  ], done => ({ rows: { done } })),
  setting('shape', '勾选框', 'Checkbox', [
    ['rounded', '小圆角方形', 'Rounded square'], ['square', '直角方形', 'Square'],
  ], shape => ({ checkbox: { shape } })),
  setting('effect', '完成动效', 'Completion effect', [
    ['none', '即时完成', 'Instant'], ['pop', '轻微弹跳', 'Pop'], ['ink', '墨迹划线', 'Ink'],
  ], done => ({ done })),
];

// NextTodo caps each theme at 256 combinations. Preserve all 216 original
// combinations; the reading preset uses strike-only and instant completion.
const enhancedOptions = [
  ...options.filter(option => ['accent', 'density', 'shape'].includes(option.id)),
  setting('separators', '列表分隔线', 'Row dividers', [
    ['full', '通栏', 'Full width'], ['inset', '对齐文字', 'Inset'],
  ], separators => ({ separators })),
  setting('edges', '关系图连线', 'Graph connectors', [
    ['elbow', '直角', 'Right angles'], ['curved', '曲线', 'Curves'],
  ], edges => ({ graph: { edges } })),
];

const name = { zh: '精工', en: 'Precision' };
export function manifest(version, icons) {
  const standard = {
    id: 'precision', name, base: 'plain', light: palette(0), dark: palette(1), style,
    folders: {
      red: '#C74B5C', orange: '#C56839', amber: '#BB792B', yellow: '#B09328', lime: '#79923A',
      green: '#408B5D', teal: '#23877A', cyan: '#2286A3', blue: '#3D73C9', indigo: '#5661B6',
      purple: '#895EB5', pink: '#BB5187', brown: '#966A50', gray: '#717E91',
    },
    icons, sounds: { done: 'sounds/done.wav' }, options,
  };
  return {
    name, version, api: '1.4',
    description: {
      zh: '紧凑清单与分层关系图，四套明暗配色，含对比度更高的「精工 · 增强」。',
      en: 'Compact lists and clear graph states in four light and dark palettes, including higher-contrast Precision Enhanced.',
    },
    author: { name: 'Oahgnoh', url: 'https://github.com/Oahgnoh' },
    categories: ['theme'], screens: ['phone', 'computer'], icon: 'icon.svg',
    screenshots: ['screenshots/light.png', 'screenshots/dark.png', 'screenshots/graph.png', 'screenshots/accents.png'],
    themes: [standard, {
      ...standard, id: 'precision-enhanced', name: { zh: '精工 · 增强', en: 'Precision Enhanced' },
      light: { ...standard.light, ...tokens(enhanced, 0) },
      dark: { ...standard.dark, ...tokens(enhanced, 1) },
      style: { ...style, rows: { ...style.rows, done: 'strike' }, separators: 'full' },
      options: enhancedOptions,
    }],
  };
}
