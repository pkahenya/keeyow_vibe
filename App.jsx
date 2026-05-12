import { useState, useEffect } from 'react';

const B='#B04F08',CR='#FAF7F2',CR2='#F0E8DC',CH='#1A1A1A',CH2='#3A3A3A',MU='#8A8480',WH='#FFFFFF',RF='#CC3333',GR='#1E7A4A';

const FEED=[
  {id:1,user:'wanjiku_m',ini:'W',ic:B,estate:'Ruaka',prop:'Jade Court Apts',time:'2h',type:'review',rating:2,flag:true,text:"AVOID. Water off for 5 days and caretaker not picking calls. Told us 24hr water when we moved in — average is 3 days a week if lucky.",tags:['water-issues','bad-management'],likes:234,comments:67},
  {id:2,user:'brian_kip',ini:'B',ic:'#2D6A4E',estate:'Kilimani',time:'4h',type:'question',flag:false,text:"Anyone know the best ISP in Kilimani? Moving next month. Comparing Safaricom Home Fibre vs Zuku. Security seems great here.",tags:['internet','kilimani'],likes:45,comments:38},
  {id:3,user:'grace_diaspora',ini:'G',ic:'#4A3FA0',estate:'Westlands',prop:'The Mark Westlands',time:'6h',type:'review',rating:5,flag:false,verified:true,text:"Moved back from the UK and keeyow reviews saved me from 2 horror apartments. Borehole water so rarely off. Worth the premium.",tags:['westlands','diaspora'],likes:512,comments:134},
  {id:4,user:'nairobi_watch',ini:'N',ic:'#C47A2A',estate:'Rongai',time:'8h',type:'alert',flag:false,text:"ALERT: Flooding on Rongai Rd near Total petrol station after last night's rains. Matatus diverting. Expect delays AM commute.",tags:['flooding','rongai-alerts'],likes:891,comments:203},
];

const ESTATES=[
  {name:'Kilimani',score:4.2,water:3.8,safety:4.5,rent:'35–80k',reviews:234,tag:'Trending',color:B},
  {name:'Westlands',score:4.4,water:4.1,safety:4.2,rent:'45–120k',reviews:189,tag:'Top rated',color:'#185FA5'},
  {name:'Ruaka',score:3.6,water:2.8,safety:3.9,rent:'15–35k',reviews:312,tag:'Active',color:'#854F0B'},
  {name:'South B',score:3.8,water:3.5,safety:3.7,rent:'20–45k',reviews:156,tag:'Nearby',color:GR},
  {name:'Syokimau',score:4.0,water:3.6,safety:4.3,rent:'18–40k',reviews:278,tag:'Rising',color:'#4A3FA0'},
  {name:'Rongai',score:3.4,water:3.2,safety:3.5,rent:'12–28k',reviews:198,tag:'Issues',color:'#A32D2D'},
];

const COMMUNITIES=[
  {estate:'Ruaka',members:1203,posts:47,last:'5 min ago',topic:'Water back after 3 days?',hot:true},
  {estate:'Kilimani',members:2891,posts:23,last:'12 min ago',topic:'Best jikos near Yaya Centre',hot:false},
  {estate:'Rongai',members:2341,posts:52,last:'8 min ago',topic:'Flooding alert Magadi Rd',hot:true},
  {estate:'Westlands',members:1567,posts:31,last:'18 min ago',topic:'New construction noise issues',hot:false},
  {estate:'South B',members:1102,posts:28,last:'34 min ago',topic:'Landlord raising rent Jan 2026',hot:true},
  {estate:'Syokimau',members:987,posts:19,last:'1h ago',topic:'SGR shuttle timing?',hot:false},
];

const ONBOARD_ESTATES=['Kilimani','Westlands','Ruaka','South B','Syokimau','Rongai','Kileleshwa','Kasarani','Parklands','Karen','Ngong Rd','Embakasi','Langata','Thika Rd','Kahawa West'];

const FEATURES=[
  {icon:'ti-star',title:'Real reviews from real tenants',sub:'No agents. No landlords spinning stories. Just honest experiences from people who actually lived there.',color:B},
  {icon:'ti-map-pin',title:'Know your hood before you move',sub:'Water schedules, security, flooding, internet — the things that matter that no listing will ever tell you.',color:'#185FA5'},
  {icon:'ti-bell',title:'Community alerts in real time',sub:'Water cuts, security incidents, flooding, landlord drama — your neighbours have your back.',color:GR},
];

const REVIEWS=[
  {id:1,user:'wanjiku_m',ini:'W',ic:B,rating:2,time:'3 days ago',anon:false,flag:true,text:"Water has been off more days than it's been on this month. Caretaker is unresponsive — calls go unanswered. The listing photos are from 2019. Walls have damp patches they painted over.",cats:{water:1,security:3,noise:3,management:1,value:2},likes:89},
  {id:2,user:'anonymous',ini:'?',ic:'#888',rating:4,time:'1 week ago',anon:true,flag:false,text:"Security is solid — two guards, CCTV works. Water is on roughly 4 days a week. Neighbours are quiet. Main issue is parking — only 12 slots for 40 units.",cats:{water:3,security:5,noise:4,management:3,value:4},likes:34},
  {id:3,user:'kamau_k',ini:'K',ic:'#2D6A4E',rating:3,time:'2 weeks ago',anon:false,flag:false,text:"Decent place for the price. Internet from Safaricom fibre works well. Garbage collected once a week max, it piles up by Thursday.",cats:{water:3,security:4,noise:3,management:2,value:4},likes:22},
  {id:4,user:'grace_w',ini:'G',ic:'#4A3FA0',rating:5,time:'1 month ago',anon:false,flag:false,text:"Best apartment in Ruaka. The caretaker was terrible but they replaced him. New one responds immediately. Water schedule posted every Sunday.",cats:{water:4,security:4,noise:4,management:5,value:5},likes:67},
];

const DISCUSSIONS=[
  {id:1,user:'tenant_007',ini:'T',ic:'#854F0B',time:'2h ago',text:"Water is back! Came on at 6am. Looks like the landlord finally paid the bill.",replies:8,likes:23},
  {id:2,user:'newmover_25',ini:'N',ic:'#185FA5',time:'5h ago',text:"Moving in next week. Any tips? Which floor is quietest? Also which ISP are people using?",replies:12,likes:5},
  {id:3,user:'longtime_res',ini:'L',ic:GR,time:'1 day ago',text:"To anyone considering this place — ask specifically about the water tank capacity before signing.",replies:6,likes:41},
];

const PROP_SCORES=[
  {label:'Water reliability',val:2.1,icon:'ti-droplet'},
  {label:'Security',val:3.8,icon:'ti-shield'},
  {label:'Noise levels',val:3.2,icon:'ti-volume'},
  {label:'Management',val:2.3,icon:'ti-user'},
  {label:'Internet quality',val:4.1,icon:'ti-wifi'},
  {label:'Value for money',val:3.5,icon:'ti-coin'},
  {label:'Cleanliness',val:2.8,icon:'ti-sparkles'},
  {label:'Electricity',val:3.9,icon:'ti-bolt'},
];

const Stars=({n,sz=13})=>(
  <span style={{color:'#D0A020',fontSize:sz,letterSpacing:1}}>
    {'★'.repeat(Math.round(n))}{'☆'.repeat(5-Math.round(n))}
  </span>
);

const ScoreColor=(v)=>v>=4?GR:v>=3?'#BA7517':RF;

const Bar=({label,val,icon,color})=>(
  <div style={{marginBottom:9}}>
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:3}}>
      <div style={{display:'flex',alignItems:'center',gap:6}}>
        {icon&&<i className={`ti ${icon}`} style={{fontSize:13,color:color||ScoreColor(val)}} aria-hidden="true"/>}
        <span style={{fontSize:12,color:CH2}}>{label}</span>
      </div>
      <span style={{fontSize:12,fontWeight:500,color:color||ScoreColor(val)}}>{val}/5</span>
    </div>
    <div style={{height:4,background:CR2,borderRadius:2}}>
      <div style={{height:'100%',width:`${(val/5)*100}%`,background:color||ScoreColor(val),borderRadius:2}}/>
    </div>
  </div>
);

export default function App(){
  useEffect(()=>{
    const link=document.createElement('link');
    link.rel='stylesheet';
    link.href='https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/dist/tabler-icons.min.css';
    document.head.appendChild(link);
    const font=document.createElement('link');
    font.rel='stylesheet';
    font.href='https://fonts.googleapis.com/css2?family=Manrope:wght@400;500&display=swap';
    document.head.appendChild(font);
    document.body.style.margin='0';
    document.body.style.background=CR2;
    document.body.style.fontFamily="'Manrope',sans-serif";
  },[]);

  const [screen,setScreen]=useState('onboarding');
  const [tab,setTab]=useState('home');
  const [hood,setHood]=useState(null);
  const [property,setProperty]=useState(null);
  const [step,setStep]=useState(0);
  const [slide,setSlide]=useState(0);
  const [selected,setSelected]=useState([]);
  const [username,setUsername]=useState('');
  const [authMode,setAuthMode]=useState('phone');
  const [phone,setPhone]=useState('');
  const [helpful,setHelpful]=useState([]);
  const [saved,setSaved]=useState(false);
  const [propTab,setPropTab]=useState('reviews');
  const [showWrite,setShowWrite]=useState(false);

  const toggleEstate=(e)=>setSelected(p=>p.includes(e)?p.filter(x=>x!==e):p.length<5?[...p,e]:p);
  const toggleHelpful=(id)=>setHelpful(p=>p.includes(id)?p.filter(x=>x!==id):[...p,id]);
  const PROGRESS=['0%','25%','50%','75%','92%','100%'];

  const Onboarding=()=>{
    const Splash=()=>(
      <div style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'space-between',height:'100%',padding:'44px 24px 32px'}}>
        <div/>
        <div style={{textAlign:'center'}}>
          <div style={{width:70,height:70,borderRadius:20,background:B,display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 18px'}}>
            <i className="ti ti-building-community" style={{fontSize:34,color:WH}} aria-hidden="true"/>
          </div>
          <div style={{fontSize:34,fontWeight:500,color:B,letterSpacing:'-1px',marginBottom:8}}>keeyow</div>
          <div style={{fontSize:16,color:CH2,lineHeight:1.55}}>Know the neighbourhood</div>
          <div style={{fontSize:16,color:CH2,lineHeight:1.55}}>before you move.</div>
          <div style={{marginTop:14,fontSize:13,color:MU,fontStyle:'italic'}}>Skiza mtaa.</div>
        </div>
        <div style={{width:'100%'}}>
          <button onClick={()=>setStep(1)} style={{width:'100%',background:B,color:WH,border:'none',borderRadius:13,padding:'14px',fontSize:14,fontWeight:500,cursor:'pointer',marginBottom:10}}>Get started</button>
          <button onClick={()=>setStep(2)} style={{width:'100%',background:'transparent',color:MU,border:`1px solid ${CR2}`,borderRadius:13,padding:'13px',fontSize:13,cursor:'pointer'}}>I already have an account</button>
        </div>
      </div>
    );

    const Features=()=>(
      <div style={{display:'flex',flexDirection:'column',height:'100%',padding:'16px 0 28px'}}>
        <div style={{display:'flex',justifyContent:'flex-end',padding:'0 20px',marginBottom:4}}>
          <button onClick={()=>setStep(2)} style={{background:'none',border:'none',color:MU,fontSize:13,cursor:'pointer',display:'flex',alignItems:'center',gap:3,padding:0}}>
            Skip <i className="ti ti-chevron-right" style={{fontSize:13,verticalAlign:'-1px'}} aria-hidden="true"/>
          </button>
        </div>
        <div style={{flex:1,padding:'16px 24px 0'}}>
          {FEATURES.map((f,i)=>(
            <div key={i} style={{display:slide===i?'flex':'none',flexDirection:'column'}}>
              <div style={{width:60,height:60,borderRadius:16,background:f.color,display:'flex',alignItems:'center',justifyContent:'center',marginBottom:22}}>
                <i className={`ti ${f.icon}`} style={{fontSize:30,color:WH}} aria-hidden="true"/>
              </div>
              <div style={{fontSize:21,fontWeight:500,color:CH,lineHeight:1.3,marginBottom:14}}>{f.title}</div>
              <div style={{fontSize:14,color:CH2,lineHeight:1.65}}>{f.sub}</div>
            </div>
          ))}
        </div>
        <div style={{display:'flex',justifyContent:'center',gap:8,margin:'20px 0'}}>
          {FEATURES.map((_,i)=>(
            <div key={i} onClick={()=>setSlide(i)} style={{width:slide===i?22:8,height:7,borderRadius:4,background:slide===i?B:CR2,cursor:'pointer'}}/>
          ))}
        </div>
        <div style={{display:'flex',gap:10,padding:'0 24px'}}>
          {slide>0&&<button onClick={()=>setSlide(s=>s-1)} style={{flex:1,background:CR2,color:CH,border:'none',borderRadius:11,padding:'13px',fontSize:13,cursor:'pointer'}}>Back</button>}
          <button onClick={()=>{if(slide<2)setSlide(s=>s+1);else setStep(2);}} style={{flex:2,background:B,color:WH,border:'none',borderRadius:11,padding:'13px',fontSize:13,fontWeight:500,cursor:'pointer'}}>
            {slide<2?'Next':'Get started'}
          </button>
        </div>
      </div>
    );

    const Auth=()=>(
      <div style={{display:'flex',flexDirection:'column',height:'100%',padding:'24px 22px',overflowY:'auto'}}>
        <button onClick={()=>setStep(1)} style={{background:'none',border:'none',color:MU,fontSize:13,cursor:'pointer',alignSelf:'flex-start',marginBottom:22,display:'flex',alignItems:'center',gap:4,padding:0}}>
          <i className="ti ti-arrow-left" style={{fontSize:15}} aria-hidden="true"/> Back
        </button>
        <div style={{marginBottom:24}}>
          <div style={{fontSize:21,fontWeight:500,color:CH,marginBottom:5}}>Join keeyow</div>
          <div style={{fontSize:13,color:MU}}>Be part of Nairobi's housing community</div>
        </div>
        <div style={{display:'flex',background:CR2,borderRadius:10,padding:3,marginBottom:18}}>
          {['phone','email'].map(m=>(
            <button key={m} onClick={()=>setAuthMode(m)} style={{flex:1,padding:'8px',border:'none',borderRadius:8,background:authMode===m?WH:'transparent',color:authMode===m?CH:MU,fontSize:12,fontWeight:authMode===m?500:400,cursor:'pointer'}}>
              {m==='phone'?'Phone number':'Email'}
            </button>
          ))}
        </div>
        {authMode==='phone'?(
          <div style={{marginBottom:14}}>
            <div style={{fontSize:10,fontWeight:500,color:MU,marginBottom:6,letterSpacing:0.5,textTransform:'uppercase'}}>Phone number</div>
            <div style={{display:'flex',border:`1px solid ${CR2}`,borderRadius:10,overflow:'hidden',background:WH}}>
              <div style={{padding:'12px 13px',background:CR,borderRight:`1px solid ${CR2}`,fontSize:13,color:CH,fontWeight:500,flexShrink:0}}>+254</div>
              <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="712 345 678" style={{border:'none',outline:'none',flex:1,padding:'12px 13px',fontSize:13,color:CH,background:WH}}/>
            </div>
          </div>
        ):(
          <div style={{marginBottom:14}}>
            <div style={{fontSize:10,fontWeight:500,color:MU,marginBottom:6,letterSpacing:0.5,textTransform:'uppercase'}}>Email address</div>
            <input placeholder="you@example.com" style={{width:'100%',border:`1px solid ${CR2}`,borderRadius:10,padding:'12px 13px',fontSize:13,color:CH,background:WH,outline:'none',boxSizing:'border-box'}}/>
          </div>
        )}
        <button onClick={()=>setStep(3)} style={{width:'100%',background:B,color:WH,border:'none',borderRadius:12,padding:'13px',fontSize:13,fontWeight:500,cursor:'pointer',marginBottom:18}}>Continue</button>
        <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:16}}>
          <div style={{flex:1,height:1,background:CR2}}/>
          <span style={{fontSize:11,color:MU}}>or continue with</span>
          <div style={{flex:1,height:1,background:CR2}}/>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(2,minmax(0,1fr))',gap:9,marginBottom:20}}>
          {[['ti-brand-google','Google'],['ti-brand-apple','Apple']].map(([icon,label])=>(
            <button key={label} onClick={()=>setStep(3)} style={{display:'flex',alignItems:'center',justifyContent:'center',gap:7,padding:'11px',border:`1px solid ${CR2}`,borderRadius:11,background:WH,cursor:'pointer',fontSize:12,color:CH}}>
              <i className={`ti ${icon}`} style={{fontSize:17}} aria-hidden="true"/> {label}
            </button>
          ))}
        </div>
        <div style={{textAlign:'center'}}>
          <span style={{fontSize:11,color:MU}}>By continuing you agree to our </span>
          <span style={{fontSize:11,color:B,cursor:'pointer'}}>Terms</span>
          <span style={{fontSize:11,color:MU}}> and </span>
          <span style={{fontSize:11,color:B,cursor:'pointer'}}>Privacy Policy</span>
        </div>
      </div>
    );

    const PickEstates=()=>(
      <div style={{display:'flex',flexDirection:'column',height:'100%'}}>
        <div style={{padding:'22px 18px 14px',borderBottom:`1px solid ${CR2}`}}>
          <div style={{fontSize:19,fontWeight:500,color:CH,marginBottom:4}}>Pick your neighbourhoods</div>
          <div style={{fontSize:12,color:MU,marginBottom:10}}>See reviews and alerts that matter to you. Pick up to 5.</div>
          <div style={{display:'flex',alignItems:'center',gap:7}}>
            {[1,2,3,4,5].map(n=>(
              <div key={n} style={{flex:1,height:4,borderRadius:2,background:selected.length>=n?B:CR2}}/>
            ))}
            <span style={{fontSize:11,color:MU,marginLeft:4,flexShrink:0}}>{selected.length}/5</span>
          </div>
        </div>
        <div style={{flex:1,overflowY:'auto',padding:'12px 14px'}}>
          <div style={{display:'grid',gridTemplateColumns:'repeat(2,minmax(0,1fr))',gap:8}}>
            {ONBOARD_ESTATES.map(e=>{
              const sel=selected.includes(e);
              return(
                <div key={e} onClick={()=>toggleEstate(e)} style={{border:`${sel?'2px solid '+B:'1px solid '+CR2}`,background:sel?'#FFF5EE':WH,borderRadius:11,padding:'12px 13px',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
                  <span style={{fontSize:13,fontWeight:sel?500:400,color:sel?B:CH2}}>{e}</span>
                  {sel&&<i className="ti ti-check" style={{fontSize:15,color:B}} aria-hidden="true"/>}
                </div>
              );
            })}
          </div>
        </div>
        <div style={{padding:'12px 18px 18px',borderTop:`1px solid ${CR2}`}}>
          <button onClick={()=>setStep(4)} disabled={selected.length===0} style={{width:'100%',background:selected.length>0?B:CR2,color:selected.length>0?WH:MU,border:'none',borderRadius:12,padding:'13px',fontSize:13,fontWeight:500,cursor:selected.length>0?'pointer':'default'}}>
            {selected.length>0?`Continue with ${selected.length} estate${selected.length>1?'s':''}`:'Pick at least one'}
          </button>
        </div>
      </div>
    );

    const ProfileSetup=()=>(
      <div style={{display:'flex',flexDirection:'column',height:'100%',padding:'28px 22px',overflowY:'auto'}}>
        <div style={{marginBottom:24}}>
          <div style={{fontSize:21,fontWeight:500,color:CH,marginBottom:5}}>Set up your profile</div>
          <div style={{fontSize:13,color:MU}}>How the community will know you</div>
        </div>
        <div style={{display:'flex',justifyContent:'center',marginBottom:22}}>
          <div style={{position:'relative',cursor:'pointer'}}>
            <div style={{width:76,height:76,borderRadius:'50%',background:B,display:'flex',alignItems:'center',justifyContent:'center'}}>
              <i className="ti ti-user" style={{fontSize:34,color:WH}} aria-hidden="true"/>
            </div>
            <div style={{position:'absolute',bottom:0,right:0,width:24,height:24,borderRadius:'50%',background:CH,display:'flex',alignItems:'center',justifyContent:'center',border:`2px solid ${CR}`}}>
              <i className="ti ti-camera" style={{fontSize:12,color:WH}} aria-hidden="true"/>
            </div>
          </div>
        </div>
        <div style={{marginBottom:14}}>
          <div style={{fontSize:10,fontWeight:500,color:MU,marginBottom:6,letterSpacing:0.5,textTransform:'uppercase'}}>Username</div>
          <div style={{display:'flex',border:`1px solid ${username?B:CR2}`,borderRadius:10,overflow:'hidden',background:WH}}>
            <span style={{padding:'11px 13px',color:MU,fontSize:14,background:CR,borderRight:`1px solid ${CR2}`,flexShrink:0}}>@</span>
            <input value={username} onChange={e=>setUsername(e.target.value)} placeholder="yourname" style={{border:'none',outline:'none',flex:1,padding:'11px 13px',fontSize:13,color:CH,background:WH}}/>
          </div>
          {username&&<div style={{fontSize:11,color:GR,marginTop:4,display:'flex',alignItems:'center',gap:4}}><i className="ti ti-check" style={{fontSize:12}} aria-hidden="true"/>@{username} is available</div>}
        </div>
        <div style={{background:CR,borderRadius:10,padding:'11px 13px',marginBottom:20,display:'flex',gap:10,alignItems:'flex-start'}}>
          <i className="ti ti-shield-check" style={{fontSize:17,color:B,flexShrink:0,marginTop:1}} aria-hidden="true"/>
          <div>
            <div style={{fontSize:12,fontWeight:500,color:CH,marginBottom:2}}>Your identity is protected</div>
            <div style={{fontSize:11,color:MU,lineHeight:1.5}}>You can always post anonymously. Landlords cannot see who you are.</div>
          </div>
        </div>
        <div style={{marginBottom:22}}>
          <div style={{fontSize:10,fontWeight:500,color:MU,marginBottom:8,letterSpacing:0.5,textTransform:'uppercase'}}>Your neighbourhoods</div>
          <div style={{display:'flex',flexWrap:'wrap',gap:6}}>
            {selected.map(e=>(
              <span key={e} style={{background:CR2,color:CH2,fontSize:12,padding:'4px 10px',borderRadius:20}}>{e}</span>
            ))}
          </div>
        </div>
        <button onClick={()=>setStep(5)} style={{width:'100%',background:B,color:WH,border:'none',borderRadius:12,padding:'13px',fontSize:13,fontWeight:500,cursor:'pointer'}}>Finish setup</button>
      </div>
    );

    const Done=()=>(
      <div style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'space-between',height:'100%',padding:'44px 24px 32px',textAlign:'center'}}>
        <div/>
        <div style={{width:'100%'}}>
          <div style={{width:70,height:70,borderRadius:'50%',background:'#EAF6EE',border:`2px solid ${GR}`,display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 18px'}}>
            <i className="ti ti-check" style={{fontSize:32,color:GR}} aria-hidden="true"/>
          </div>
          <div style={{fontSize:22,fontWeight:500,color:CH,marginBottom:8}}>You're in.</div>
          <div style={{fontSize:14,color:CH2,lineHeight:1.65,marginBottom:18}}>Welcome to Nairobi's most honest housing community.</div>
          {username&&<div style={{fontSize:13,color:MU,marginBottom:20}}>@{username} is ready to go.</div>}
          <div style={{display:'flex',flexWrap:'wrap',justifyContent:'center',gap:7,marginBottom:22}}>
            {selected.map(e=>(
              <span key={e} style={{background:'#FFF5EE',color:B,fontSize:12,padding:'4px 12px',borderRadius:20,border:`1px solid ${CR2}`}}>{e}</span>
            ))}
          </div>
          <div style={{fontSize:12,color:MU,fontStyle:'italic'}}>"Skiza mtaa."</div>
        </div>
        <button onClick={()=>setScreen('main')} style={{width:'100%',background:B,color:WH,border:'none',borderRadius:12,padding:'14px',fontSize:13,fontWeight:500,cursor:'pointer'}}>Open keeyow</button>
      </div>
    );

    return(
      <div style={{display:'flex',flexDirection:'column',height:'100%'}}>
        {step>0&&step<5&&(
          <div style={{height:3,background:CR2,flexShrink:0}}>
            <div style={{height:'100%',width:PROGRESS[step],background:B}}/>
          </div>
        )}
        <div style={{flex:1,overflow:'hidden',display:'flex',flexDirection:'column'}}>
          {step===0&&<Splash/>}
          {step===1&&<Features/>}
          {step===2&&<Auth/>}
          {step===3&&<PickEstates/>}
          {step===4&&<ProfileSetup/>}
          {step===5&&<Done/>}
        </div>
      </div>
    );
  };

  const Home=()=>(
    <div>
      <div style={{padding:'13px 15px 10px',background:CR,borderBottom:`1px solid ${CR2}`,position:'sticky',top:0,zIndex:5}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <span style={{fontSize:22,fontWeight:500,color:B,letterSpacing:'-0.5px'}}>keeyow</span>
          <div style={{display:'flex',gap:14}}>
            <i className="ti ti-bell" style={{fontSize:19,color:CH2}} aria-hidden="true"/>
            <i className="ti ti-message" style={{fontSize:19,color:CH2}} aria-hidden="true"/>
          </div>
        </div>
        <div style={{display:'flex',gap:7,marginTop:10,overflowX:'auto',paddingBottom:2}}>
          {['For you','Nearby','Trending','Alerts'].map((f,i)=>(
            <button key={f} style={{padding:'4px 11px',borderRadius:20,border:'none',background:i===0?B:CR2,color:i===0?WH:CH2,fontSize:11,fontWeight:i===0?500:400,whiteSpace:'nowrap',flexShrink:0,cursor:'pointer'}}>{f}</button>
          ))}
        </div>
      </div>
      {FEED.map(p=>(
        <div key={p.id} style={{background:WH,marginBottom:5,borderTop:`3px solid ${p.flag?RF:p.type==='alert'?'#C47A2A':'transparent'}`}}>
          <div style={{padding:'11px 14px 7px',display:'flex',gap:9}}>
            <div style={{width:34,height:34,borderRadius:'50%',background:p.ic,display:'flex',alignItems:'center',justifyContent:'center',color:WH,fontWeight:500,fontSize:13,flexShrink:0}}>{p.ini}</div>
            <div style={{flex:1}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}>
                <div>
                  <span style={{fontSize:13,fontWeight:500,color:CH}}>@{p.user}</span>
                  {p.verified&&<span style={{marginLeft:5,background:'#D4F0E2',color:'#0F6E56',fontSize:9,padding:'1px 5px',borderRadius:3}}>verified</span>}
                  <div style={{fontSize:11,color:B,marginTop:2}}>📍 {p.estate} · {p.time} ago</div>
                </div>
                <div style={{display:'flex',flexDirection:'column',gap:3,alignItems:'flex-end'}}>
                  {p.flag&&<span style={{background:'#FDEAEA',color:RF,fontSize:9,padding:'2px 5px',borderRadius:3}}>red flag</span>}
                  {p.type==='alert'&&<span style={{background:'#FEF3E2',color:'#854F0B',fontSize:9,padding:'2px 5px',borderRadius:3}}>alert</span>}
                </div>
              </div>
            </div>
          </div>
          {p.prop&&(
            <div style={{padding:'0 14px 4px',paddingLeft:57}}>
              <span style={{fontSize:12,fontWeight:500,color:CH2,cursor:'pointer',textDecoration:'underline',textDecorationColor:CR2}} onClick={()=>{setProperty(p);setScreen('property')}}>{p.prop}</span>
              {p.rating&&<div style={{marginTop:2}}><Stars n={p.rating}/></div>}
            </div>
          )}
          <div style={{padding:'0 14px 9px',paddingLeft:57}}><p style={{margin:0,fontSize:13,lineHeight:1.55,color:CH}}>{p.text}</p></div>
          <div style={{padding:'0 14px 7px',paddingLeft:57,display:'flex',gap:6}}>
            {p.tags.map(t=><span key={t} style={{fontSize:11,color:B}}>#{t}</span>)}
          </div>
          <div style={{padding:'7px 14px 11px',borderTop:`1px solid ${CR2}`,display:'flex',gap:16}}>
            {[['ti-heart',p.likes],['ti-message-circle',p.comments],['ti-share',null]].map(([icon,count])=>(
              <button key={icon} style={{background:'none',border:'none',cursor:'pointer',display:'flex',alignItems:'center',gap:4,color:MU,fontSize:12,padding:0}}>
                <i className={`ti ${icon}`} style={{fontSize:15}} aria-hidden="true"/>
                {count&&<span>{count.toLocaleString()}</span>}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  const Explore=()=>{
    if(hood){
      return(
        <div>
          <div style={{background:hood.color,padding:'13px 15px 22px'}}>
            <button onClick={()=>setHood(null)} style={{background:'rgba(255,255,255,0.2)',border:'none',borderRadius:8,color:WH,padding:'5px 11px',fontSize:12,cursor:'pointer',marginBottom:13,display:'flex',alignItems:'center',gap:5}}>
              <i className="ti ti-arrow-left" style={{fontSize:13}} aria-hidden="true"/> Back
            </button>
            <h1 style={{margin:0,fontSize:26,fontWeight:500,color:WH}}>{hood.name}</h1>
            <div style={{display:'flex',alignItems:'center',gap:7,marginTop:5}}>
              <span style={{fontSize:22,fontWeight:500,color:WH}}>{hood.score}</span>
              <Stars n={hood.score} sz={14}/>
              <span style={{fontSize:12,color:'rgba(255,255,255,0.75)'}}>({hood.reviews} reviews)</span>
            </div>
            <span style={{display:'inline-block',marginTop:7,background:'rgba(255,255,255,0.2)',color:WH,fontSize:11,padding:'3px 10px',borderRadius:20}}>KES {hood.rent}/mo</span>
          </div>
          <div style={{background:WH,margin:13,borderRadius:13,padding:14,border:`1px solid ${CR2}`}}>
            <div style={{fontSize:11,fontWeight:500,color:MU,letterSpacing:0.5,textTransform:'uppercase',marginBottom:13}}>Livability scores</div>
            <Bar label="Water reliability" val={hood.water} color={hood.color}/>
            <Bar label="Safety & security" val={hood.safety} color={hood.color}/>
            <Bar label="Commute & access" val={3.7} color={hood.color}/>
            <Bar label="Internet quality" val={4.0} color={hood.color}/>
            <Bar label="Value for money" val={3.9} color={hood.color}/>
          </div>
          <div style={{padding:'0 13px',display:'grid',gridTemplateColumns:'repeat(3,minmax(0,1fr))',gap:9}}>
            {[['Reviews',hood.reviews,'ti-file-text'],['Red flags','12','ti-flag'],['Recommend','89%','ti-thumb-up']].map(([l,v,icon])=>(
              <div key={l} style={{background:WH,borderRadius:11,padding:'11px 7px',textAlign:'center',border:`1px solid ${CR2}`}}>
                <i className={`ti ${icon}`} style={{fontSize:17,color:B}} aria-hidden="true"/>
                <div style={{fontSize:15,fontWeight:500,color:CH,marginTop:3}}>{v}</div>
                <div style={{fontSize:10,color:MU}}>{l}</div>
              </div>
            ))}
          </div>
          <div style={{padding:'14px 13px 80px'}}>
            <div style={{fontSize:12,fontWeight:500,color:CH,marginBottom:9}}>Recent reviews</div>
            {FEED.filter(p=>p.type==='review').slice(0,2).map(p=>(
              <div key={p.id} style={{background:WH,borderRadius:10,padding:11,marginBottom:7,border:`1px solid ${p.flag?'#F7C1C1':CR2}`}}>
                <div style={{display:'flex',alignItems:'center',gap:7,marginBottom:5}}>
                  <div style={{width:26,height:26,borderRadius:'50%',background:p.ic,display:'flex',alignItems:'center',justifyContent:'center',color:WH,fontSize:10,fontWeight:500}}>{p.ini}</div>
                  <span style={{fontSize:12,fontWeight:500}}>@{p.user}</span>
                  {p.rating&&<Stars n={p.rating} sz={11}/>}
                </div>
                <p style={{margin:0,fontSize:12,color:CH2,lineHeight:1.5}}>{p.text.slice(0,110)}...</p>
              </div>
            ))}
          </div>
        </div>
      );
    }
    return(
      <div>
        <div style={{padding:'13px 15px 11px',background:CR,borderBottom:`1px solid ${CR2}`,position:'sticky',top:0,zIndex:5}}>
          <div style={{background:WH,borderRadius:10,padding:'9px 13px',display:'flex',alignItems:'center',gap:9,border:`1px solid ${CR2}`}}>
            <i className="ti ti-search" style={{fontSize:15,color:MU}} aria-hidden="true"/>
            <input placeholder="Search estates, buildings, issues..." style={{border:'none',outline:'none',flex:1,fontSize:13,color:CH,background:'transparent'}}/>
          </div>
          <div style={{display:'flex',gap:7,marginTop:10,overflowX:'auto'}}>
            {['All','Water issues','Security','Affordable','Top rated'].map((f,i)=>(
              <button key={f} style={{padding:'4px 10px',borderRadius:20,border:`1px solid ${i===0?B:CR2}`,background:i===0?B:'transparent',color:i===0?WH:MU,fontSize:11,whiteSpace:'nowrap',flexShrink:0,cursor:'pointer'}}>{f}</button>
            ))}
          </div>
        </div>
        <div style={{margin:13,background:CR2,borderRadius:12,height:120,display:'flex',alignItems:'center',justifyContent:'center',border:`1px solid ${CR2}`,position:'relative',overflow:'hidden'}}>
          <div style={{textAlign:'center'}}>
            <i className="ti ti-map" style={{fontSize:30,color:B}} aria-hidden="true"/>
            <div style={{fontSize:12,fontWeight:500,color:CH2,marginTop:3}}>Nairobi map view</div>
            <div style={{fontSize:11,color:MU}}>Tap to explore</div>
          </div>
          {[{t:'26%',l:'41%'},{t:'50%',l:'57%'},{t:'67%',l:'32%'}].map((p,i)=>(
            <div key={i} style={{position:'absolute',top:p.t,left:p.l,width:10,height:10,borderRadius:'50%',background:B,border:'2px solid white'}}/>
          ))}
        </div>
        <div style={{padding:'0 14px 10px',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <span style={{fontSize:14,fontWeight:500,color:CH}}>Nairobi estates</span>
          <span style={{fontSize:12,color:B}}>View all</span>
        </div>
        <div style={{padding:'0 14px 80px',display:'grid',gridTemplateColumns:'repeat(2,minmax(0,1fr))',gap:9}}>
          {ESTATES.map(e=>(
            <div key={e.name} onClick={()=>setHood(e)} style={{background:WH,borderRadius:12,overflow:'hidden',border:`1px solid ${CR2}`,cursor:'pointer'}}>
              <div style={{background:e.color,padding:'9px 11px 7px'}}>
                <div style={{fontSize:10,color:'rgba(255,255,255,0.8)'}}>{e.tag}</div>
                <div style={{fontSize:16,fontWeight:500,color:WH,marginTop:1}}>{e.name}</div>
              </div>
              <div style={{padding:'9px 11px'}}>
                <div style={{display:'flex',alignItems:'center',gap:5,marginBottom:4}}>
                  <span style={{fontSize:15,fontWeight:500,color:CH}}>{e.score}</span>
                  <Stars n={e.score} sz={11}/>
                </div>
                <div style={{fontSize:10,color:MU,marginBottom:3}}>Water {e.water} · Safety {e.safety}</div>
                <div style={{display:'flex',justifyContent:'space-between'}}>
                  <span style={{fontSize:10,color:B,fontWeight:500}}>KES {e.rent}</span>
                  <span style={{fontSize:10,color:MU}}>{e.reviews} reviews</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const Post=()=>(
    <div style={{padding:'14px 15px 80px'}}>
      <h2 style={{fontSize:17,fontWeight:500,color:CH,margin:'0 0 3px'}}>Share your experience</h2>
      <p style={{fontSize:12,color:MU,margin:'0 0 16px'}}>Help your community make better decisions</p>
      <div style={{marginBottom:14}}>
        <div style={{fontSize:10,fontWeight:500,color:MU,marginBottom:7,letterSpacing:0.5,textTransform:'uppercase'}}>What are you sharing?</div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(2,minmax(0,1fr))',gap:8}}>
          {[['ti-star','Property review',true],['ti-message-circle','Discussion',false],['ti-alert-triangle','Community alert',false],['ti-building','Estate rating',false]].map(([icon,label,sel])=>(
            <div key={label} style={{border:`${sel?'2px solid '+B:'1px solid '+CR2}`,background:sel?'#FFF5EE':WH,borderRadius:10,padding:'10px 11px',cursor:'pointer',display:'flex',alignItems:'center',gap:8}}>
              <i className={`ti ${icon}`} style={{fontSize:17,color:sel?B:MU}} aria-hidden="true"/>
              <span style={{fontSize:12,fontWeight:sel?500:400,color:sel?B:CH2}}>{label}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{marginBottom:12}}>
        <div style={{fontSize:10,fontWeight:500,color:MU,marginBottom:7,letterSpacing:0.5,textTransform:'uppercase'}}>Location</div>
        <div style={{background:WH,border:`1px solid ${CR2}`,borderRadius:10,padding:'9px 13px',display:'flex',gap:9,alignItems:'center'}}>
          <i className="ti ti-map-pin" style={{fontSize:15,color:B}} aria-hidden="true"/>
          <input placeholder="Estate or building name..." style={{border:'none',outline:'none',flex:1,fontSize:13,color:CH,background:'transparent'}}/>
        </div>
      </div>
      <div style={{marginBottom:12,background:WH,borderRadius:12,padding:13,border:`1px solid ${CR2}`}}>
        <div style={{fontSize:10,fontWeight:500,color:MU,marginBottom:10,letterSpacing:0.5,textTransform:'uppercase'}}>Rate your experience</div>
        {['Overall','Water','Security','Management','Value'].map(cat=>(
          <div key={cat} style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:9}}>
            <span style={{fontSize:13,color:CH2}}>{cat}</span>
            <span style={{color:'#D0A020',fontSize:17}}>{'★'.repeat(3)+'☆'.repeat(2)}</span>
          </div>
        ))}
      </div>
      <div style={{marginBottom:12}}>
        <div style={{fontSize:10,fontWeight:500,color:MU,marginBottom:7,letterSpacing:0.5,textTransform:'uppercase'}}>Your review</div>
        <textarea placeholder="Be honest. What do future tenants really need to know?" style={{width:'100%',border:`1px solid ${CR2}`,borderRadius:10,padding:11,fontSize:13,color:CH,lineHeight:1.55,resize:'none',minHeight:90,background:WH,boxSizing:'border-box',outline:'none',fontFamily:'inherit'}}/>
      </div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',background:WH,padding:'11px 13px',borderRadius:10,border:`1px solid ${CR2}`,marginBottom:16}}>
        <div>
          <div style={{fontSize:13,fontWeight:500,color:CH}}>Post anonymously</div>
          <div style={{fontSize:11,color:MU}}>Protect your identity from landlords</div>
        </div>
        <div style={{width:38,height:21,background:B,borderRadius:11,position:'relative',cursor:'pointer'}}>
          <div style={{position:'absolute',right:3,top:3,width:15,height:15,borderRadius:'50%',background:WH}}/>
        </div>
      </div>
      <button style={{width:'100%',background:B,color:WH,border:'none',borderRadius:12,padding:'13px',fontSize:13,fontWeight:500,cursor:'pointer'}}>Post your review</button>
    </div>
  );

  const Communities=()=>(
    <div>
      <div style={{padding:'13px 15px 11px',background:CR,borderBottom:`1px solid ${CR2}`}}>
        <h2 style={{margin:0,fontSize:17,fontWeight:500,color:CH}}>Communities</h2>
        <p style={{margin:'2px 0 0',fontSize:12,color:MU}}>Real talk from real neighbours</p>
      </div>
      <div style={{padding:'13px 13px 80px'}}>
        {COMMUNITIES.map(c=>(
          <div key={c.estate} style={{background:WH,borderRadius:12,padding:13,marginBottom:9,border:`1px solid ${c.hot?'#F7C1C1':CR2}`,cursor:'pointer'}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}>
              <div>
                <div style={{display:'flex',alignItems:'center',gap:7}}>
                  <span style={{fontSize:14,fontWeight:500,color:CH}}>{c.estate}</span>
                  {c.hot&&<span style={{background:'#FDEAEA',color:RF,fontSize:9,padding:'1px 5px',borderRadius:3}}>hot</span>}
                  <div style={{width:6,height:6,borderRadius:'50%',background:c.hot?RF:GR}}/>
                </div>
                <div style={{fontSize:11,color:MU,marginTop:2}}>{c.members.toLocaleString()} members · {c.posts} posts today</div>
              </div>
              <span style={{fontSize:11,color:MU}}>{c.last}</span>
            </div>
            <div style={{marginTop:9,padding:'7px 9px',background:CR,borderLeft:`3px solid ${B}`,borderRadius:0,borderTopRightRadius:8,borderBottomRightRadius:8}}>
              <span style={{fontSize:12,color:CH2,fontStyle:'italic'}}>"{c.topic}"</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const Profile=()=>(
    <div style={{paddingBottom:80}}>
      <div style={{background:B,padding:'22px 15px 30px'}}>
        <div style={{display:'flex',alignItems:'center',gap:13}}>
          <div style={{width:58,height:58,borderRadius:'50%',background:'rgba(255,255,255,0.2)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:22,fontWeight:500,color:WH,border:'2px solid rgba(255,255,255,0.4)'}}>
            {username?username[0].toUpperCase():'P'}
          </div>
          <div>
            <div style={{fontSize:16,fontWeight:500,color:WH}}>{username||'Peter K.'}</div>
            <div style={{fontSize:12,color:'rgba(255,255,255,0.8)'}}>@{username||'petekahenya'} · Nairobi</div>
            <div style={{display:'flex',gap:5,marginTop:5}}>
              {['Trusted reviewer','Estate insider'].map(badge=>(
                <span key={badge} style={{background:'rgba(255,255,255,0.2)',color:WH,fontSize:9,padding:'2px 7px',borderRadius:10}}>{badge}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div style={{padding:'0 13px',marginTop:-18}}>
        <div style={{background:WH,borderRadius:14,padding:'13px 0',border:`1px solid ${CR2}`,display:'grid',gridTemplateColumns:'repeat(3,1fr)'}}>
          {[['23','Reviews'],['1.2k','Helpful'],['89','Rep']].map(([v,l],i)=>(
            <div key={l} style={{textAlign:'center',borderRight:i<2?`1px solid ${CR2}`:'none',padding:'5px 0'}}>
              <div style={{fontSize:17,fontWeight:500,color:CH}}>{v}</div>
              <div style={{fontSize:10,color:MU}}>{l}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{padding:'14px 13px'}}>
        {[['ti-file-text','My reviews','23 across 8 properties'],['ti-bookmark','Saved places','12 saved neighbourhoods'],['ti-users','My communities',selected.length>0?selected.slice(0,3).join(', '):'Kilimani, Westlands, Ruaka'],['ti-settings','Settings','Privacy, notifications, account']].map(([icon,label,sub])=>(
          <div key={label} style={{display:'flex',alignItems:'center',gap:12,padding:'12px 0',borderBottom:`1px solid ${CR2}`,cursor:'pointer'}}>
            <div style={{width:36,height:36,borderRadius:9,background:CR,display:'flex',alignItems:'center',justifyContent:'center'}}>
              <i className={`ti ${icon}`} style={{fontSize:17,color:B}} aria-hidden="true"/>
            </div>
            <div style={{flex:1}}>
              <div style={{fontSize:13,fontWeight:500,color:CH}}>{label}</div>
              <div style={{fontSize:11,color:MU}}>{sub}</div>
            </div>
            <i className="ti ti-chevron-right" style={{fontSize:15,color:MU}} aria-hidden="true"/>
          </div>
        ))}
      </div>
    </div>
  );

  const PropertyDetail=()=>{
    const avg=(REVIEWS.reduce((a,r)=>a+r.rating,0)/REVIEWS.length).toFixed(1);
    return(
      <div>
        <div style={{background:B,padding:'14px 16px 18px',flexShrink:0}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:12}}>
            <button onClick={()=>setScreen('main')} style={{background:'rgba(255,255,255,0.2)',border:'none',borderRadius:8,color:WH,padding:'5px 10px',fontSize:12,cursor:'pointer',display:'flex',alignItems:'center',gap:4}}>
              <i className="ti ti-arrow-left" style={{fontSize:13}} aria-hidden="true"/> Back
            </button>
            <div style={{display:'flex',gap:10}}>
              <button onClick={()=>setSaved(s=>!s)} style={{background:'rgba(255,255,255,0.2)',border:'none',borderRadius:8,padding:'5px 10px',cursor:'pointer'}}>
                <i className="ti ti-bookmark" style={{fontSize:16,color:saved?'#FAC775':WH}} aria-hidden="true"/>
              </button>
              <button style={{background:'rgba(255,255,255,0.2)',border:'none',borderRadius:8,padding:'5px 10px',cursor:'pointer'}}>
                <i className="ti ti-share" style={{fontSize:16,color:WH}} aria-hidden="true"/>
              </button>
            </div>
          </div>
          <div style={{display:'flex',gap:6,marginBottom:8}}>
            <span style={{background:'rgba(255,255,255,0.2)',color:WH,fontSize:10,padding:'2px 8px',borderRadius:10}}>Ruaka</span>
            <span style={{background:'#FDEAEA',color:RF,fontSize:10,padding:'2px 8px',borderRadius:10,fontWeight:500}}>Red flag</span>
          </div>
          <div style={{fontSize:19,fontWeight:500,color:WH,marginBottom:4}}>Jade Court Apartments</div>
          <div style={{fontSize:12,color:'rgba(255,255,255,0.75)',marginBottom:10,display:'flex',alignItems:'center',gap:4}}>
            <i className="ti ti-map-pin" style={{fontSize:12}} aria-hidden="true"/> Northern Bypass, Ruaka
          </div>
          <div style={{display:'flex',alignItems:'center',gap:10}}>
            <span style={{fontSize:26,fontWeight:500,color:WH}}>{avg}</span>
            <Stars n={parseFloat(avg)} sz={15}/>
            <span style={{fontSize:12,color:'rgba(255,255,255,0.75)'}}>({REVIEWS.length} reviews)</span>
          </div>
        </div>
        <div style={{overflowY:'auto',paddingBottom:20}}>
          <div style={{display:'grid',gridTemplateColumns:'repeat(3,minmax(0,1fr))',gap:1,background:CR2,borderBottom:`1px solid ${CR2}`}}>
            {[['Reviews',REVIEWS.length,'ti-file-text',false],['Red flags','3','ti-flag',true],['Recommend','62%','ti-thumb-up',false]].map(([l,v,icon,red])=>(
              <div key={l} style={{background:WH,padding:'12px 8px',textAlign:'center',borderRight:`1px solid ${CR2}`}}>
                <i className={`ti ${icon}`} style={{fontSize:16,color:red?RF:B}} aria-hidden="true"/>
                <div style={{fontSize:16,fontWeight:500,color:red?RF:CH,marginTop:2}}>{v}</div>
                <div style={{fontSize:10,color:MU}}>{l}</div>
              </div>
            ))}
          </div>
          <div style={{padding:'12px 14px 0'}}>
            <div style={{display:'grid',gridTemplateColumns:'2fr 1fr',gap:5,borderRadius:12,overflow:'hidden'}}>
              <div style={{background:CR2,height:100,display:'flex',alignItems:'center',justifyContent:'center',borderRadius:'10px 0 0 10px'}}>
                <div style={{textAlign:'center'}}><i className="ti ti-photo" style={{fontSize:24,color:MU}} aria-hidden="true"/><div style={{fontSize:10,color:MU,marginTop:3}}>Photos</div></div>
              </div>
              <div style={{display:'grid',gridTemplateRows:'1fr 1fr',gap:5}}>
                <div style={{background:'#E8DFD5',display:'flex',alignItems:'center',justifyContent:'center',borderRadius:'0 10px 0 0',height:47}}><i className="ti ti-photo" style={{fontSize:16,color:MU}} aria-hidden="true"/></div>
                <div style={{background:'#DDD4C8',display:'flex',alignItems:'center',justifyContent:'center',borderRadius:'0 0 10px 0',height:47}}><span style={{fontSize:12,fontWeight:500,color:MU}}>+5</span></div>
              </div>
            </div>
          </div>
          <div style={{padding:'12px 14px 0',display:'flex',gap:7,flexWrap:'wrap'}}>
            {[['ti-car','Parking'],['ti-wifi','Fibre'],['ti-shield','CCTV'],['ti-droplet','Borehole'],['ti-building','Lift']].map(([icon,label])=>(
              <div key={label} style={{display:'flex',alignItems:'center',gap:5,background:WH,border:`1px solid ${CR2}`,borderRadius:20,padding:'4px 10px'}}>
                <i className={`ti ${icon}`} style={{fontSize:13,color:B}} aria-hidden="true"/>
                <span style={{fontSize:11,color:CH2}}>{label}</span>
              </div>
            ))}
          </div>
          <div style={{margin:'12px 14px 0',background:WH,borderRadius:13,padding:'14px',border:`1px solid ${CR2}`}}>
            <div style={{fontSize:11,fontWeight:500,color:MU,letterSpacing:0.5,textTransform:'uppercase',marginBottom:12}}>Livability scores</div>
            {PROP_SCORES.map(s=><Bar key={s.label} label={s.label} val={s.val} icon={s.icon}/>)}
          </div>
          <div style={{margin:'12px 14px 0',background:'#FFF0F0',borderRadius:12,padding:'12px 14px',border:`1px solid #F7C1C1`}}>
            <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:6}}>
              <i className="ti ti-flag" style={{fontSize:16,color:RF}} aria-hidden="true"/>
              <span style={{fontSize:12,fontWeight:500,color:RF}}>3 tenants flagged this property</span>
            </div>
            <div style={{fontSize:12,color:'#791F1F',lineHeight:1.5}}>Common issues: water unreliability, unresponsive management, misleading listing photos.</div>
          </div>
          <div style={{display:'flex',background:WH,borderBottom:`1px solid ${CR2}`,margin:'12px 0 0'}}>
            {[['reviews',`Reviews (${REVIEWS.length})`],['discussions',`Discussion (${DISCUSSIONS.length})`]].map(([id,label])=>(
              <button key={id} onClick={()=>setPropTab(id)} style={{flex:1,padding:'11px 0',background:'none',border:'none',borderBottom:`2px solid ${propTab===id?B:'transparent'}`,color:propTab===id?B:MU,fontSize:13,fontWeight:propTab===id?500:400,cursor:'pointer'}}>{label}</button>
            ))}
          </div>
          {propTab==='reviews'&&(
            <div style={{padding:'10px 14px 20px'}}>
              {!showWrite&&(
                <button onClick={()=>setShowWrite(true)} style={{width:'100%',background:WH,border:`1.5px dashed ${B}`,borderRadius:12,padding:'11px',fontSize:13,color:B,fontWeight:500,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',gap:8,marginBottom:10}}>
                  <i className="ti ti-pencil" style={{fontSize:16}} aria-hidden="true"/> Write a review
                </button>
              )}
              {showWrite&&(
                <div style={{background:WH,borderRadius:14,border:`1px solid ${CR2}`,padding:14,marginBottom:12}}>
                  <div style={{fontSize:13,fontWeight:500,color:CH,marginBottom:10}}>Write a review</div>
                  {['Water','Security','Management','Value'].map(cat=>(
                    <div key={cat} style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
                      <span style={{fontSize:12,color:CH2}}>{cat}</span>
                      <span style={{color:'#D0A020',fontSize:16}}>{'★'.repeat(3)+'☆'.repeat(2)}</span>
                    </div>
                  ))}
                  <textarea placeholder="Be honest. Future tenants are counting on you." style={{width:'100%',border:`1px solid ${CR2}`,borderRadius:9,padding:10,fontSize:13,color:CH,lineHeight:1.5,resize:'none',minHeight:80,background:CR,boxSizing:'border-box',outline:'none',fontFamily:'inherit',marginBottom:10}}/>
                  <div style={{display:'flex',gap:8,justifyContent:'flex-end'}}>
                    <button onClick={()=>setShowWrite(false)} style={{background:'none',border:`1px solid ${CR2}`,borderRadius:8,padding:'6px 12px',fontSize:12,color:MU,cursor:'pointer'}}>Cancel</button>
                    <button style={{background:B,border:'none',borderRadius:8,padding:'6px 14px',fontSize:12,color:WH,fontWeight:500,cursor:'pointer'}}>Post</button>
                  </div>
                </div>
              )}
              {REVIEWS.map(r=>(
                <div key={r.id} style={{background:WH,borderRadius:12,padding:'13px',marginBottom:10,border:`1px solid ${r.flag?'#F7C1C1':CR2}`}}>
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:8}}>
                    <div style={{display:'flex',gap:8,alignItems:'center'}}>
                      <div style={{width:32,height:32,borderRadius:'50%',background:r.ic,display:'flex',alignItems:'center',justifyContent:'center',color:WH,fontWeight:500,fontSize:12,flexShrink:0}}>{r.ini}</div>
                      <div>
                        <div style={{fontSize:12,fontWeight:500,color:r.anon?MU:CH}}>{r.anon?'Anonymous tenant':'@'+r.user}{r.anon&&<i className="ti ti-lock" style={{fontSize:11,marginLeft:4,color:MU}} aria-hidden="true"/>}</div>
                        <div style={{fontSize:11,color:MU}}>{r.time}</div>
                      </div>
                    </div>
                    <div style={{display:'flex',flexDirection:'column',alignItems:'flex-end',gap:3}}>
                      <Stars n={r.rating} sz={12}/>
                      {r.flag&&<span style={{background:'#FDEAEA',color:RF,fontSize:9,padding:'1px 5px',borderRadius:3}}>red flag</span>}
                    </div>
                  </div>
                  <p style={{margin:'0 0 10px',fontSize:13,lineHeight:1.55,color:CH}}>{r.text}</p>
                  <div style={{display:'flex',gap:6,flexWrap:'wrap',marginBottom:10}}>
                    {Object.entries(r.cats).map(([cat,val])=>(
                      <span key={cat} style={{fontSize:10,color:ScoreColor(val),background:val>=4?'#EAF6EE':val>=3?'#FAEEDA':'#FDEAEA',padding:'2px 7px',borderRadius:10}}>{cat} {val}/5</span>
                    ))}
                  </div>
                  <button onClick={()=>toggleHelpful(r.id)} style={{background:'none',border:`1px solid ${helpful.includes(r.id)?B:CR2}`,borderRadius:8,padding:'5px 10px',fontSize:11,color:helpful.includes(r.id)?B:MU,cursor:'pointer',display:'flex',alignItems:'center',gap:5}}>
                    <i className="ti ti-thumb-up" style={{fontSize:13}} aria-hidden="true"/>
                    Helpful · {r.likes+(helpful.includes(r.id)?1:0)}
                  </button>
                </div>
              ))}
            </div>
          )}
          {propTab==='discussions'&&(
            <div style={{padding:'10px 14px 20px'}}>
              {DISCUSSIONS.map(d=>(
                <div key={d.id} style={{background:WH,borderRadius:12,padding:'13px',marginBottom:10,border:`1px solid ${CR2}`,cursor:'pointer'}}>
                  <div style={{display:'flex',gap:8,alignItems:'center',marginBottom:8}}>
                    <div style={{width:30,height:30,borderRadius:'50%',background:d.ic,display:'flex',alignItems:'center',justifyContent:'center',color:WH,fontWeight:500,fontSize:11,flexShrink:0}}>{d.ini}</div>
                    <div><span style={{fontSize:12,fontWeight:500,color:CH}}>@{d.user}</span><span style={{fontSize:11,color:MU,marginLeft:8}}>{d.time}</span></div>
                  </div>
                  <p style={{margin:'0 0 10px',fontSize:13,lineHeight:1.55,color:CH}}>{d.text}</p>
                  <div style={{display:'flex',gap:14}}>
                    <button style={{background:'none',border:'none',cursor:'pointer',display:'flex',alignItems:'center',gap:4,color:MU,fontSize:11,padding:0}}>
                      <i className="ti ti-message-circle" style={{fontSize:14}} aria-hidden="true"/> {d.replies} replies
                    </button>
                    <button style={{background:'none',border:'none',cursor:'pointer',display:'flex',alignItems:'center',gap:4,color:MU,fontSize:11,padding:0}}>
                      <i className="ti ti-heart" style={{fontSize:14}} aria-hidden="true"/> {d.likes}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  const TABS=[
    {id:'home',icon:'ti-home',label:'Home'},
    {id:'explore',icon:'ti-compass',label:'Explore'},
    {id:'post',icon:'ti-plus-circle',label:'Post'},
    {id:'communities',icon:'ti-users',label:'Community'},
    {id:'profile',icon:'ti-user-circle',label:'Profile'},
  ];

  const MainApp=()=>{
    const activeTab=tab;
    return(
      <div style={{display:'flex',flexDirection:'column',height:'100%'}}>
        <div style={{flex:1,overflowY:'auto'}}>
          {tab==='home'&&<Home/>}
          {tab==='explore'&&<Explore/>}
          {tab==='post'&&<Post/>}
          {tab==='communities'&&<Communities/>}
          {tab==='profile'&&<Profile/>}
        </div>
        <div style={{background:'#181818',display:'flex',borderTop:'1px solid #2A2A2A',flexShrink:0}}>
          {TABS.map(t=>(
            <button key={t.id} onClick={()=>{setTab(t.id);setHood(null);}} style={{flex:1,padding:'8px 0 10px',background:'none',border:'none',cursor:'pointer',display:'flex',flexDirection:'column',alignItems:'center',gap:2,position:'relative'}}>
              {activeTab===t.id&&<div style={{position:'absolute',top:0,width:18,height:2,background:B,left:'50%',transform:'translateX(-50%)'}}/>}
              <i className={`ti ${t.icon}`} style={{fontSize:t.id==='post'?21:17,color:activeTab===t.id?B:'#555'}} aria-hidden="true"/>
              <span style={{fontSize:9,fontWeight:activeTab===t.id?500:400,color:activeTab===t.id?B:'#555',letterSpacing:0.3}}>{t.label}</span>
            </button>
          ))}
        </div>
      </div>
    );
  };

  return(
    <div style={{display:'flex',justifyContent:'center',alignItems:'flex-start',minHeight:'100vh',background:CR2,padding:'20px 0',fontFamily:"'Manrope',sans-serif"}}>
      <div style={{width:'100%',maxWidth:390,background:CR,minHeight:'100vh',display:'flex',flexDirection:'column',boxShadow:'0 0 60px rgba(0,0,0,0.12)'}}>
        {screen==='onboarding'&&<Onboarding/>}
        {screen==='main'&&<MainApp/>}
        {screen==='property'&&(
          <div style={{flex:1,overflowY:'auto'}}>
            <PropertyDetail/>
          </div>
        )}
      </div>
    </div>
  );
}
