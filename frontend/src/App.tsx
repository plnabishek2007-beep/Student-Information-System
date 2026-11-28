import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import axios from 'axios'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { LayoutDashboard, Users, GraduationCap, School, ClipboardCheck, BookOpen, ReceiptIndianRupee, CalendarDays, BarChart3, Settings, Search, Bell, ChevronDown, Menu, X, Plus, Download, Edit2, Trash2, LogOut, Moon, Sun } from 'lucide-react'
import './App.css'

type Student = { id?:number; admissionNumber:string; firstName:string; lastName:string; email:string; phone:string; className:string; department:string; rollNumber:string; enrollmentDate:string; status:string }
type Session = { username:string; name:string; role:string }

const api=axios.create({baseURL:'http://localhost:8080/api'})
const nav=[['Overview',LayoutDashboard],['Students',Users],['Teachers',GraduationCap],['Classes',School],['Attendance',ClipboardCheck],['Grade Book',BookOpen],['Fees',ReceiptIndianRupee],['Calendar',CalendarDays],['Analytics',BarChart3],['Settings',Settings]]

function Login({onLogin}:{onLogin:(s:Session)=>void}){
  const [username,setUsername]=useState('admin@sis.edu'); const [password,setPassword]=useState('admin123'); const [error,setError]=useState('')
  async function submit(e:FormEvent){e.preventDefault(); setError('');
    try{const res=await api.get('/auth/me',{auth:{username,password}}); localStorage.setItem('sis-auth',JSON.stringify({username,password})); onLogin(res.data)}
    catch{setError('Invalid username or password')}
  }
  return <main className="login-page"><section className="login-art"><div className="brand-mark">S</div><h1>Student<br/>Information System</h1><p>Campus operations, insights and student success in one workspace.</p></section>
    <section className="login-form"><form onSubmit={submit}><p className="eyebrow">WELCOME BACK</p><h2>Sign in to CampusOS</h2>{error&&<div className="form-error">{error}</div>}
      <label>Email address<input type="email" value={username} onChange={e=>setUsername(e.target.value)} required/></label>
      <label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></label>
      <button className="primary" type="submit">Sign in</button><div className="demo">Demo: admin@sis.edu / admin123</div></form></section></main>
}

function App(){
  const [session,setSession]=useState<Session|null>(null); const [page,setPage]=useState('Overview'); const [sidebar,setSidebar]=useState(false)
  const [dark,setDark]=useState(false)
  useEffect(()=>{
    const saved=localStorage.getItem('sis-auth');
    if(saved){const c=JSON.parse(saved); api.get('/auth/me',{auth:c}).then(r=>setSession(r.data)).catch(()=>localStorage.removeItem('sis-auth'))}
  },[])
  useEffect(()=>{const saved=localStorage.getItem('sis-auth'); if(saved){const c=JSON.parse(saved); api.defaults.auth=c}},[session])
  function logout(){localStorage.removeItem('sis-auth'); setSession(null)}
  if(!session)return <Login onLogin={setSession}/>
  return <div className={dark?'app dark':'app'}><aside className={sidebar?'sidebar open':'sidebar'}><div className="logo"><div className="brand-mark small">S</div><span>CampusOS</span></div>
    <nav>{nav.map(([label,Icon])=>{const I=Icon as typeof LayoutDashboard; return <button key={label as string} className={page===label?'active':''} onClick={()=>{setPage(label as string);setSidebar(false)}}><I size={18}/>{label as string}</button>})}</nav>
    <button className="logout" onClick={logout}><LogOut size={18}/>Sign out</button></aside>
    <div className="shell"><header><button className="icon mobile" onClick={()=>setSidebar(!sidebar)}>{sidebar?<X/>:<Menu/>}</button><div className="search"><Search size={17}/><input placeholder="Search anything..."/></div><div className="header-actions"><button className="icon" onClick={()=>setDark(!dark)}>{dark?<Sun size={18}/>:<Moon size={18}/>}</button><button className="icon"><Bell size={18}/><i/></button><div className="avatar">{session.name.split(' ').map(n=>n[0]).join('').slice(0,2)}</div><div className="profile"><strong>{session.name}</strong><span>{session.role}</span></div><ChevronDown size={16}/></div></header>
      <main className="content"><div className="page-heading"><div><p className="eyebrow">ACADEMIC YEAR 2026-27</p><h1>{page}</h1></div>{page==='Students'&&<button className="primary small"><Plus size={17}/>Add student</button>}</div>
        {page==='Overview'&&<Dashboard/>}
        {page==='Students'&&<Students/>}
        {page==='Attendance'&&<AttendancePage/>}
        {page==='Grade Book'&&<GradePage/>}
        {!['Overview','Students','Attendance','Grade Book'].includes(page)&&<Placeholder page={page}/>}
      </main></div></div>
}

function Dashboard(){
  const [stats,setStats]=useState<any>({})
  useEffect(()=>{api.get('/dashboard/stats').then(r=>setStats(r.data)).catch(()=>{})},[])
  const cards=[['Total students',stats.totalStudents??30,'12.5%','+8 this month'],['Total teachers',stats.totalTeachers??8,'4.2%','+2 this month'],['Active classes',stats.totalClasses??5,'0%','Across 5 departments'],['Avg. attendance',stats.attendancePercentage??94,'2.1%','This semester']]
  const enroll=[{m:'Jan',v:18},{m:'Feb',v:22},{m:'Mar',v:26},{m:'Apr',v:25},{m:'May',v:28},{m:'Jun',v:30}]
  const attendance=[{n:'Present',v:82},{n:'Absent',v:8},{n:'Late',v:6},{n:'Leave',v:4}]
  return <><div className="stats">{cards.map((c,i)=><article className="stat" key={c[0]}><div className={'stat-icon s'+i}>{i===0?<Users/>:i===1?<GraduationCap/>:i===2?<School/>:<ClipboardCheck/>}</div><div><span>{c[0]}</span><strong>{c[1]}</strong><small className={i<2?'up':''}>{c[2]} <em>{c[3]}</em></small></div></article>)}</div>
    <div className="grid2"><article className="panel"><div className="panel-head"><div><h3>Student enrollment</h3><p>Monthly admissions</p></div><button className="text">This year <ChevronDown size={14}/></button></div><div className="chart"><ResponsiveContainer><AreaChart data={enroll}><defs><linearGradient id="fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#5664d2" stopOpacity={.28}/><stop offset="100%" stopColor="#5664d2" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="m"/><YAxis/><Tooltip/><Area type="monotone" dataKey="v" stroke="#5664d2" fill="url(#fill)" strokeWidth={2}/></AreaChart></ResponsiveContainer></div></article>
    <article className="panel"><div className="panel-head"><div><h3>Attendance overview</h3><p>Current month</p></div></div><div className="chart"><ResponsiveContainer><BarChart data={attendance}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="n"/><YAxis/><Tooltip/><Bar dataKey="v" fill="#5664d2" radius={[6,6,0,0]}/></BarChart></ResponsiveContainer></div></article></div>
    <article className="panel"><div className="panel-head"><div><h3>Recently enrolled students</h3><p>Latest admissions in the system</p></div></div><Recent/></article></>
}

function Recent(){
  const [rows,setRows]=useState<Student[]>([])
  useEffect(()=>{api.get('/students').then(r=>setRows(r.data.slice(-5).reverse())).catch(()=>{})},[])
  return <div className="table-wrap"><table><thead><tr><th>Student</th><th>Admission no.</th><th>Class</th><th>Status</th><th>Enrollment date</th></tr></thead><tbody>{rows.map(s=><tr key={s.id}><td><b>{s.firstName} {s.lastName}</b><small>{s.email}</small></td><td>{s.admissionNumber}</td><td>{s.className}</td><td><span className={s.status==='Active'?'badge green':'badge gray'}>{s.status}</span></td><td>{s.enrollmentDate}</td></tr>)}</tbody></table></div>
}

function Students(){
  const [rows,setRows]=useState<Student[]>([]); const [search,setSearch]=useState(''); const [show,setShow]=useState(false)
  const empty:Student={admissionNumber:'',firstName:'',lastName:'',email:'',phone:'',className:'',department:'',rollNumber:'',enrollmentDate:'',status:'Active'}
  const [form,setForm]=useState<Student>(empty)
  async function load(){const r=await api.get('/students');setRows(r.data)} useEffect(()=>{load()},[])
  const filtered=useMemo(()=>rows.filter(r=>`${r.firstName} ${r.lastName} ${r.admissionNumber} ${r.className}`.toLowerCase().includes(search.toLowerCase())),[rows,search])
  async function save(e:FormEvent){e.preventDefault(); await api.post('/students',form);setShow(false);setForm(empty);load()}
  async function remove(id?:number){if(id&&confirm('Delete this student?')){await api.delete('/students/'+id);load()}}
  return <><div className="toolbar"><div className="search table-search"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search students"/></div><button className="secondary" onClick={()=>exportCsv(rows)}><Download size={16}/>Export</button><button className="primary" onClick={()=>setShow(true)}><Plus size={16}/>New student</button></div>
    <article className="panel"><div className="table-wrap"><table><thead><tr><th>Student</th><th>Admission no.</th><th>Roll</th><th>Class</th><th>Status</th><th>Actions</th></tr></thead><tbody>{filtered.map(s=><tr key={s.id}><td><b>{s.firstName} {s.lastName}</b><small>{s.email}</small></td><td>{s.admissionNumber}</td><td>{s.rollNumber}</td><td>{s.className}</td><td><span className={s.status==='Active'?'badge green':'badge gray'}>{s.status}</span></td><td><button className="row-btn"><Edit2 size={15}/></button><button className="row-btn danger" onClick={()=>remove(s.id)}><Trash2 size={15}/></button></td></tr>)}</tbody></table></div></article>
    {show&&<div className="modal-back" onMouseDown={()=>setShow(false)}><form className="modal" onSubmit={save} onMouseDown={e=>e.stopPropagation()}><div className="modal-head"><h2>Add student</h2><button type="button" className="icon" onClick={()=>setShow(false)}><X/></button></div><div className="form-grid">{Object.entries({admissionNumber:'Admission no.',firstName:'First name',lastName:'Last name',email:'Email',phone:'Phone',className:'Class',department:'Department',rollNumber:'Roll no.'}).map(([k,label])=><label key={k}>{label}<input value={(form as any)[k]} onChange={e=>setForm({...form,[k]:e.target.value})} required={k!=='phone'}/></label>)}</div><button className="primary" type="submit">Create student</button></form></div>}
  </>
}

function AttendancePage(){
  const [rows,setRows]=useState<any[]>([]); useEffect(()=>{api.get('/attendance').then(r=>setRows(r.data)).catch(()=>{})},[])
  const counts={PRESENT:rows.filter(r=>r.status==='PRESENT').length,ABSENT:rows.filter(r=>r.status==='ABSENT').length,LATE:rows.filter(r=>r.status==='LATE').length,LEAVE:rows.filter(r=>r.status==='LEAVE').length}
  return <><div className="stats compact">{Object.entries(counts).map(([k,v])=><article className="stat" key={k}><div className="stat-icon s0"><ClipboardCheck/></div><div><span>{k}</span><strong>{v}</strong></div></article>)}</div><article className="panel"><div className="panel-head"><div><h3>Attendance records</h3><p>Unique daily student records</p></div><button className="primary" onClick={()=>exportCsv(rows)}><Download size={16}/>Export CSV</button></div><div className="table-wrap"><table><thead><tr><th>Student</th><th>Date</th><th>Status</th><th>Remarks</th></tr></thead><tbody>{rows.map(r=><tr key={r.id}><td>{r.student?.firstName} {r.student?.lastName}</td><td>{r.attendanceDate}</td><td><span className={r.status==='PRESENT'?'badge green':'badge gray'}>{r.status}</span></td><td>{r.remarks||'-'}</td></tr>)}</tbody></table></div></article></>
}

function GradePage(){
  const [rows,setRows]=useState<any[]>([]); useEffect(()=>{api.get('/grades').then(r=>setRows(r.data)).catch(()=>{})},[])
  return <article className="panel"><div className="panel-head"><div><h3>Grade book</h3><p>Term performance and grade records</p></div><button className="primary" onClick={()=>exportCsv(rows)}><Download size={16}/>Export</button></div><div className="table-wrap"><table><thead><tr><th>Student</th><th>Subject</th><th>Exam</th><th>Marks</th><th>Percentage</th><th>Grade</th></tr></thead><tbody>{rows.map(r=>{const p=r.maximumMarks?Math.round(r.marksObtained/r.maximumMarks*100):0;return <tr key={r.id}><td>{r.student?.firstName} {r.student?.lastName}</td><td>{r.subject}</td><td>{r.examType}</td><td>{r.marksObtained}/{r.maximumMarks}</td><td>{p}%</td><td><span className="badge green">{p>=90?'A':p>=80?'B':p>=70?'C':p>=60?'D':'F'}</span></td></tr>})}</tbody></table></div></article>
}

function Placeholder({page}:{page:string}){return <article className="panel placeholder"><div className="placeholder-icon"><School size={30}/></div><h2>{page}</h2><p>This workspace is connected to the Student Information System backend and ready for module-specific operations.</p><div className="feature-row"><span>Search & filter</span><span>Role protected</span><span>Persistent data</span></div></article>}
function exportCsv(rows:any[]){
  if(!rows.length)return
  const cols=Object.keys(rows[0]).filter(k=>typeof rows[0][k]!=='object')
  const csv=[cols.join(','),...rows.map(r=>cols.map(c=>JSON.stringify(r[c]??'')).join(','))].join('\n')
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='sis-export.csv';a.click();URL.revokeObjectURL(a.href)
}
export default App
