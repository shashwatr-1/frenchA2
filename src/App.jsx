import React, { useEffect, useMemo, useState } from 'react'
import { Button } from './components/ui/button.jsx'
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs.jsx'
import { Input } from './components/ui/input.jsx'
import { Textarea } from './components/ui/textarea.jsx'
import { Checkbox } from './components/ui/checkbox.jsx'
import { Progress } from './components/ui/progress.jsx'
import { Badge } from './components/ui/badge.jsx'
import { Select, SelectItem } from './components/ui/select.jsx'
import { Tooltip } from './components/ui/tooltip.jsx'
import { BookOpen, ClipboardCheck, Headphones, Mic, FileText, GraduationCap, RefreshCcw, Rocket, Sparkles, Calendar, ListChecks, Timer, BarChart3 } from 'lucide-react'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip as ReTooltip } from 'recharts'

const EXAM_DATE_ISO = "2025-09-16T09:00:00+05:30"
function daysUntilExam() {
  const now = new Date();
  const exam = new Date(EXAM_DATE_ISO);
  const diff = exam.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}
function useLocalStorage(key, initial){
  const [value, setValue] = useState(()=>{
    try{ const raw = localStorage.getItem(key); return raw? JSON.parse(raw): initial } catch { return initial }
  })
  useEffect(()=>{ try{ localStorage.setItem(key, JSON.stringify(value)) } catch {} }, [key, value])
  return [value, setValue]
}

const syllabus = {
  Grammar: [
    "Present tense of common -er/-ir/-re verbs",
    "Être, Avoir, Aller, Faire",
    "Passé composé with avoir/être (basic)",
    "Imparfait (intro: context/background)",
    "Near future (aller + infinitive)",
    "Modal verbs: pouvoir, vouloir, devoir (present)",
    "Reflexive verbs (daily routine)",
    "Negation: ne…pas, ne…jamais, ne…plus",
    "Articles: definite/indefinite/partitive",
    "Adjectives: agreement & common irregulars",
    "Comparatives & superlatives (plus/moins/aussi)",
    "Pronouns: direct/indirect (le/la/les, lui/leur)",
    "Question forms: est-ce que, inversion (simple)",
    "Time expressions & prepositions (depuis, pendant)"
  ],
  Vocabulary: [
    "Personal info & introductions",
    "Family & relationships",
    "Daily routine & housework",
    "Food, shopping, at the market",
    "Health & appointments",
    "Travel, directions, transport",
    "Leisure, hobbies, invitations",
    "Education & work basics",
    "Weather & seasons",
    "Accommodation & city services",
    "Online forms & basic emails/messages"
  ],
  Listening: [
    "Announcements (transport, stores)",
    "Voicemail & short informal messages",
    "Simple service interactions (booking, asking info)"
  ],
  Reading: [
    "Notices, posters, leaflets",
    "Short emails/messages",
    "Simple web pages & timetables"
  ],
  Writing: [
    "Short email/message (50–80 words)",
    "Form filling (name, address, reason)",
    "Narrate past events simply (passé composé vs imparfait)"
  ],
  Speaking: [
    "Guided interview: personal info",
    "Role-play (service situation)",
    "Monologue: describe routine/past event/plan"
  ]
}

const readingPassages = [
  {
    id: "rd1",
    title: "Affiche de quartier",
    text: "Samedi prochain, la mairie organise un marché des producteurs locaux de 9h à 13h, place Victor Hugo. Venez découvrir des fromages, des confitures et des légumes de saison. Animations pour les enfants. Entrée gratuite.",
    questions: [
      { q: "Quel jour a lieu le marché ?", options: ["Samedi prochain", "Dimanche prochain", "Aujourd'hui"], answer: 0 },
      { q: "Où se passe l'événement ?", options: ["À la gare", "Place Victor Hugo", "Au parc"], answer: 1 },
      { q: "L'entrée est-elle payante ?", options: ["Oui", "Non", "On ne sait pas"], answer: 1 }
    ]
  },
  {
    id: "rd2",
    title: "Message de Léa",
    text: "Salut ! Je ne peux pas venir au cinéma ce soir. Je dois garder ma petite sœur. On peut y aller demain à 18h ? Dis-moi si ça te va. Bises, Léa.",
    questions: [
      { q: "Pourquoi Léa ne vient pas ?", options: ["Elle est malade", "Elle garde sa sœur", "Elle travaille"], answer: 1 },
      { q: "Quelle heure propose-t-elle demain ?", options: ["16h", "18h", "20h"], answer: 1 }
    ]
  }
]

const listeningItems = [
  {
    id: "ls1",
    title: "Annonce à la gare (transcription simulée)",
    audioNote: "Pas d'audio: entraînement via transcription.",
    transcript: "Attention s'il vous plaît. Le train à destination de Lyon-Part-Dieu partira voie 3 à 10h12. Il desservira Valence et Vienne. Les passagers sont priés de se diriger vers la voie 3.",
    questions: [
      { q: "Quelle est la destination du train ?", options: ["Valence", "Lyon-Part-Dieu", "Vienne"], answer: 1 },
      { q: "À quelle heure part le train ?", options: ["10h12", "10h20", "11h12"], answer: 0 },
      { q: "Quelle voie ?", options: ["1", "2", "3"], answer: 2 }
    ]
  },
  {
    id: "ls2",
    title: "Message vocal (transcription simulée)",
    audioNote: "Pas d'audio: entraînement via transcription.",
    transcript: "Bonjour, ici le cabinet du docteur Bernard. Nous confirmons votre rendez-vous de jeudi à 15h30. Merci d'arriver dix minutes en avance avec votre carte vitale.",
    questions: [
      { q: "Quel jour est le rendez-vous ?", options: ["Mercredi", "Jeudi", "Vendredi"], answer: 1 },
      { q: "À quelle heure ?", options: ["15h", "15h30", "16h"], answer: 1 }
    ]
  }
]

const writingPrompts = [
  { id: "wr1", title: "Email: Invitation simple", instruction: "Écrivez un email (60–80 mots) à un ami pour l'inviter à dîner ce week-end. Indiquez le jour, l'heure, le lieu et proposez un menu simple." },
  { id: "wr2", title: "Message: Raconter un week-end", instruction: "Rédigez un court message (60–80 mots) décrivant ce que vous avez fait le week-end dernier. Utilisez le passé composé et au moins une expression de temps." }
]

const speakingPrompts = [
  { id: "sp1", title: "Présentation personnelle", instruction: "Parlez de vous pendant 1 à 2 minutes : nom, ville, travail/études, famille, loisirs, votre journée typique." },
  { id: "sp2", title: "Jeu de rôle: Réserver une table", instruction: "Vous appelez un restaurant pour réserver une table pour 4 personnes samedi à 20h. Demandez s'il y a une terrasse et si le restaurant propose des plats végétariens." }
]

const grammarFlashcards = [
  { id: "fc1", front: "Passé composé: je (manger)", back: "j'ai mangé" },
  { id: "fc2", front: "Futur proche: nous (aller) au cinéma", back: "nous allons au cinéma" },
  { id: "fc3", front: "Pouvoir (présent): il ___ venir", back: "peut" },
  { id: "fc4", front: "Négation: je (aimer) le café → ?", back: "je n'aime pas le café" }
]

const initialLeitner = { boxes: {1:["fc1","fc2","fc3","fc4"], 2:[], 3:[], 4:[]}, history: [] }

function Header(){
  const d = daysUntilExam()
  return (
    <div className="flex items-center justify-between p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-indigo-50 to-indigo-100 border shadow-sm">
      <div className="flex items-center gap-3">
        <GraduationCap className="w-7 h-7" />
        <div>
          <div className="text-xl sm:text-2xl font-semibold">DELF A2 — Exam Prep</div>
          <div className="text-sm opacity-80 flex items-center gap-2"><Calendar className="w-4 h-4"/> Exam: 16 Sep 2025 (Tout Public)</div>
        </div>
      </div>
      <div className="text-right">
        <div className="text-sm opacity-70">Days until exam</div>
        <div className="text-2xl font-bold">{d}</div>
      </div>
    </div>
  )
}

function SyllabusChecklist(){
  const [checks, setChecks] = useLocalStorage("delfA2_syllabus_checks", {})
  const allItems = Object.entries(syllabus).flatMap(([cat, items]) => items.map(it => `${cat}::${it}`))
  const doneCount = allItems.filter(k => checks[k]).length
  const pct = Math.round((doneCount / allItems.length) * 100)
  function toggle(cat, item){
    const key = `${cat}::${item}`
    setChecks(prev => ({...prev, [key]: !prev[key]}))
  }
  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-xl"><ListChecks className="w-5 h-5"/> Syllabus — Checklist</CardTitle>
        <div className="text-sm opacity-70">Track your coverage across grammar, vocabulary, and each exam skill.</div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-3">
          <Progress value={pct} className="h-2" />
          <Badge>{pct}% covered</Badge>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {Object.entries(syllabus).map(([category, items]) => (
            <div key={category} className="rounded-xl border p-3">
              <div className="font-semibold mb-2 flex items-center gap-2">
                {category === "Listening" && <Headphones className="w-4 h-4" />}
                {category === "Reading" && <BookOpen className="w-4 h-4" />}
                {category === "Writing" && <FileText className="w-4 h-4" />}
                {category === "Speaking" && <Mic className="w-4 h-4" />}
                {(["Grammar","Vocabulary"].includes(category)) && <ClipboardCheck className="w-4 h-4" />}
                {category}
              </div>
              <div className="space-y-2">
                {items.map((item) => {
                  const key = `${category}::${item}`
                  return (
                    <label key={key} className="flex items-start gap-3 text-sm">
                      <Checkbox checked={!!checks[key]} onChange={() => toggle(category, item)} />
                      <span>{item}</span>
                    </label>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function MCQ({ item, onFinish }){
  const [idx, setIdx] = useState(0)
  const [correct, setCorrect] = useState(0)
  const qset = item.questions
  function answer(i){
    if(i===qset[idx].answer) setCorrect(c=>c+1)
    if(idx+1 < qset.length) setIdx(idx+1)
    else onFinish(correct + (i===qset[idx].answer?1:0), qset.length)
  }
  return (
    <div className="space-y-4">
      <div className="font-semibold">{item.title}</div>
      {item.text && <div className="p-3 bg-neutral-50 rounded-xl border text-sm leading-relaxed whitespace-pre-wrap">{item.text}</div>}
      {item.transcript && (
        <div className="space-y-2">
          <div className="text-xs opacity-70">{item.audioNote}</div>
          <div className="p-3 bg-neutral-50 rounded-xl border text-sm leading-relaxed whitespace-pre-wrap">{item.transcript}</div>
        </div>
      )}
      <div className="rounded-xl border p-3">
        <div className="text-sm mb-2">Question {idx+1} / {qset.length}</div>
        <div className="font-medium mb-3">{qset[idx].q}</div>
        <div className="grid sm:grid-cols-3 gap-2">
          {qset[idx].options.map((opt,i)=>(
            <Button key={i} onClick={()=>answer(i)} className="justify-center">{opt}</Button>
          ))}
        </div>
      </div>
    </div>
  )
}

function SkillPractice(){
  const [mode, setMode] = useState("reading")
  const [active, setActive] = useState(null)
  const [score, setScore] = useState(null)
  const pools = { reading: readingPassages, listening: listeningItems }
  function start(id){ setActive(pools[mode].find(x=>x.id===id)); setScore(null) }
  function finish(correct,total){ setScore({correct,total}); setActive(null) }
  return (
    <Card className="shadow-sm">
      <CardHeader><CardTitle className="flex items-center gap-2"><Sparkles className="w-5 h-5" /> Practice — Reading & Listening</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-3 items-center">
          <div className="text-sm">Mode:</div>
          <Select value={mode} onValueChange={setMode} className="w-48">
            <SelectItem value="reading">Reading</SelectItem>
            <SelectItem value="listening">Listening (via transcript)</SelectItem>
          </Select>
        </div>
        {!active && (
          <div className="grid md:grid-cols-2 gap-3">
            {pools[mode].map(item => (
              <div key={item.id} className="rounded-xl border p-3 flex items-start justify-between gap-3 bg-white">
                <div>
                  <div className="font-semibold">{item.title}</div>
                  <div className="text-xs opacity-70">{mode==='reading' ? 'Passage + MCQs' : 'Transcription + MCQs'}</div>
                </div>
                <Button onClick={()=>start(item.id)} className="btn-primary">Start</Button>
              </div>
            ))}
          </div>
        )}
        {active && <MCQ item={active} onFinish={finish} />}
        {score && (
          <div className="rounded-xl border p-4 flex items-center justify-between bg-white">
            <div className="font-medium">Score: {score.correct} / {score.total}</div>
            <Button onClick={()=>setScore(null)}>Dismiss</Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function WritingSpeaking(){
  const [wIndex, setWIndex] = useState(0)
  const [wText, setWText] = useLocalStorage("delfA2_writing_drafts", "")
  const [sIndex, setSIndex] = useState(0)
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><FileText className="w-5 h-5" /> Writing</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <div className="font-medium">{writingPrompts[wIndex].title}</div>
          <div className="text-sm p-3 rounded-xl border bg-neutral-50">{writingPrompts[wIndex].instruction}</div>
          <Textarea rows={8} value={wText} onChange={e=>setWText(e.target.value)} placeholder="Écrivez votre texte ici…"/>
          <div className="flex gap-2">
            <Button onClick={()=>setWIndex((wIndex+1)%writingPrompts.length)}><RefreshCcw className="w-4 h-4" /> New prompt</Button>
            <Button onClick={()=>setWText("")}>Clear</Button>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><Mic className="w-5 h-5" /> Speaking</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <div className="font-medium">{speakingPrompts[sIndex].title}</div>
          <div className="text-sm p-3 rounded-xl border bg-neutral-50">{speakingPrompts[sIndex].instruction}</div>
          <div className="text-xs opacity-70">Tip: Record yourself for 1–2 minutes, then listen and note corrections.</div>
          <Button onClick={()=>setSIndex((sIndex+1)%speakingPrompts.length)}><RefreshCcw className="w-4 h-4" /> New prompt</Button>
        </CardContent>
      </Card>
    </div>
  )
}

function Flashcards(){
  const [deck, setDeck] = useLocalStorage("delfA2_leitner", initialLeitner)
  const [current, setCurrent] = useState(null)
  const [showBack, setShowBack] = useState(false)
  const map = useMemo(()=> new Map(grammarFlashcards.map(f=>[f.id, f])), [])
  const dueToday = useMemo(()=>{
    const today = new Date()
    const day = Math.floor(today.getTime()/(1000*60*60*24))
    const due=[]
    for(const [boxStr, ids] of Object.entries(deck.boxes)){
      const box = Number(boxStr); const interval = Math.pow(2, box-1)
      if(day % interval === 0) ids.forEach(id=>due.push(id))
    }
    return due
  }, [deck])
  function nextCard(){
    const nextId = dueToday[0]
    if(!nextId){ setCurrent(null); return }
    setCurrent(nextId); setShowBack(false)
  }
  useEffect(()=>{ nextCard() }, [dueToday.length])
  function mark(correct){
    const fromBox = Number(Object.entries(deck.boxes).find(([_,ids])=>ids.includes(current))?.[0] || 1)
    const toBox = Math.max(1, Math.min(4, correct ? fromBox+1 : 1))
    setDeck(prev=>{
      const boxes = {...prev.boxes}
      boxes[fromBox] = boxes[fromBox].filter(id=>id!==current)
      boxes[toBox] = [...boxes[toBox], current]
      return { boxes, history: [...prev.history, {date: new Date().toISOString(), reviewed: current, correct}] }
    })
    nextCard()
  }
  return (
    <Card>
      <CardHeader><CardTitle className="flex items-center gap-2"><BookOpen className="w-5 h-5" /> Flashcards — Grammar (Leitner)</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        {dueToday.length===0 && <div className="text-sm opacity-70">No cards due today. Come back tomorrow!</div>}
        {current && (
          <div className="rounded-2xl border p-6 text-center space-y-4 bg-white shadow-sm">
            <div className="text-xs opacity-70">Cards due: {dueToday.length}</div>
            <div className="text-xl font-semibold min-h-[3rem] flex items-center justify-center">{showBack ? map.get(current).back : map.get(current).front}</div>
            <div className="flex gap-2 justify-center">
              <Button onClick={()=>setShowBack(s=>!s)}>{showBack ? "Show front" : "Show answer"}</Button>
              {showBack && (<>
                <Button className="btn-primary" onClick={()=>mark(true)}>I was right</Button>
                <Button onClick={()=>mark(false)}>I was wrong</Button>
              </>)}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function MockTest(){
  const [seed, setSeed] = useState(0)
  const [notes, setNotes] = useLocalStorage("delfA2_mock_notes", "")
  function buildMock(){
    const rd = readingPassages[(seed)%readingPassages.length]
    const ls = listeningItems[(seed+1)%listeningItems.length]
    const wr = writingPrompts[(seed+2)%writingPrompts.length]
    const sp = speakingPrompts[(seed+3)%speakingPrompts.length]
    return { rd, ls, wr, sp }
  }
  const mock = buildMock()
  return (
    <Card>
      <CardHeader><CardTitle className="flex items-center gap-2"><Timer className="w-5 h-5" /> Mock Test — Full Skill Set</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <div className="grid md:grid-cols-2 gap-3">
          <div className="rounded-xl border p-3">
            <div className="font-semibold mb-2">Reading</div>
            <div className="text-sm mb-2">{mock.rd.title}</div>
            <div className="text-xs opacity-70 mb-2">Answer MCQs after reading.</div>
          </div>
          <div className="rounded-xl border p-3">
            <div className="font-semibold mb-2">Listening (Transcript)</div>
            <div className="text-sm mb-2">{mock.ls.title}</div>
            <div className="text-xs opacity-70 mb-2">Read the transcript and answer MCQs.</div>
          </div>
          <div className="rounded-xl border p-3">
            <div className="font-semibold mb-2">Writing</div>
            <div className="text-sm mb-2">{mock.wr.title}</div>
            <div className="text-xs opacity-70 mb-2">{mock.wr.instruction}</div>
          </div>
          <div className="rounded-xl border p-3">
            <div className="font-semibold mb-2">Speaking</div>
            <div className="text-sm mb-2">{mock.sp.title}</div>
            <div className="text-xs opacity-70 mb-2">{mock.sp.instruction}</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={()=>setSeed(s=>s+1)}><RefreshCcw className="w-4 h-4" /> New Mock</Button>
          <Tooltip label="Time yourself: Reading 30 min, Listening 25 min, Writing 45 min, Speaking ~6–8 min (simulated). These are study suggestions only.">
            <Badge>Tip</Badge>
          </Tooltip>
        </div>
        <div>
          <div className="text-sm font-medium mb-1">Notes</div>
          <Textarea rows={4} value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Write mistakes to fix, vocab to review, etc."/>
        </div>
      </CardContent>
    </Card>
  )
}

function ProgressPanel(){
  const [checks] = useLocalStorage("delfA2_syllabus_checks", {})
  const [leitner] = useLocalStorage("delfA2_leitner", initialLeitner)
  const covered = Object.entries(syllabus).flatMap(([cat, items]) => items.map(it => `${cat}::${it}`)).filter(k => checks[k]).length
  const total = Object.values(syllabus).reduce((a,b)=>a+b.length,0)
  const pct = Math.round((covered/total)*100)
  const chartData = [
    { name: "Syllabus", progress: pct },
    { name: "Cards Box1", progress: leitner.boxes[1].length },
    { name: "Box2", progress: leitner.boxes[2].length },
    { name: "Box3", progress: leitner.boxes[3].length },
    { name: "Box4", progress: leitner.boxes[4].length }
  ]
  return (
    <Card>
      <CardHeader><CardTitle className="flex items-center gap-2"><BarChart3 className="w-5 h-5" /> Progress</CardTitle></CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="md:col-span-2 rounded-xl border p-3 bg-white">
            <div className="text-sm opacity-80 mb-2">Overview</div>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <ReTooltip />
                  <Bar dataKey="progress" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="rounded-xl border p-3 bg-white">
            <div className="text-sm opacity-80 mb-2">Checklist completion</div>
            <div className="text-3xl font-bold">{pct}%</div>
            <div className="text-xs opacity-70">Mark items in the Syllabus tab to update.</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function DailyPlan(){
  const daysLeft = daysUntilExam()
  const [minutes, setMinutes] = useLocalStorage("delfA2_daily_minutes", 60)
  const blocks = useMemo(()=>{
    const RL = Math.round(minutes*0.4)
    const GV = Math.round(minutes*0.3)
    const WR = Math.round(minutes*0.2)
    const SP = Math.max(5, minutes - RL - GV - WR)
    return [
      { title: "Reading/Listening", mins: RL, icon: <Headphones className="w-4 h-4" /> },
      { title: "Grammar/Vocab", mins: GV, icon: <ClipboardCheck className="w-4 h-4" /> },
      { title: "Writing", mins: WR, icon: <FileText className="w-4 h-4" /> },
      { title: "Speaking", mins: SP, icon: <Mic className="w-4 h-4" /> }
    ]
  }, [minutes])
  return (
    <Card>
      <CardHeader><CardTitle className="flex items-center gap-2"><Rocket className="w-5 h-5" /> Daily Plan (auto)</CardTitle></CardHeader>
      <CardContent className="space-y-3">
        <div className="text-sm opacity-80">Days left: {daysLeft}. Set your daily study time and follow the suggested blocks.</div>
        <div className="flex items-center gap-2">
          <div className="text-sm">Minutes/day:</div>
          <Input type="number" className="w-28" value={minutes} onChange={e=>setMinutes(Math.max(15, Number(e.target.value || 0)))} />
        </div>
        <div className="grid md:grid-cols-4 gap-3">
          {blocks.map((b,i)=>(
            <div key={i} className="rounded-xl border p-3 bg-neutral-50 flex flex-col gap-2">
              <div className="flex items-center gap-2 font-medium">{b.icon} {b.title}</div>
              <div className="text-2xl font-semibold">{b.mins} min</div>
              <div className="text-xs opacity-70">Tip: Keep a timer and short breaks.</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export default function App(){
  const [tab, setTab] = useState('syllabus')
  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto space-y-6">
      <Header />
      <Tabs value={tab} onValueChange={setTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="syllabus">Syllabus</TabsTrigger>
          <TabsTrigger value="practice">Practice</TabsTrigger>
          <TabsTrigger value="writeSpeak">Write/Speak</TabsTrigger>
          <TabsTrigger value="flashcards">Flashcards</TabsTrigger>
          <TabsTrigger value="mock">Mock Test</TabsTrigger>
          <TabsTrigger value="progress">Progress</TabsTrigger>
        </TabsList>
        <TabsContent value="syllabus" className="space-y-4">
          <SyllabusChecklist />
          <DailyPlan />
        </TabsContent>
        <TabsContent value="practice">
          <SkillPractice />
        </TabsContent>
        <TabsContent value="writeSpeak">
          <WritingSpeaking />
        </TabsContent>
        <TabsContent value="flashcards">
          <Flashcards />
        </TabsContent>
        <TabsContent value="mock">
          <MockTest />
        </TabsContent>
        <TabsContent value="progress">
          <ProgressPanel />
        </TabsContent>
      </Tabs>
      <div className="text-[11px] opacity-60 text-center">
        [Unverified] This study tool is custom-made for practice and planning. It is not an official DELF product and does not guarantee scores.
      </div>
    </div>
  )
}
