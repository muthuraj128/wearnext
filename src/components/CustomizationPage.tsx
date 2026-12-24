import {labelNotes} from './labelDetails';
import { fabricSwatch } from './fabric';
import {useStudio,original} from './studio';
import {StudioTools,LayerPanel} from './StudioTools';
import {PaletteIdeas} from './PaletteIdeas';
import { ArtworkEditor, hasArt, type PrintSide } from './ArtworkEditor';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CircleDot,
  Grid2x2,
  ImagePlus,
  Layers,
  Palette,
  RotateCcw,
  Scissors,
  Search,
  Send,
  Shirt,
  Tag,
  X,
} from 'lucide-react';
import {
  BUTTON_OPTIONS,
  COLLAR_OPTIONS,
  COLOR_ZONES,

  FABRIC_OPTIONS,
  FABRIC_SHADES,
  FIT_OPTIONS,
  LABEL_OPTIONS,
  LOGO_METHODS,
  SHADE_FAMILIES,
  SLEEVE_OPTIONS,
  type ColorZone,
  type FabricShade,
  type TShirtConfig,
} from '../data/customization';
import { TShirt3DViewer } from './TShirt3DViewer';

type OptionPanelId =
  | 'colors'
  | 'collar'
  | 'sleeves'
  | 'buttons'
  | 'fabric'
  | 'logo'
  | 'fit'
  | 'labels';

interface CustomizationPageProps {
  onGoHome: () => void;
  onGoQuote: () => void;
}

const OPTION_TABS: Array<{ id: OptionPanelId; label: string; icon: typeof Shirt }> = [
  { id: 'colors', label: 'Shades', icon: Palette },
  { id: 'collar', label: 'Collar', icon: Shirt },
  { id: 'sleeves', label: 'Sleeves', icon: Layers },
  { id: 'buttons', label: 'Buttons', icon: CircleDot },
  { id: 'fabric', label: 'Fabric', icon: Grid2x2 },
  { id: 'logo', label: 'Logo & Art', icon: ImagePlus },
  { id: 'fit', label: 'Fit', icon: Scissors },
  { id: 'labels', label: 'Labels', icon: Tag },
];

const STYLES = [
  ['Crew', 'crew', 'half'],
  ['V-neck', 'vneck', 'half'],
  ['Polo', 'polo', 'half-tipping'],
  ['Sleeveless', 'vneck', 'sleeveless'],
  ['Tank', 'crew', 'tank'],
  ['Hoodie', 'hood', 'full-rib'],
  ['Long sleeve', 'crew', 'full'],
] as const;

const PRESETS: Array<{
  name: string;
  colors: Pick<
    TShirtConfig,
    'bodyColor' | 'sleevesColor' | 'collarColor' | 'cuffsColor' | 'innerColor'
  >;
}> = [
  {
    name: 'WearNEXT',
    colors: {
      bodyColor: '#F5F6F8',
      sleevesColor: '#0B1F3A',
      collarColor: '#0B1F3A',
      cuffsColor: '#F26522',
      innerColor: '#F26522',
    },
  },
  {
    name: 'Navy',
    colors: {
      bodyColor: '#0B1F3A',
      sleevesColor: '#0B1F3A',
      collarColor: '#173A63',
      cuffsColor: '#F26522',
      innerColor: '#F26522',
    },
  },
  {
    name: 'Royal',
    colors: {
      bodyColor: '#1E5AA8',
      sleevesColor: '#0B1F3A',
      collarColor: '#0B1F3A',
      cuffsColor: '#FFFFFF',
      innerColor: '#F4B400',
    },
  },
  {
    name: 'Charcoal',
    colors: {
      bodyColor: '#32373F',
      sleevesColor: '#212327',
      collarColor: '#212327',
      cuffsColor: '#B4885A',
      innerColor: '#B4885A',
    },
  },
  {
    name: 'Orange',
    colors: {
      bodyColor: '#F26522',
      sleevesColor: '#0B1F3A',
      collarColor: '#0B1F3A',
      cuffsColor: '#FFFFFF',
      innerColor: '#FFFFFF',
    },
  },
];

const LIGHT_HEXES = new Set([
  '#FFFFFF',
  '#FAFAFC',
  '#F5F6F8',
  '#F0F1F4',
  '#F8F6F0',
  '#F3EFE6',
  '#F0E9DA',
  '#ECE4D2',
  '#EDF2F7',
  '#ECF5F2',
  '#F8EFF0',
  '#FDE000',
  '#F6E642',
  '#E4F030',
  '#D8EC2B',
  '#F6E59D',
  '#EAD498',
  '#E9E3D5',
  '#E6DCC9',
  '#EAECEF',
  '#D4E6F6',
  '#E1DAF2',
  '#F6DEE3',
]);

export function CustomizationPage({ onGoHome, onGoQuote }: CustomizationPageProps) {
  const studio=useStudio();
  const {setConfig,setPrints,history:{current:{config,prints}}}=studio;
  const [activePanel, setActivePanel] = useState<OptionPanelId>('colors');
  const [activeZone, setActiveZone] = useState<ColorZone>('body');
  const [selectedFamily, setSelectedFamily] = useState<'All' | FabricShade['family']>('All');
  const [shadeQuery, setShadeQuery] = useState('');
  const [hoveredShade, setHoveredShade] = useState<FabricShade | null>(null);
  const [zone, setSide] = useState<PrintSide>('front');
  const [selected,select]=useState(0);
  const open=['tank','sleeveless'].includes(config.sleeveStyle);
  const side=open && zone!=='front' && zone!=='back'?'front':zone;
  const index=Math.min(selected,prints[side].length-1);
  const [placing,setPlacing]=useState(false);
  useEffect(()=>setPlacing(false),[activePanel,side,index]);
  const change=(z:PrintSide)=>{setSide(z);select(0);};
  function updateLayer(n:number,patch:Partial<typeof prints.front[number]>) {
    const keys=Object.keys(patch).join(',');
    const group=/^(anchor|x,y|size|x|y|angle|opacity|text|color)$/.test(keys)?side+n+keys:undefined;
    setPrints(p=>({...p,[side]:p[side].map((d,i)=>i===n?{...d,...patch}:d)}),group);
  }
  const resetId = useRef(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const getZoneColor = (zone: ColorZone) => {
    switch (zone) {
      case 'body':
        return config.bodyColor;
      case 'sleeves':
        return config.sleevesColor;
      case 'collar':
        return config.collarColor;
      case 'cuffs':
        return config.cuffsColor;
      case 'inner':
        return config.innerColor;
    }
  };

  const setZoneColor = (zone: ColorZone, hex: string) => {
    setConfig((prev) => ({
      ...prev,
      ...(zone === 'body' && { bodyColor: hex }),
      ...(zone === 'sleeves' && { sleevesColor: hex }),
      ...(zone === 'collar' && { collarColor: hex }),
      ...(zone === 'cuffs' && { cuffsColor: hex }),
      ...(zone === 'inner' && { innerColor: hex }),
    }));
  };

  const filteredShades = useMemo(() => {
    const q = shadeQuery.trim().toLowerCase();
    return FABRIC_SHADES.filter((shade) => {
      const famOk = selectedFamily === 'All' || shade.family === selectedFamily;
      const queryOk =
        !q ||
        shade.name.toLowerCase().includes(q) ||
        shade.code.toLowerCase().includes(q) ||
        shade.hex.toLowerCase().includes(q);
      return famOk && queryOk;
    });
  }, [selectedFamily, shadeQuery]);

  const activeZoneHex = getZoneColor(activeZone);
  const activeShadeObj =
    FABRIC_SHADES.find((s) => s.hex.toLowerCase() === activeZoneHex.toLowerCase()) ?? null;

  const selectedCollar = COLLAR_OPTIONS.find((o) => o.id === config.collarStyle);
  const selectedSleeve = SLEEVE_OPTIONS.find((o) => o.id === config.sleeveStyle);
  const selectedFabric = FABRIC_OPTIONS.find((o) => o.id === config.fabricId);

  return (
    <div className="flex w-full flex-col bg-[#F5F8FC] text-[#0B1F3A] lg:h-full lg:flex-row lg:overflow-hidden">
      {/* LEFT / CENTER: Full-Screen 3D T-Shirt Studio */}
      <div className="relative flex min-h-[54vh] flex-1 flex-col overflow-hidden bg-[radial-gradient(circle_at_50%_42%,#202023_0%,#09090a_85%)] lg:h-full lg:min-h-0">
        {/* Top Floating Bar inside 3D Stage */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 pt-3 sm:px-6 sm:pt-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#0B1F3A]/12 bg-white/85 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] shadow-sm backdrop-blur-md transition-all hover:border-[#0B1F3A]/30 hover:bg-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Home
            </button>
            <div className="leading-none">
              <h1 className="font-serif text-2xl tracking-tight text-white sm:text-3xl">
                3D <span className="italic text-[#F26522]">Customizer</span>
              </h1>
            </div>
          </div>

          {/* Compact One-Click Color Presets */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {PRESETS.map((preset) => (
              <button
                key={preset.name}
                type="button"
                onClick={() => setConfig((prev) => ({ ...prev, ...preset.colors }))}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#0B1F3A]/12 bg-white/85 px-2.5 py-1 text-[11px] font-medium text-[#0B1F3A] backdrop-blur-md transition-all hover:border-[#F26522]/55 hover:bg-white"
              >
                <span className="flex -space-x-1">
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-black/20"
                    style={{ backgroundColor: preset.colors.bodyColor }}
                  />
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-black/20"
                    style={{ backgroundColor: preset.colors.sleevesColor }}
                  />
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-black/20"
                    style={{ backgroundColor: preset.colors.cuffsColor }}
                  />
                </span>
                <span className="hidden sm:inline">{preset.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mx-auto flex max-w-full flex-wrap justify-center gap-1 px-3 pt-3" aria-label="Garment styles" role="group">
          {STYLES.map(([name, collarStyle, sleeveStyle]) => (
            <button key={name} type="button"
              aria-pressed={config.collarStyle === collarStyle && config.sleeveStyle === sleeveStyle}
              onClick={() => setConfig(p => ({ ...p, collarStyle, sleeveStyle }))}
              className="cursor-pointer rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-white/80 hover:bg-white/10 aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-black">
              {name}
            </button>
          ))}
        </div>

        {/* Floating Quick Paint Zone Pills (left edge on xl desktop, top-center compact elsewhere) */}
        <div className="relative z-10 flex flex-wrap items-center justify-center gap-1.5 px-4 pt-2 xl:absolute xl:top-1/2 xl:left-5 xl:-translate-y-1/2 xl:flex-col xl:items-start xl:pt-0">
          {COLOR_ZONES.map((z) => {
            const isSelected = activeZone === z.id;
            return (
              <button
                key={z.id}
                type="button"
                onClick={() => {
                  setActiveZone(z.id);
                  setActivePanel('colors');
                }}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-semibold backdrop-blur-md transition-all ${
                  isSelected
                    ? 'border-[#F26522] bg-white/10 text-white shadow-md xl:translate-x-1'
                    : 'border-white/15 bg-white/5 text-white/80 hover:border-white/60 hover:bg-white/10'
                }`}
              >
                <span
                  className="h-3 w-3 rounded-full border border-black/20"
                  style={{ backgroundColor: getZoneColor(z.id) }}
                />
                {z.label}
              </button>
            );
          })}
        </div>

        {/* Massive Interactive 3D T-Shirt Canvas */}
        <div className="relative flex-1 min-h-[405px] lg:min-h-0">
          <TShirt3DViewer placing={placing && activePanel==='logo' && hasArt(prints[side][index])}
            place={anchor=>updateLayer(index,{anchor})} stopPlacing={()=>setPlacing(false)} inspect={activePanel==='labels'?'labels':activePanel==='fabric'?'fabric':null} select={select} move={(i,x,y)=>updateLayer(i,{x,y})} config={config} prints={prints} editing={activePanel === 'logo' ? side : null} />
        </div>
      </div>

      {/* RIGHT SIDEBAR: All-in-One Instant Controls & 108 Shades */}
      <aside className="flex w-full shrink-0 flex-col border-t border-[#0B1F3A]/10 bg-white lg:h-full lg:w-[410px] lg:border-t-0 lg:border-l xl:w-[450px]">
        {/* 8-Tool Icon Grid (Compact, Zero-Scroll Access) */}
        <div className="grid grid-cols-4 gap-1.5 border-b border-[#0B1F3A]/8 bg-[#FAFCFF] p-3">
          {OPTION_TABS.map(({ id, label, icon: Icon }) => {
            const isActive = activePanel === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActivePanel(id)}
                className={`flex cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border px-2 py-2 text-[11px] font-semibold transition-all duration-150 ${
                  isActive
                    ? 'border-[#F26522] bg-[#0B1F3A] text-white shadow-sm'
                    : 'border-transparent bg-white text-[#4B5C70] hover:border-[#0B1F3A]/12 hover:text-[#0B1F3A]'
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${isActive ? 'text-[#F26522]' : 'text-[#F26522]'}`}
                  strokeWidth={2}
                />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        <StudioTools studio={studio}/>
        {/* Scrollable Active Control Panel Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5">
          {/* 1. SHADES (108 swatches right next to 3D shirt!) */}
          {activePanel === 'colors' && (
            <div className="space-y-3.5">
              <PaletteIdeas config={config} prints={prints} apply={patch=>setConfig(c=>({...c,...patch}))}/>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="font-serif text-2xl leading-none text-[#0B1F3A]">
                    Shade Card <span className="italic text-[#F26522]">(108)</span>
                  </h2>
                  <p className="mt-1 text-[11px] text-[#4B5C70]">
                    Painting:{' '}
                    <strong className="text-[#0B1F3A]">
                      {COLOR_ZONES.find((z) => z.id === activeZone)?.label}
                    </strong>
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#0B1F3A]/10 bg-[#F5F8FC] px-3 py-1 text-[11px]">
                  <span
                    className="h-4 w-4 rounded-full border border-black/15"
                    style={{
                      backgroundColor: (hoveredShade ?? activeShadeObj)?.hex ?? activeZoneHex,
                    }}
                  />
                  <span className="font-bold text-[#0B1F3A]">
                    {(hoveredShade ?? activeShadeObj)?.code ?? activeZoneHex}
                  </span>
                </div>
              </div>

              {/* Search Input */}
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#4B5C70]" />
                <input
                  type="text"
                  placeholder="Search shade name, code or hex..."
                  value={shadeQuery}
                  onChange={(e) => setShadeQuery(e.target.value)}
                  className="w-full rounded-full border border-[#0B1F3A]/12 bg-[#F5F8FC] py-2 pr-8 pl-9 text-xs text-[#0B1F3A] placeholder:text-[#4B5C70]/70 focus:border-[#F26522] focus:bg-white focus:outline-none"
                />
                {shadeQuery && (
                  <button
                    type="button"
                    onClick={() => setShadeQuery('')}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer text-[#4B5C70] hover:text-[#0B1F3A]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Color Family Pills */}
              <div className="flex flex-wrap gap-1.5">
                {SHADE_FAMILIES.map((family) => {
                  const isActive = selectedFamily === family;
                  const shortLabel =
                    family === 'All'
                      ? 'All'
                      : family.split(' ')[0];
                  return (
                    <button
                      key={family}
                      type="button"
                      onClick={() => setSelectedFamily(family)}
                      className={`cursor-pointer rounded-full px-2.5 py-1 text-[10px] font-semibold transition-all ${
                        isActive
                          ? 'bg-[#F26522] text-white'
                          : 'bg-[#F2F5F9] text-[#4B5C70] hover:bg-[#E5EBF3] hover:text-[#0B1F3A]'
                      }`}
                    >
                      {shortLabel}
                    </button>
                  );
                })}
              </div>

              {/* Active Shade Name Banner */}
              <div className="flex items-center justify-between rounded-xl bg-[#F5F8FC] px-3 py-2 text-xs">
                <span className="font-semibold text-[#0B1F3A]">
                  {(hoveredShade ?? activeShadeObj)?.name ?? 'Custom Color'}
                </span>
                <span className="font-mono text-[11px] text-[#4B5C70]">
                  {(hoveredShade ?? activeShadeObj)?.hex ?? activeZoneHex}
                </span>
              </div>

              {/* 108 Interactive Swatches Grid */}
              <div className="grid grid-cols-6 gap-2">
                {filteredShades.map((shade) => {
                  const isSelected =
                    activeZoneHex.toLowerCase() === shade.hex.toLowerCase();
                  return (
                    <button
                      key={shade.code}
                      type="button"
                      title={`${shade.name} (${shade.code}) — ${shade.hex}`}
                      onMouseEnter={() => setHoveredShade(shade)}
                      onMouseLeave={() => setHoveredShade(null)}
                      onClick={() => setZoneColor(activeZone, shade.hex)}
                      className={`group flex aspect-square cursor-pointer items-center justify-center rounded-lg border transition-all duration-100 hover:scale-110 ${
                        isSelected
                          ? 'border-[#F26522] ring-2 ring-[#F26522]/60 ring-offset-1'
                          : 'border-black/12'
                      }`}
                      style={{ backgroundColor: shade.hex }}
                    >
                      {isSelected && (
                        <Check
                          className="h-4 w-4"
                          style={{
                            color: LIGHT_HEXES.has(shade.hex) ? '#0B1F3A' : '#FFFFFF',
                          }}
                          strokeWidth={3}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 2. COLLAR */}
          {activePanel === 'collar' && (
            <div className="space-y-3">
              <h2 className="font-serif text-2xl text-[#0B1F3A]">
                Collar <span className="italic text-[#F26522]">Styles</span>
              </h2>
              <div className="space-y-2">
                {COLLAR_OPTIONS.map((opt) => {
                  const active = config.collarStyle === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setConfig((p) => ({ ...p, collarStyle: opt.id }))}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border p-3.5 text-left transition-all ${
                        active
                          ? 'border-[#F26522] bg-[#0B1F3A] text-white shadow-sm'
                          : 'border-[#0B1F3A]/10 bg-[#F8FAFC] text-[#0B1F3A] hover:border-[#F26522]/45 hover:bg-white'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-bold">{opt.label}</p>
                        <p
                          className={`mt-0.5 text-xs ${active ? 'text-white/75' : 'text-[#4B5C70]'}`}
                        >
                          {opt.detail}
                        </p>
                      </div>
                      {active && <Check className="h-4 w-4 shrink-0 text-[#F26522]" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 3. SLEEVES */}
          {activePanel === 'sleeves' && (
            <div className="space-y-3">
              <h2 className="font-serif text-2xl text-[#0B1F3A]">
                Sleeve <span className="italic text-[#F26522]">Options</span>
              </h2>
              <div className="space-y-2">
                {SLEEVE_OPTIONS.map((opt) => {
                  const active = config.sleeveStyle === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setConfig((p) => ({ ...p, sleeveStyle: opt.id }))}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border p-3.5 text-left transition-all ${
                        active
                          ? 'border-[#F26522] bg-[#0B1F3A] text-white shadow-sm'
                          : 'border-[#0B1F3A]/10 bg-[#F8FAFC] text-[#0B1F3A] hover:border-[#F26522]/45 hover:bg-white'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-bold">{opt.label}</p>
                        <p
                          className={`mt-0.5 text-xs ${active ? 'text-white/75' : 'text-[#4B5C70]'}`}
                        >
                          {opt.detail}
                        </p>
                      </div>
                      {active && <Check className="h-4 w-4 shrink-0 text-[#F26522]" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 4. BUTTONS */}
          {activePanel === 'buttons' && (
            <div className="space-y-3">
              <h2 className="font-serif text-2xl text-[#0B1F3A]">
                Buttons &amp; <span className="italic text-[#F26522]">Placket</span>
              </h2>
              <div className="space-y-2.5">
                {BUTTON_OPTIONS.map((opt) => {
                  const active = config.buttonStyle === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setConfig((p) => ({ ...p, buttonStyle: opt.id }))}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border p-3.5 text-left transition-all ${
                        active
                          ? 'border-[#F26522] bg-[#0B1F3A] text-white shadow-sm'
                          : 'border-[#0B1F3A]/10 bg-[#F8FAFC] text-[#0B1F3A] hover:border-[#F26522]/45 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="h-7 w-7 rounded-full border-2 border-black/15 shadow-inner"
                          style={{ backgroundColor: opt.color }}
                        />
                        <div>
                          <p className="text-sm font-bold">{opt.label}</p>
                          <p
                            className={`text-xs ${active ? 'text-white/70' : 'text-[#4B5C70]'}`}
                          >
                            {opt.count === 0 ? 'Concealed clean finish' : `${opt.count} buttons`}
                          </p>
                        </div>
                      </div>
                      {active && <Check className="h-4 w-4 shrink-0 text-[#F26522]" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 5. FABRIC */}
          {activePanel === 'fabric' && (
            <div className="space-y-3">
              <h2 className="font-serif text-2xl text-[#0B1F3A]">
                Fabrics &amp; <span className="italic text-[#F26522]">GSM</span>
              </h2>
              <div className="space-y-2">
                {FABRIC_OPTIONS.map((opt) => {
                  const active = config.fabricId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setConfig((p) => ({ ...p, fabricId: opt.id }))}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border p-3.5 text-left transition-all ${
                        active
                          ? 'border-[#F26522] bg-[#0B1F3A] text-white shadow-sm'
                          : 'border-[#0B1F3A]/10 bg-[#F8FAFC] text-[#0B1F3A] hover:border-[#F26522]/45 hover:bg-white'
                      }`}
                    >
                      <img alt="" className="mr-3 h-14 w-14 rounded-lg border border-black/10 object-none" src={fabricSwatch(opt.id)} />
                      <div className="flex-1">
                        <p className="text-sm font-bold">{opt.label}</p>
                        <p
                          className={`mt-0.5 text-xs ${active ? 'text-white/75' : 'text-[#4B5C70]'}`}
                        >
                          {opt.finish}
                        </p>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                          active
                            ? 'bg-[#F26522] text-white'
                            : 'bg-[#F26522]/10 text-[#D95316]'
                        }`}
                      >
                        {opt.gsm}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 6. LOGO */}
          {activePanel === 'logo' && (
            <div className="space-y-4">
              <LayerPanel studio={studio} side={side} change={change} index={index} select={select} open={open}/>
              {hasArt(prints[side][index]) && <button type="button" aria-pressed={placing}
                className="w-full cursor-pointer rounded-xl border border-orange-400 py-2 text-sm font-semibold aria-pressed:bg-orange-100"
                onClick={()=>setPlacing(p=>!p)}>{placing?'Tap or drag on the fabric · Cancel':'Place anywhere on the shirt'}</button>}
              <ArtworkEditor
                key={side + '-' + index + '-' + resetId.current}
                side={side}
                stack={prints[side]}
                body={side==='front'||side==='back'?config.bodyColor:config.sleevesColor}
                design={prints[side][index]}
                update={patch=>updateLayer(index,patch)}
              />
              <div className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#4B5C70]">
                  Finish Method
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {LOGO_METHODS.map((m) => {
                    const active = config.logoMethod === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setConfig((prev) => ({ ...prev, logoMethod: m.id }))}
                        className={`cursor-pointer rounded-xl border p-3 text-left transition-all ${
                          active
                            ? 'border-[#F26522] bg-[#0B1F3A] text-white'
                            : 'border-[#0B1F3A]/10 bg-[#F8FAFC] text-[#0B1F3A] hover:border-[#F26522]/45'
                        }`}
                      >
                        <p className="text-xs font-bold">{m.label}</p>
                        <p
                          className={`mt-0.5 text-[10px] ${
                            active ? 'text-white/70' : 'text-[#4B5C70]'
                          }`}
                        >
                          {m.detail}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* 7. FIT */}
          {activePanel === 'fit' && (
            <div className="space-y-3">
              <h2 className="font-serif text-2xl text-[#0B1F3A]">
                Stitching &amp; <span className="italic text-[#F26522]">Fit</span>
              </h2>
              <div className="space-y-2">
                {FIT_OPTIONS.map((opt) => {
                  const active = config.fitStyle === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setConfig((p) => ({ ...p, fitStyle: opt.id }))}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border p-3.5 text-left transition-all ${
                        active
                          ? 'border-[#F26522] bg-[#0B1F3A] text-white shadow-sm'
                          : 'border-[#0B1F3A]/10 bg-[#F8FAFC] text-[#0B1F3A] hover:border-[#F26522]/45 hover:bg-white'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-bold">{opt.label}</p>
                        <p
                          className={`mt-0.5 text-xs ${active ? 'text-white/75' : 'text-[#4B5C70]'}`}
                        >
                          {opt.detail}
                        </p>
                      </div>
                      {active && <Check className="h-4 w-4 shrink-0 text-[#F26522]" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 8. LABELS */}
          {activePanel === 'labels' && (
            <div className="space-y-3">
              <h2 className="font-serif text-2xl text-[#0B1F3A]">
                Labels &amp; <span className="italic text-[#F26522]">Branding</span>
              </h2>
              <div className="space-y-2">
                {LABEL_OPTIONS.map((label,i) => {
                  const active = config.labelType === label;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setConfig((p) => ({ ...p, labelType: label }))}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border p-3.5 text-left text-sm font-semibold transition-all ${
                        active
                          ? 'border-[#F26522] bg-[#0B1F3A] text-white shadow-sm'
                          : 'border-[#0B1F3A]/10 bg-[#F8FAFC] text-[#0B1F3A] hover:border-[#F26522]/45 hover:bg-white'
                      }`}
                    >
                      <span>{label}<small className="mt-1 block text-xs font-normal opacity-80">{labelNotes[i]}</small></span>
                      {active && <Check className="h-4 w-4 shrink-0 text-[#F26522]" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Pinned Bottom Summary & CTA Bar */}
        <div className="border-t border-[#0B1F3A]/10 bg-[#FAFCFF] px-4 py-3.5">
          <p className="mb-2.5 truncate text-[11px] font-medium text-[#4B5C70]">
            {selectedCollar?.label} · {selectedSleeve?.label} · {selectedFabric?.label} ({selectedFabric?.gsm})
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                resetId.current++;
                studio.commit(()=>original);
                change('front');
              }}
              title="Reset design"
              className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#0B1F3A]/15 bg-white text-[#0B1F3A] transition-colors hover:border-[#0B1F3A]/40"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onGoQuote}
              className="shimmer-bar relative inline-flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-[#F26522] px-5 text-sm font-semibold text-white shadow-sm transition-transform hover:scale-[1.02] hover:bg-[#D95316]"
            >
              <Send className="h-4 w-4" />
              Request Quote
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
