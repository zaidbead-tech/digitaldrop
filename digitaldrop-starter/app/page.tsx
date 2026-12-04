"use client";
import { useState } from "react";
import { LayoutDashboard, Store, Package, ShoppingBag, CreditCard, Settings, Plus, Search, Bell, ArrowRight, UploadCloud, ShieldCheck, X, ChartNoAxesCombined, ArrowDownToLine } from "lucide-react";

type StoreItem = { id:number; name:string; description:string; products:number };
export default function Home() {
 const [stores,setStores]=useState<StoreItem[]>([
  {id:1,name:"My First Store",description:"Your digital products store",products:0},
  {id:2,name:"my digital store",description:"A store for digital products, PDFs, templates and guides",products:0}
 ]);
 const [modal,setModal]=useState(false),[name,setName]=useState(""),[desc,setDesc]=useState(""),[msg,setMsg]=useState(""),[query,setQuery]=useState("");
 const [tab,setTab]=useState("Overview");
 function create(e:React.FormEvent){e.preventDefault();if(!name.trim())return;setStores(v=>[...v,{id:Date.now(),name:name.trim(),description:desc||"Your digital products store",products:0}]);setName("");setDesc("");setModal(false);setMsg("Added to this preview. Database saving comes in the next step.");}
 const nav=[["Overview",LayoutDashboard],["My Stores",Store],["Products",Package],["Orders",ShoppingBag],["Payouts",CreditCard],["Settings",Settings]] as const;
 return <main className="shell">
  <aside className="sidebar"><a className="brand"><i>D</i>Digital<span>Drop</span></a><small className="cap">WORKSPACE</small><div className="workspace"><b className="avatar">P</b><span><strong>Personal workspace</strong><small>Free plan</small></span>⌄</div><small className="cap manage">MANAGE</small><nav>{nav.map(([n,I])=><button key={n} className={tab===n?"selected":""} onClick={()=>setTab(n)}><I size={18}/>{n}{n==="Products"&&<small>0</small>}</button>)}</nav><div className="help"><b>Need a hand?</b><p>Find answers and get help with your store.</p><a>Visit help center →</a></div><div className="profile"><b className="avatar">O</b><span><strong>Workspace owner</strong><small>Personal account</small></span>⚙</div></aside>
  <section className="main"><header><span>Workspace　/　<strong>{tab}</strong></span><div className="topright"><label><ShieldCheck size={15}/> Secure workspace</label><button onClick={()=>setMsg("You’re all caught up.")}><Bell size={18}/></button><b className="avatar">O</b></div></header>
   <div className="content"><div className="heading"><div><small className="eyebrow">YOUR DIGITAL BUSINESS</small><h1>{tab==="Overview"?"Good evening":tab}</h1><p>Manage your digital stores, products and customer orders in one place.</p></div><button className="primary" onClick={()=>setModal(true)}><Plus size={17}/> Create store</button></div>
    <div className="stats">
     <article><div>Total stores <Store/></div><strong>{stores.length.toString().padStart(2,"0")}</strong><small>Your connected storefronts</small></article>
     <article><div>Products <Package/></div><strong>0</strong><small>Digital products listed</small></article>
     <article><div>Total sales <ChartNoAxesCombined/></div><strong>$0.00</strong><small>Sales will appear here</small></article>
     <article><div>Downloads <ArrowDownToLine/></div><strong>0</strong><small>Customer file downloads</small></article>
    </div>
    <section className="panel"><div className="panelhead"><div><h2>Your stores</h2><p>Keep each digital business organized.</p></div><button className="secondary" onClick={()=>setModal(true)}><Plus size={15}/> New store</button></div>
     <div className="toolbar"><label className="search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search stores..."/></label><small>{stores.filter(s=>(s.name+s.description).toLowerCase().includes(query.toLowerCase())).length} stores</small></div>
     {stores.filter(s=>(s.name+s.description).toLowerCase().includes(query.toLowerCase())).map(s=><div className="store" key={s.id}><div className="storeicon"><Store/></div><div className="storeinfo"><b>{s.name}</b><p>{s.description}</p><small><Package size={13}/> {s.products} products　 <i/> Setup in progress</small></div><button className="open" onClick={()=>setMsg("Store management will be connected after database integration.")}>Open store <ArrowRight size={15}/></button></div>)}
    </section>
    <div className="lower"><section className="panel"><div className="panelhead"><div><h2>Quick actions</h2><p>Pick up where you left off.</p></div></div><button className="action" onClick={()=>setMsg("Product creation will be enabled after database setup.")}><b>＋</b><span><strong>Add a product</strong><small>Create a digital listing</small></span>→</button><button className="action" onClick={()=>setMsg("Secure uploads will be enabled after private storage setup.")}><b>⇧</b><span><strong>Upload files</strong><small>PDF, ZIP and more</small></span>→</button></section>
     <section className="panel"><div className="panelhead"><div><h2>Launch checklist</h2><p>What we’ll connect next.</p></div></div>{["Whop authentication|Connect your Whop business","Database & storage|Save stores and protect files","Payments & downloads|Verify purchases before access"].map((x,i)=><div className="check" key={x}><b>{i+1}</b><span><strong>{x.split("|")[0]}</strong><small>{x.split("|")[1]}</small></span><em>Pending</em></div>)}</section></div>
    <footer>DigitalDrop · Built for digital creators <span>v0.2 preview</span></footer>
   </div>
  </section>
  {modal&&<div className="overlay" onClick={e=>{if(e.target===e.currentTarget)setModal(false)}}><form className="modal" onSubmit={create}><div className="modalhead"><div><small className="eyebrow">NEW STOREFRONT</small><h2>Create a store</h2></div><button type="button" onClick={()=>setModal(false)}><X/></button></div><label>Store name<input autoFocus required value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. My Digital Store"/></label><label>Description <small>Optional</small><textarea value={desc} onChange={e=>setDesc(e.target.value)} placeholder="What will you sell in this store?"/></label><div className="modalactions"><button type="button" className="secondary" onClick={()=>setModal(false)}>Cancel</button><button className="primary">＋ Create store</button></div><p className="note">Preview only: database persistence is the next integration step.</p></form></div>}
  {msg&&<div className="toast">{msg}<button onClick={()=>setMsg("")}><X size={15}/></button></div>}
 </main>;
}
