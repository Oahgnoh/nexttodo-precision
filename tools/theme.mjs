// Each pair is [light, dark]. Keep the neutral surfaces stable when the accent changes.
const neutral = {
  surface:             ['#F1F3F6', '#14181E'],
  'surface-low':       ['#F8F9FB', '#181D24'],
  'surface-container': ['#E9EDF2', '#222933'],
  'surface-high':      ['#E1E6ED', '#2B3340'],
  group:               ['#FFFFFF', '#1C222B'],
  text:                ['#202632', '#E5EAF2'],
  'text-variant':      ['#485569', '#B0BBCC'],
  outline:             ['#687587', '#94A2B6'],
  'outline-variant':   ['#D8DEE7', '#36404E'],
  warn:                ['#864608', '#F4BA79'],
  'on-warn':           ['#FFFFFF', '#341F0B'],
  error:               ['#AD2B43', '#FFA3B0'],
  'error-container':   ['#FCE6E9', '#522530'],
  'inverse-surface':    ['#232C39', '#E5EAF2'],
  'on-inverse-surface': ['#F6F8FC', '#202632'],
  'graph-waiting':      ['#F7EEDD', '#3D3122'],
  'graph-done':         ['#E5EAEF', '#293039'],
};

// Deliberately different chart series for each accent so two categories never share a hue.
const accents = [
  {
    id: 'cobalt', name: { zh: '钴蓝', en: 'Cobalt' },
    primary: ['#214FB6', '#9BBCFF'], ink: ['#173B8D', '#102B59'],
    container: ['#E3EBFF', '#203457'], selection: ['#D5E3FF', '#2B426C'],
    ready: ['#DFEBFF', '#213B65'], rail: ['#627DAF', '#839FCF'],
    chart: [['#A35621', '#EDAB7A'], ['#147263', '#79CCB4'], ['#7455A4', '#C2A6FA'], ['#AC405F', '#F295AD']],
  },
  {
    id: 'graphite', name: { zh: '石墨', en: 'Graphite' },
    primary: ['#374151', '#D3DAE5'], ink: ['#263243', '#222C3A'],
    container: ['#E2E7EE', '#313C4C'], selection: ['#D1DAE7', '#3D495A'],
    ready: ['#D5DFEC', '#39485F'], rail: ['#727E90', '#A1ADBD'],
    chart: [['#9B5924', '#E4AE7E'], ['#227360', '#84C8B1'], ['#3E65A2', '#87AFEF'], ['#994C6C', '#DE94B8']],
  },
  {
    id: 'pine', name: { zh: '松针', en: 'Pine' },
    primary: ['#176451', '#86D4BC'], ink: ['#104936', '#092F25'],
    container: ['#DDF2EB', '#153E35'], selection: ['#CEEAE0', '#215044'],
    ready: ['#D6EFE6', '#19473B'], rail: ['#4D8476', '#72B6A2'],
    chart: [['#A35326', '#EAA66F'], ['#365EAA', '#93B6F5'], ['#75529B', '#C4A5F0'], ['#A63B62', '#F89CB9']],
  },
  {
    id: 'iris', name: { zh: '鸢尾', en: 'Iris' },
    primary: ['#5C4BA8', '#BCB0FF'], ink: ['#403384', '#271F53'],
    container: ['#ECE8FF', '#332D59'], selection: ['#E2DCFC', '#453B73'],
    ready: ['#E9E4FF', '#3A3268'], rail: ['#7D73AC', '#A69ACF'],
    chart: [['#9E561F', '#F1B06C'], ['#136F60', '#72CBAF'], ['#245FA5', '#8BBDFE'], ['#AA4059', '#F19AAC']],
  },
];

function accentTokens(a, mode) {
  const [light, dark] = a.primary;
  return {
    primary: a.primary[mode], 'on-primary': mode ? a.ink[1] : '#FFFFFF',
    'primary-container': a.container[mode],
    'on-primary-container': mode ? '#F2F5FA' : a.ink[0],
    selection: a.selection[mode], 'on-selection': mode ? '#FAFBFF' : a.ink[0],
    'inverse-primary': mode ? light : dark,
    rail: a.rail[mode], 'graph-ready': a.ready[mode], 'graph-edge': a.primary[mode],
    'chart-1': a.primary[mode],
    ...Object.fromEntries(a.chart.map((pair, i) => [`chart-${i + 2}`, pair[mode]])),
  };
}

function palette(mode) {
  const colors = Object.fromEntries(Object.entries(neutral).map(([key, pair]) => [key, pair[mode]]));
  // Explicitly neutralize all four gradient stops, not just the main canvas.
  for (let i = 1; i <= 4; ++i) colors[`background-${i}`] = colors.surface;
  return { ...colors, ...accentTokens(accents[0], mode) };
}

const style = {
  radius: { card: 8, control: 6, dialog: 12 },
  cards: 'inset', edge: 'line', separators: 'full', controls: 'plain',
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
  ], density => ({ rows: { density } })),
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

const name = { zh: '精工', en: 'Precision' };
export function manifest(version, icons) {
  return {
    name, version, api: '1.4',
    description: {
      zh: '紧凑列表、方形勾选框和直角关系线。钴蓝、石墨、松针、鸢尾四种强调色，明暗成对。',
      en: 'Compact lists, square checks and right-angle connectors in four light and dark accents: Cobalt, Graphite, Pine and Iris.',
    },
    author: { name: 'Oahgnoh', url: 'https://github.com/Oahgnoh' },
    categories: ['theme'], screens: ['phone', 'computer'], icon: 'icon.svg',
    screenshots: ['screenshots/light.png', 'screenshots/dark.png', 'screenshots/graph.png', 'screenshots/accents.png'],
    themes: [{
      id: 'precision', name, base: 'plain', light: palette(0), dark: palette(1), style,
      folders: {
        red: '#C74B5C', orange: '#C56839', amber: '#BB792B', yellow: '#B09328', lime: '#79923A',
        green: '#408B5D', teal: '#23877A', cyan: '#2286A3', blue: '#3D73C9', indigo: '#5661B6',
        purple: '#895EB5', pink: '#BB5187', brown: '#966A50', gray: '#717E91',
      },
      icons, sounds: { done: 'sounds/done.wav' }, options,
    }],
  };
}
