import { useRef, useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import {
  ArrowDown,
  ArrowRight,
  Brain,
  Check,
  CircleGauge,
  CloudRain,
  Footprints,
  HeartPulse,
  Leaf,
  Pause,
  ShieldCheck,
  Sparkles,
  SunMedium,
  Wind,
} from 'lucide-react'

type Mood = 'baixo' | 'equilibrado' | 'elevado'

interface Activity {
  title: string
  duration: string
  description: string
  icon: LucideIcon
}

interface Routine {
  eyebrow: string
  title: string
  summary: string
  note: string
  duration: string
  icon: LucideIcon
  activities: Activity[]
}

const moodOptions: Array<{
  value: Mood
  label: string
  description: string
  icon: LucideIcon
}> = [
  {
    value: 'baixo',
    label: 'Energia baixa',
    description: 'Pouca energia, tristeza ou dificuldade em começar.',
    icon: CloudRain,
  },
  {
    value: 'equilibrado',
    label: 'Equilibrado',
    description: 'Humor estável e disponibilidade para avançar.',
    icon: SunMedium,
  },
  {
    value: 'elevado',
    label: 'Muito acelerado',
    description: 'Energia intensa, agitação ou pensamentos rápidos.',
    icon: CircleGauge,
  },
]

const routines: Record<Mood, Routine> = {
  baixo: {
    eyebrow: 'Ativação suave',
    title: 'Começar pequeno também conta.',
    summary:
      'A proposta de hoje é devolver movimento ao corpo sem exigir desempenho. Faça apenas o que parecer possível e pare se surgir desconforto.',
    note: 'Ritmo lento, luz natural e expectativas pequenas.',
    duration: '25–30 min',
    icon: Leaf,
    activities: [
      {
        title: 'Respiração alternada suave',
        duration: '5 min',
        description:
          'Respire devagar, alternando as narinas sem forçar ou reter o ar. Mantenha os ombros soltos.',
        icon: Wind,
      },
      {
        title: 'Mobilidade ao sol',
        duration: '12 min',
        description:
          'Faça movimentos simples de braços, coluna e pernas junto a uma janela ou ao ar livre.',
        icon: SunMedium,
      },
      {
        title: 'Caminhada de presença',
        duration: '10 min',
        description:
          'Caminhe num ritmo confortável e repare em cinco coisas à sua volta, sem procurar bater metas.',
        icon: Footprints,
      },
    ],
  },
  equilibrado: {
    eyebrow: 'Progressão consciente',
    title: 'Use a estabilidade para criar consistência.',
    summary:
      'Hoje há espaço para consolidar hábitos. Combine foco, equilíbrio e movimento moderado, respeitando o seu nível habitual.',
    note: 'Intenção clara, esforço moderado e recuperação completa.',
    duration: '35–45 min',
    icon: Sparkles,
    activities: [
      {
        title: 'Atenção à respiração',
        duration: '10 min',
        description:
          'Observe o ar a entrar e a sair. Quando a mente se afastar, regresse com gentileza à sensação da respiração.',
        icon: Brain,
      },
      {
        title: 'Equilíbrio e mobilidade',
        duration: '10 min',
        description:
          'Pratique a postura da árvore e sequências lentas, usando uma parede como apoio se necessário.',
        icon: Leaf,
      },
      {
        title: 'Movimento moderado',
        duration: '20 min',
        description:
          'Escolha caminhada rápida, corrida leve ou treino de força com intensidade em que ainda consegue falar.',
        icon: HeartPulse,
      },
    ],
  },
  elevado: {
    eyebrow: 'Ancoragem e pausa',
    title: 'Menos estímulo, mais contacto com o presente.',
    summary:
      'O objetivo não é gastar toda a energia, mas reduzir estímulos e criar sinais de segurança. Evite exercício intenso, cafeína e decisões impulsivas.',
    note: 'Ambiente silencioso, movimentos lentos e apoio próximo.',
    duration: '20–30 min',
    icon: Pause,
    activities: [
      {
        title: 'Expiração prolongada',
        duration: '5 min',
        description:
          'Inspire confortavelmente e expire um pouco mais devagar. Não retenha o ar se isso aumentar a agitação.',
        icon: Wind,
      },
      {
        title: 'Posturas restaurativas',
        duration: '12 min',
        description:
          'Experimente a postura da criança ou deite-se com as pernas apoiadas, num espaço com pouca luz.',
        icon: Leaf,
      },
      {
        title: 'Movimento de ancoragem',
        duration: '8 min',
        description:
          'Transfira lentamente o peso entre os pés e note três pontos de contacto de cada pé com o chão.',
        icon: Footprints,
      },
    ],
  },
}

export default function RoutinePlanner() {
  const [selectedMood, setSelectedMood] = useState<Mood>('equilibrado')
  const [activeMood, setActiveMood] = useState<Mood | null>(null)
  const resultRef = useRef<HTMLElement>(null)

  const generateRoutine = () => {
    setActiveMood(selectedMood)
    window.setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 80)
  }

  const routine = activeMood ? routines[activeMood] : null
  const RoutineIcon = routine?.icon ?? Leaf

  return (
    <main className="site-shell">
      <div className="grain" aria-hidden="true" />
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Mente e Corpo — início">
          <span className="brand-mark"><Leaf size={18} strokeWidth={2.2} /></span>
          <span>Mente <i>&</i> Corpo</span>
        </a>
        <span className="topbar-note">Um ritual de cada vez</span>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="kicker"><span>01</span> Check-in diário</p>
          <h1>O corpo escuta.<br /><em>A mente também.</em></h1>
          <p className="hero-intro">
            Escolha como se sente e receba uma rotina breve de movimento,
            respiração e presença para acompanhar o seu ritmo de hoje.
          </p>
          <a className="text-link" href="#check-in">
            Fazer o check-in <ArrowDown size={17} />
          </a>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="sun-shape" />
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="figure-head" />
          <div className="figure-body" />
          <svg className="botanical" viewBox="0 0 220 280" fill="none">
            <path d="M31 276C76 211 77 132 80 31M78 146C52 119 35 91 30 53M79 111C111 90 128 64 137 30M78 192C111 167 137 137 153 101M76 226C48 209 23 184 7 157" />
            <path d="M30 53C47 55 59 68 61 88C42 85 30 73 30 53ZM137 30C139 52 128 66 108 71C108 50 117 36 137 30ZM153 101C156 122 146 137 127 144C125 124 134 108 153 101ZM7 157C28 158 42 169 47 188C27 187 13 176 7 157Z" />
          </svg>
          <div className="art-caption">
            <span>Hoje</span>
            <strong>presença<br />antes de<br />performance</strong>
          </div>
        </div>
      </section>

      <section className="checkin-section" id="check-in">
        <div className="section-heading">
          <p className="kicker"><span>02</span> Sintonizar</p>
          <h2>Como está a sua energia <em>agora?</em></h2>
          <p>Não há respostas certas. Escolha a opção mais próxima deste momento.</p>
        </div>

        <div className="mood-grid" role="radiogroup" aria-label="Nível de energia atual">
          {moodOptions.map((option) => {
            const Icon = option.icon
            const isSelected = selectedMood === option.value
            return (
              <button
                className={`mood-card ${isSelected ? 'is-selected' : ''}`}
                key={option.value}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => setSelectedMood(option.value)}
              >
                <span className="mood-check">{isSelected && <Check size={14} strokeWidth={3} />}</span>
                <span className="mood-icon"><Icon size={27} strokeWidth={1.7} /></span>
                <strong>{option.label}</strong>
                <span>{option.description}</span>
              </button>
            )
          })}
        </div>

        <button className="generate-button" type="button" onClick={generateRoutine}>
          Criar a minha rotina
          <span><ArrowRight size={19} /></span>
        </button>
      </section>

      {routine && (
        <section className={`routine-result routine-${activeMood}`} ref={resultRef} aria-live="polite">
          <div className="routine-sidebar">
            <p className="kicker"><span>03</span> A sua prática</p>
            <div className="routine-emblem"><RoutineIcon size={38} strokeWidth={1.4} /></div>
            <span className="routine-duration">{routine.duration}</span>
            <span className="routine-duration-label">tempo total sugerido</span>
          </div>

          <div className="routine-content">
            <span className="routine-eyebrow">{routine.eyebrow}</span>
            <h2>{routine.title}</h2>
            <p className="routine-summary">{routine.summary}</p>

            <div className="activity-list">
              {routine.activities.map((activity, index) => {
                const Icon = activity.icon
                return (
                  <article className="activity" key={activity.title}>
                    <span className="activity-number">0{index + 1}</span>
                    <span className="activity-icon"><Icon size={23} strokeWidth={1.6} /></span>
                    <div>
                      <div className="activity-heading">
                        <h3>{activity.title}</h3>
                        <span>{activity.duration}</span>
                      </div>
                      <p>{activity.description}</p>
                    </div>
                  </article>
                )
              })}
            </div>

            <div className="routine-note">
              <ShieldCheck size={21} />
              <p><strong>Lembrete de hoje:</strong> {routine.note}</p>
            </div>
          </div>
        </section>
      )}

      <aside className="care-note">
        <ShieldCheck size={22} />
        <p>
          <strong>Este guia não substitui apoio clínico.</strong> Se notar mudanças intensas de humor,
          redução marcada do sono ou risco para si ou para outra pessoa, contacte a sua equipa de saúde
          ou o serviço de emergência local.
        </p>
      </aside>

      <footer>
        <span>Mente & Corpo</span>
        <p>Uma pausa consciente para apoiar o seu dia.</p>
      </footer>
    </main>
  )
}
