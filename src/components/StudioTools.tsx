import {useRef,useState} from 'react';
import {Undo2, Redo2, Share2, Save, FolderOpen, Download} from 'lucide-react';
import {download, localProject, restore, serialize, type useStudio} from './studio';
import {defaults, initialDesign, labels, zones, type Design, type PrintSide} from './ArtworkEditor';

const tool = 'inline-flex cursor-pointer items-center justify-center gap-1 rounded-lg px-2 py-2 text-xs font-medium hover:bg-slate-100 disabled:opacity-40 disabled:cursor-default';
export function StudioTools({studio}:{studio:ReturnType<typeof useStudio>}) {
  const [message,notify]=useState('');
  const file=useRef<HTMLInputElement>(null);
  const {history,undo,redo,commit}=studio;
  const project=history.current;
  async function action(kind:'save'|'load'|'share'|'export'|'open',selected?:File) {
    notify('');
    try {
      if (kind==='save') {
        await localProject(serialize(project));
        notify('Saved in this browser. Saving again replaces this draft.');
      } else if (kind==='load'||kind==='open') {
        const data=selected ? await selected.text() : await localProject();
        if (!data) return notify('No saved draft in this browser.');
        const result=await restore(data);
        commit(()=>result);
        notify('Design loaded. Undo to return to your previous design.');
      } else {
        const item=new File([serialize(project)],'WearNext-design.json',{type:'application/json'});
        if (kind==='share' && navigator.canShare?.({files:[item]})) {
          await navigator.share({files:[item],title:'WearNext design'});
        } else {
          download(item,item.name);
          notify('Send the downloaded design file to your recipient. Use Open to edit it here.');
        }
      }
    } catch(err) {
      if (err instanceof Error && err.name==='AbortError') return;
      notify(kind==='open' ? 'Choose a valid WearNext design file.' : 'Action failed. Try exporting the design file instead.');
    }
  }
  return <div className="border-b border-slate-100 px-2 pb-1">
    <div className="flex flex-wrap items-center justify-center">
      <button className={tool} disabled={!history.past.length} title="Undo" aria-label="Undo" onClick={undo}><Undo2 size={16}/></button>
      <button className={tool} disabled={!history.future.length} title="Redo" aria-label="Redo" onClick={redo}><Redo2 size={16}/></button>
      <button className={tool} onClick={()=>action('save')}><Save size={14}/>Save</button>
      <button className={tool} onClick={()=>action('load')}>Load</button>
      <button className={tool} onClick={()=>file.current?.click()}><FolderOpen size={14}/>Open</button>
      <button className={tool} onClick={()=>action('export')}><Download size={14}/>File</button>
      <button className={tool} onClick={()=>action('share')}><Share2 size={14}/>Share</button>
      <input type="file" hidden ref={file} accept=".json" onChange={e=>{
        const item=e.target.files?.[0];
        if (item) void action('open',item);
        e.target.value='';
      }}/>
    </div>
    {message && <button className="w-full rounded bg-slate-50 p-2 text-left text-xs" role="status" onClick={()=>notify('')}>{message} ×</button>}
  </div>;
}

interface Props {
  side: PrintSide;
  change:(side:PrintSide)=>void;
  index:number;
  select:(n:number)=>void;
  studio:ReturnType<typeof useStudio>;
  open:boolean;
}
export function LayerPanel({side,change,index,select,studio,open}:Props) {
  const {history:{current:{prints,config}},setPrints}=studio;
  const stack=prints[side];
  const [name,setName]=useState('');
  const [number,setNumber]=useState('');
  const apply=(next:Design[],n:number)=>{
    setPrints(p=>({...p,[side]:next.length ? next : [defaults[side]]}));
    select(Math.max(0,n));
  };
  function shift(to:number) {
    const next=stack.slice();
    next.splice(to,0,...next.splice(index,1));
    apply(next,to);
  }
  function jersey() {
    const color=parseInt(config.bodyColor.slice(1,3),16)>150?'#10233f':'#ffffff';
    const text={...initialDesign, mode:'text' as const, x:50, font:'Impact',color};
    const rows: Design[]=[];
    if(name.trim()) rows.push({...text,text:name.trim().toUpperCase().slice(0,32),size:58,y:16});
    if(number) rows.push({...text,text:number,size:54,y:55});
    const before=prints.back.filter(d=>d.image || d.text.trim());
    setPrints(p=>({...p,back:[...before,...rows]}));
    change('back');
    select(before.length);
    setName('');
    setNumber('');
  }
  return <div className="space-y-2">
    <div className="grid grid-cols-3 gap-1">
      {zones.map((z,i)=><button key={z} aria-pressed={side===z} disabled={open&&i>1}
        className={tool+' border border-slate-200 aria-pressed:bg-[#0B1F3A] aria-pressed:text-white'}
        onClick={()=>change(z)}>{labels[i]}</button>)}
    </div>
    {open && <p className="text-xs">Arm prints are hidden on sleeveless styles.</p>}
    <details className="rounded-lg bg-slate-50 px-3 py-2 text-xs">
      <summary className="cursor-pointer font-semibold">Team name &amp; jersey number</summary>
      <div className="mt-2 flex gap-1">
        <input aria-label="Team name" className="min-w-0 flex-1 rounded border border-slate-200 bg-white px-2" placeholder="Name" maxLength={20} value={name} onChange={e=>setName(e.target.value)}/>
        <input aria-label="Jersey number" className="w-14 rounded border border-slate-200 bg-white px-2" placeholder="00" inputMode="numeric" value={number} onChange={e=>setNumber(e.target.value.replace(/\D/g,'').slice(0,3))}/>
        <button className={tool} disabled={(!name.trim()&&!number)||prints.back.length>98} onClick={jersey}>Add to back</button>
      </div>
    </details>
    <div className="rounded-xl border border-slate-200 p-2">
      <div className="flex flex-wrap items-center justify-between">
        <strong className="px-1 text-xs">Layers · {stack.length}</strong>
        <button className={tool} disabled={stack.length>=100} onClick={()=>apply([...stack,defaults[side]],stack.length)}>+ Layer</button>
        <button className={tool} disabled={stack.length>=100} onClick={()=>apply([...stack,{...stack[index],y:(stack[index].y+10)%95}],stack.length)}>Copy</button>
        <button className={tool} disabled={index===stack.length-1} onClick={()=>shift(index+1)}>Raise</button>
        <button className={tool} disabled={!index} onClick={()=>shift(index-1)}>Lower</button>
        <button className={tool+' text-red-700'} onClick={()=>apply(stack.filter((_,i)=>i!==index),index-1)}>Delete</button>
      </div>
      <div className="flex gap-1 overflow-x-auto">
        {stack.map((d,i)=><button key={i} onClick={()=>select(i)} aria-pressed={i===index}
          className="max-w-40 shrink-0 cursor-pointer truncate rounded-md bg-slate-50 px-3 py-1.5 text-xs aria-pressed:bg-orange-50 aria-pressed:text-orange-800">
          {i+1} · {d.mode==='text'?d.text||'Text':d.image?.name||'New artwork'}
        </button>)}
      </div>
    </div>
  </div>;
}
