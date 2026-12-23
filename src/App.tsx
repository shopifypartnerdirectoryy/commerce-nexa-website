import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Headphones,
  Menu,
  MessageCircle,
  Mic2,
  MonitorPlay,
  Play,
  ShieldCheck,
  Sparkles,
  Users,
  Video,
  X,
  Zap,
  CalendarDays,
  ClipboardCheck,
  Radio,
  Presentation,
  CircleHelp,
  Globe2,
  Mail,
  Instagram,
  Linkedin,
  Youtube,
} from 'lucide-react';

const WHATSAPP =
  'https://wa.me/17783000935?text=Hi%20Commerce%20Nexa%2C%20I%20need%20Zoom%20meeting%20support.';
const SOCIALS = [
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/thecommercenexa',
    icon: Instagram,
  },
  {
    name: 'TikTok',
    url: 'https://www.tiktok.com/@thecommercenexa',
    icon: Play,
  },
  {
    name: 'YouTube',
    url: 'https://www.youtube.com/@thecommercenexa',
    icon: Youtube,
  },
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/thecommercenexa',
    icon: Globe2,
  },
  { name: 'X', url: 'https://x.com/thecommercenexa', icon: ArrowUpRight },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/company/commercenexa',
    icon: Linkedin,
  },
];
const services = [
  {
    n: '01',
    title: 'Zoom Meeting Management',
    price: 'From $50',
    desc: 'Professional Zoom meeting setup, hosting and live operational support for business meetings, team sessions, coaching calls and online gatherings.',
    icon: Video,
    points: [
      'Meeting setup and configuration',
      'Waiting room and participant admission',
      'Mute, chat and screen-share support',
      'Recording assistance',
    ],
  },
  {
    n: '02',
    title: 'Zoom Virtual Assistant',
    price: 'From $400 / month',
    desc: 'A dedicated remote assistant for the administrative work behind your recurring online meetings.',
    icon: Headphones,
    points: [
      'Scheduling and calendar coordination',
      'Invitations and reminders',
      'Meeting notes and attendance records',
      'Recording organization and follow-up',
    ],
  },
  {
    n: '03',
    title: 'Participant & Audience Management',
    price: 'From $50 / event',
    desc: 'Keep attendees organized, supported and properly coordinated throughout your online event.',
    icon: Users,
    points: [
      'Waiting room and admission management',
      'Participant support and chat moderation',
      'Breakout room coordination',
      'Polls, Q&A and attendance tracking',
    ],
  },
  {
    n: '04',
    title: 'Live Session Support',
    price: 'Discuss your event',
    desc: 'Practical live technical support during online meetings, webinars and virtual events, helping hosts manage issues as sessions happen.',
    icon: Headphones,
    points: [
      'Live technical assistance during events',
      'Audio, video and screen-share troubleshooting',
      'Presenter and participant support',
      'Session monitoring and issue coordination',
    ],
  },
  {
    n: '05',
    title: 'Webinar Setup & Management',
    price: 'From $150',
    desc: 'Complete webinar solutions, including webinar setup, management and production support for professionally coordinated, interactive online events.',
    icon: Radio,
    points: [
      'Run-of-show and event preparation',
      'Speaker rehearsals and spotlight management',
      'Branded presentation and lower thirds',
      'Interactive engagement and recording support',
    ],
  },
];
const packages = [
  {
    name: 'Starter',
    price: '$50',
    unit: 'per event',
    label: 'Perfect for simple meetings',
    desc: 'Reliable essentials for a smooth, well-managed session.',
    features: [
      'Zoom meeting setup',
      'Waiting room and participant admission',
      'Muting and chat monitoring',
      'Recording assistance',
      'Up to 1 hour of support',
      'Up to 50 attendees',
    ],
    cta: 'Book Starter',
  },
  {
    name: 'Standard',
    price: '$150',
    unit: 'per event',
    label: 'Most popular',
    desc: 'More coordination and interaction for a polished event.',
    features: [
      'Everything in Starter',
      'Pre-event technical rehearsal',
      'Polls and Q&A management',
      'Breakout room coordination',
      'Speaker spotlight management',
      'Post-event report',
      'Up to 2 hours · 200 attendees',
    ],
    popular: true,
    cta: 'Choose Standard',
  },
  {
    name: 'Premium',
    price: '$300',
    unit: 'per event',
    label: 'Complete webinar production',
    desc: 'A dedicated production experience for your bigger moments.',
    features: [
      'Everything in Standard',
      'Professional run-of-show',
      'Branded webinar presentation',
      'Lower thirds and speaker IDs',
      'Two dedicated producers',
      'Interactive engagement games',
      'Up to 4 hours · 500 attendees',
      'One highlight clip',
    ],
    cta: 'Book Premium',
  },
  {
    name: 'Monthly Virtual Assistant',
    price: '$400',
    unit: 'per month',
    label: 'Best for recurring meetings',
    desc: 'Consistent operational support for your meeting calendar.',
    features: [
      'Management of 8 meetings monthly',
      'Meeting scheduling and calendar coordination',
      'Participant reminders',
      'Meeting notes',
      'Recording organization',
      'Follow-up assistance',
    ],
    cta: 'Get Monthly Support',
  },
];
const faqs = [
  [
    'How quickly can I book a producer?',
    'Contact us directly through WhatsApp. We aim to respond within five minutes during published support hours. Bookings depend on availability and event requirements.',
  ],
  [
    'Do you provide the Zoom license?',
    'No. Clients use their own Zoom accounts. We handle meeting operations and production using authorized access.',
  ],
  [
    'What happens if there is a technical problem?',
    'We conduct preparation checks and use agreed backup procedures. We work to resolve issues quickly, although third-party outages and client-side connectivity issues are outside our direct control.',
  ],
  [    'How do I pay?',
    'We accept supported payment methods including PayPal, Wise and bank transfer, subject to availability and payment verification. Payment instructions are provided during booking.',
  ],
  [
    'Do you work with international clients?',
    'Yes. We serve clients in the United States, United Kingdom, Canada, Nigeria and other international markets, coordinating across time zones.',
  ],
  [
    'Can you manage recurring Zoom meetings?',
    'Yes. Our Monthly Virtual Assistant plan includes management of eight meetings per month, along with scheduling, notes and follow-up support.',
  ],
  [
    'Can you manage large webinars?',
    'Yes. Our Premium package supports up to 500 attendees, subject to your Zoom license, event configuration and agreed production scope.',
  ],
  [
    'Do you provide recordings?',
    'Recording assistance is included in our packages. Final delivery depends on your Zoom recording configuration and storage permissions.',
  ],
  [
    'Can I hire you for just one event?',
    'Absolutely. Starter, Standard and Premium are priced per event. You do not need a monthly contract.',
  ],
  [
    'Do you provide a rehearsal?',
    'A pre-event rehearsal is included in Standard and Premium packages. Additional rehearsal arrangements can be discussed for Starter bookings.',
  ],
];
const steps = [
  [
    '01',
    'Book your producer',
    'Tell us about your event, preferred date, audience size and support requirements.',
    CalendarDays,
  ],
  [
    '02',
    'Preparation & rehearsal',
    'We configure the meeting, coordinate speakers, test technical requirements and prepare the event plan.',
    ClipboardCheck,
  ],
  [
    '03',
    'Live event management',
    'Our producer manages the meeting, participants, presentation and audience interaction according to your package.',
    Radio,
  ],
  [
    '04',
    'Recording & report',
    'Receive your agreed recording, highlight clip where included and post-event report.',
    CheckCircle2,
  ],
];
const nav = [
  ['Home', 'home'],
  ['Services', 'services'],
  ['Pricing', 'pricing'],
  ['How It Works', 'how-it-works'],
  ['About', 'about'],
  ['Book a Call', 'book-a-call'],
];

function App() {
  const [route, setRoute] = useState(
    () => window.location.pathname.replace(/^\/+|\/+$/g, '') || window.location.hash.replace('#/', '') || 'home'
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [form, setForm] = useState({
    name: '',
    email: '',
    date: '',
    service: 'Zoom Meeting Management',
    duration: '1 hour',
    attendees: '',
    message: '',
  });
  const [formError, setFormError] = useState('');
  useEffect(() => {
    const update = () =>
      setRoute(window.location.pathname.replace(/^\/+|\/+$/g, '') || window.location.hash.replace('#/', '') || 'home');
    window.addEventListener('popstate', update);
    window.addEventListener('hashchange', update);
    return () => {
      window.removeEventListener('popstate', update);
      window.removeEventListener('hashchange', update);
    };
  }, []);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setMenuOpen(false);
  }, [route]);
  useEffect(() => {
    const pageMeta: Record<string, { title: string; description: string }> = {
      home: {
        title: 'Commerce Nexa | Professional Zoom Meeting & Webinar Support',
        description: 'Commerce Nexa helps businesses, organizations and event hosts run seamless Zoom meetings and webinars with professional setup, hosting and live support.',
      },
      services: {
        title: 'Zoom Meeting & Webinar Support Services | Commerce Nexa',
        description: 'Explore Zoom meeting setup and hosting, participant management, live session support, webinar management and technical event support.',
      },
      pricing: {
        title: 'Zoom Meeting & Webinar Support Pricing | Commerce Nexa',
        description: 'Review Commerce Nexa packages for professional Zoom meeting management, participant support and webinar production. Prices in USD.',
      },
      'how-it-works': {
        title: 'How Our Zoom Meeting Support Works | Commerce Nexa',
        description: 'See how Commerce Nexa prepares, manages and supports your online meeting or webinar, from booking and rehearsal to live delivery.',
      },
      about: {
        title: 'About Commerce Nexa | Zoom & Webinar Specialists',
        description: 'Learn how Commerce Nexa supports businesses, organizations and event hosts with organized Zoom meetings and professionally managed webinars.',
      },
      'book-a-call': {
        title: 'Book Zoom Meeting & Webinar Support | Commerce Nexa',
        description: 'Contact Commerce Nexa to discuss Zoom meeting hosting, webinar setup, participant management and live technical support for your event.',
      },
    };
    const meta = pageMeta[route] || pageMeta.home;
    const canonical = `https://www.commercenexa.com/${route === 'home' ? '' : `${route}/`}`;
    document.title = meta.title;
    const setMeta = (selector: string, attribute: string, value: string, create: () => HTMLElement) => {
      let element = document.head.querySelector(selector) as HTMLElement | null;
      if (!element) {
        element = create();
        document.head.appendChild(element);
      }
      element.setAttribute(attribute, value);
    };
    setMeta('meta[name="description"]', 'content', meta.description, () => {
      const el = document.createElement('meta'); el.setAttribute('name', 'description'); return el;
    });
    setMeta('link[rel="canonical"]', 'href', canonical, () => {
      const el = document.createElement('link'); el.setAttribute('rel', 'canonical'); return el;
    });
    const og = [
      ['og:title', meta.title], ['og:description', meta.description],
      ['og:type', 'website'], ['og:url', canonical],
      ['og:site_name', 'Commerce Nexa'],
      ['og:image', 'https://www.commercenexa.com/og-commerce-nexa.svg'],
    ];
    og.forEach(([property, content]) => setMeta(`meta[property="${property}"]`, 'content', content, () => {
      const el = document.createElement('meta'); el.setAttribute('property', property); return el;
    }));
    const twitter = [
      ['twitter:card', 'summary_large_image'], ['twitter:title', meta.title],
      ['twitter:description', meta.description],
      ['twitter:image', 'https://www.commercenexa.com/og-commerce-nexa.svg'],
    ];
    twitter.forEach(([name, content]) => setMeta(`meta[name="${name}"]`, 'content', content, () => {
      const el = document.createElement('meta'); el.setAttribute('name', name); return el;
    }));
  }, [route]);
  const go = (path: string) => {
    const destination = path === 'home' ? '/' : `/${path}/`;
    if (window.location.pathname !== destination) {
      window.history.pushState({}, '', destination);
    }
    setRoute(path);
    setMenuOpen(false);
  };
  const submitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setFormError('Please complete your name, email and event details.');
      return;
    }
    const msg = `Hello Commerce Nexa, I'd like to discuss an event.\nName: ${form.name}\nEmail: ${form.email}\nEvent date: ${form.date || 'Not decided'}\nService: ${form.service}\nDuration: ${form.duration}\nExpected attendees: ${form.attendees || 'Not sure'}\nDetails: ${form.message}`;
    window.open(
      'https://wa.me/17783000935?text=' + encodeURIComponent(msg),
      '_blank',
      'noopener,noreferrer'
    );
    setFormError(
      'WhatsApp has opened with your inquiry. Please press Send in WhatsApp to deliver it to our team.'
    );
  };
  const Logo = () => (
    <a
      className="brand"
      href="/"
      onClick={() => go('home')}
      aria-label="Commerce Nexa home"
    >
      <img className="brand-logo" src="/resources/commerce-nexa-logo.png" alt="Commerce Nexa logo" width="43" height="43" decoding="async" />
      <span>
        COMMERCE<span className="brand-accent">NEXA</span>
        <small>WE RUN YOUR ZOOM MEETINGS FOR YOU</small>
      </span>
    </a>
  );
  const Button = ({
    children,
    to = 'book-a-call',
    secondary = false,
  }: {
    children: React.ReactNode;
    to?: string;
    secondary?: boolean;
  }) => (
    <a
      className={secondary ? 'btn btn-outline' : 'btn'}
      href={to === 'home' ? '/' : `/${to}/`}
      onClick={() => go(to)}
    >
      {children}
      <ArrowUpRight size={16} />
    </a>
  );
  const Header = () => (
    <header className="header">
      <div className="nav-wrap">
        <Logo />
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {nav.map(([label, path]) => (
            <a
              key={path}
              className={route === path ? 'active' : ''}
              href={path === 'home' ? '/' : `/${path}/`}
              onClick={() => go(path)}
            >
              {label}
            </a>
          ))}
          <a
            className="btn nav-cta"
            href="/book-a-call/"
            onClick={() => go('book-a-call')}
          >
            Book your producer <ArrowUpRight size={15} />
          </a>
        </nav>
        <button
          className="mobile-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
  const Footer = () => (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo />
            <p>
              Professional Zoom meeting management and webinar support for
              businesses, organizations and event hosts worldwide.
            </p>
            <a className="footer-mail" href="mailto:info@commercenexa.com">
              <Mail size={15} /> info@commercenexa.com
            </a>
          </div>
          <div>
            <h4>Explore</h4>
            {nav.map(([l, p]) => (
              <a key={p} href={p === 'home' ? '/' : `/${p}/`} onClick={() => go(p)}>
                {l}
              </a>
            ))}
          </div>          <div>
            <h4>Get in touch</h4>
            <a href="https://wa.me/17783000935">+1 (778) 300-0935</a>
            <a href="mailto:info@commercenexa.com">info@commercenexa.com</a>
            <a href="mailto:support@commercenexa.com">
              support@commercenexa.com
            </a>
            <span className="footer-muted">Worldwide · By appointment</span>
          </div>
          <div>
            <h4>Follow us</h4>
            {SOCIALS.map(s => (
              <a key={s.name} href={s.url} target="_blank" rel="noreferrer">
                {s.name} <ArrowUpRight size={12} />
              </a>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Commerce Nexa. All rights reserved.</span>
          <div>
            <a href="mailto:info@commercenexa.com?subject=Privacy%20Policy%20Request">
              Privacy Policy
            </a>
            <a href="mailto:info@commercenexa.com?subject=Terms%20of%20Service%20Request">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
  const WhatsApp = () => (
    <a
      className="whatsapp-float"
      href={WHATSAPP}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Commerce Nexa on WhatsApp"
    >
      <MessageCircle size={23} />
      <span>Let's talk</span>
    </a>
  );
  const Eyebrow = ({ children }: { children: React.ReactNode }) => (
    <div className="eyebrow">
      <span /> {children}
    </div>
  );
  const SectionTitle = ({
    tag,
    title,
    desc,
    center = false,
  }: {
    tag: string;
    title: string;
    desc?: string;
    center?: boolean;
  }) => (
    <div className={center ? 'section-title center' : 'section-title'}>
      <Eyebrow>{tag}</Eyebrow>
      <h2>{title}</h2>
      {desc && <p>{desc}</p>}
    </div>
  );
  const CTA = () => (
    <section className="closing">
      <div className="container closing-inner">
        <Eyebrow>YOUR NEXT EVENT STARTS HERE</Eyebrow>
        <h2>
          Your next webinar should be <span>stress-free.</span>
        </h2>
        <p>
          Stop worrying about technical details, participant interruptions and
          disorganized presentations. Let Commerce Nexa handle the operations
          while you focus on delivering your best.
        </p>
        <div className="hero-actions">
          <a
            className="btn"
            href="https://wa.me/17783000935?text=ZOOM"
            target="_blank"
            rel="noreferrer"
          >
            DM “ZOOM” on WhatsApp <ArrowUpRight size={16} />
          </a>
          <Button to="pricing" secondary>
            View our packages
          </Button>
        </div>
      </div>
    </section>
  );
  const Home = () => (
    <>
      <section className="hero">
        <div className="hero-grid container">
          <div className="hero-copy">
            <Eyebrow>PROFESSIONAL ZOOM MANAGEMENT & WEBINAR PRODUCTION</Eyebrow>
            <h1>
              Professional Zoom Meeting Management & Webinar Support
            </h1>
            <p>
              Commerce Nexa helps businesses, organizations and event hosts run
              seamless online meetings and webinars with professional Zoom
              meeting setup and hosting, participant management, live session
              support, webinar setup and management, and technical support
              throughout live events.
            </p>
            <p className="hero-emphasis">
              You focus on presenting. We handle the production.
            </p>
            <div className="hero-actions">
              <a
                className="btn"
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
              >
                Book your producer — WhatsApp <ArrowUpRight size={16} />
              </a>
              <Button to="pricing" secondary>
                See our packages
              </Button>
            </div>
            <div className="trust-row">
              <span>
                <Zap size={15} /> 5-minute response target
              </span>
              <span>
                <CheckCircle2 size={15} /> No monthly lock-in
              </span>
              <span>
                <ShieldCheck size={15} /> Event delivery guarantee
              </span>
            </div>
          </div>
          <div className="hero-art">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="production-window">
              <div className="window-top">
                <span className="live-dot" /> LIVE PRODUCTION{' '}
                <span className="window-time">00:42:18</span>
              </div>
              <div className="presenter-screen">
                <div className="presenter-glow">
                  <div className="presenter-avatar">CN</div>
                  <span>Presenter · Main stage</span>
                </div>
                <div className="screen-label">
                  <Mic2 size={13} /> Audio connected
                </div>
              </div>
              <div className="control-strip">
                <div>
                  <Users />
                  <b>248</b>
                  <small>Participants</small>
                </div>
                <div>
                  <MessageCircle />
                  <b>36</b>
                  <small>Chat messages</small>
                </div>
                <div>
                  <Presentation />
                  <b>Ready</b>
                  <small>Presentation</small>
                </div>
              </div>
              <div className="operator-row">
                <div className="operator-avatar">CN</div>
                <div>
                  <b>Producer online</b>
                  <small>Monitoring your event</small>
                </div>
                <span className="status-pill">● Active</span>
              </div>
            </div>
            <div className="float-chip chip-poll">
              <CheckCircle2 /> Poll launched
            </div>
            <div className="float-chip chip-record">
              <span className="record-dot" /> Recording active
            </div>
            <div className="float-chip chip-audio">
              <Mic2 /> Audio checked
            </div>
          </div>
        </div>
      </section>
      <section className="logo-strip">
        <div className="container">
          <span>YOUR EVENT. OUR OPERATIONS.</span>
          <b>MEETINGS</b>
          <i />
          <b>WEBINARS</b>
          <i />
          <b>VIRTUAL EVENTS</b>          <i />
          <b>ONLINE TRAINING</b>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionTitle
            tag="THE CHALLENGE"
            title="Your meeting shouldn't be another thing you have to manage."
            desc="Running an online event involves more than clicking Start Meeting. Small technical problems and poor coordination can distract you from delivering your message."
          />
          <div className="problem-grid">
            {[
              [
                'Audio & echo problems',
                'Microphones left on, background noise and audio interruptions can disrupt your meeting.',
                Mic2,
              ],
              [
                'Unmanaged participants',
                'Late arrivals, interruptions and waiting rooms becoming difficult to manage.',
                Users,
              ],
              [
                'Disorganized chat & questions',
                'Important questions get lost, attendees need help and nobody is available to coordinate.',
                MessageCircle,
              ],
              [
                'Recordings & technical issues',
                'Missed recordings, presentation problems and technical interruptions can affect the event.',
                MonitorPlay,
              ],
            ].map(([t, d, I]: any, i) => (
              <article className="problem-card" key={t}>
                <span className="card-index">0{i + 1}</span>
                <I />
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
          <p className="section-note">
            That's where Commerce Nexa comes in.{' '}
            <strong>
              We manage the details so you can focus on your audience.
            </strong>
          </p>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container">
          <SectionTitle
            tag="WHAT WE DO"
            title="Everything your online event needs. One reliable team."
            desc="From simple meetings to professionally produced webinars, we provide the technical and operational support that keeps your online sessions organized."
          />
          <div className="service-grid">
            {services.map(s => (
              <article className="service-card" key={s.n}>
                <div className="service-head">
                  <span>{s.n}</span>
                  <s.icon />
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <ul>
                  {s.points.map(p => (
                    <li key={p}>
                      <Check size={15} />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="service-bottom">
                  <b>{s.price}</b>
                  <a href="/services/" onClick={() => go('services')}>
                    Explore service <ArrowUpRight size={14} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container">
          <SectionTitle
            tag="WHO WE HELP"
            title="Zoom and webinar support for the people running important online events."
            desc="We support businesses, organizations and event hosts who need reliable meeting setup, participant coordination, webinar management and live technical assistance."
          />
          <div className="body-copy">
            <p>Whether you are hosting a team meeting, an online presentation, a training session or a webinar, Commerce Nexa helps keep the session organized so you can focus on your audience and your message.</p>
            <p><a href="/services/" onClick={() => go('services')}>Explore our Zoom meeting and webinar support services</a> or <a href="/book-a-call/" onClick={() => go('book-a-call')}>contact Commerce Nexa to discuss your event</a>.</p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container split-section">
          <div>
            <SectionTitle
              tag="WHY COMMERCE NEXA"
              title="Professional event support without enterprise-level complexity."
              desc="Get professional Zoom production and support when you need it, without unnecessary commitments."
            />
            <p className="body-copy">
              From one-off meetings to recurring virtual operations, choose a
              level of support that fits your event. Clear packages. Practical
              help. A team focused on the details.
            </p>
            <Button to="pricing">Explore transparent pricing</Button>
          </div>
          <div className="comparison">
            <div className="comparison-head">
              <span>WHAT YOU NEED</span>
              <strong>COMMERCE NEXA</strong>
              <span>DIY</span>
            </div>
            {[
              'Meeting management',
              'Virtual assistant support',
              'Participant coordination',
              'Audience engagement',
              'Flexible booking',
              'Dedicated event support',
            ].map((v, i) => (
              <div className="comparison-row" key={v}>
                <span>{v}</span>
                <b>
                  <Check size={16} />
                </b>
                <span>{i === 4 ? 'Self-managed' : 'Self-managed'}</span>
              </div>
            ))}
            <small>
              Service availability depends on the selected package and agreed
              scope.
            </small>
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container">
          <SectionTitle
            tag="SIMPLE PRICING"
            title="Simple, transparent pricing. Professional results."
            desc="Choose the level of support your next online event requires. No complicated long-term contracts."
            center
          />
          <PricingCards compact />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionTitle
            tag="THE PROCESS"
            title="From booking to broadcast. We've got it covered."
            desc="A clear, considered process keeps your event moving and your attention where it belongs."
            center
          />
          <Steps />
        </div>
      </section>
      <section className="section section-alt">
        <div className="container">
          <SectionTitle
            tag="OUR COMMITMENT"
            title="Your event matters. We take that seriously."
            center
          />
          <div className="commit-grid">
            {[
              [
                'Fast communication',
                'We aim to respond to WhatsApp inquiries within five minutes during published support hours.',
                Clock3,
              ],
              [
                'Quick booking',
                'Our streamlined process helps arrange available production support quickly, including next-day events where capacity permits.',
                Zap,
              ],
              [
                'Event delivery guarantee',
                'If we fail to provide the agreed service due to a failure within our control, we refund 100% of the affected service fee.',
                ShieldCheck,
              ],
            ].map(([t, d, I]: any) => (
              <div className="commit-card" key={t}>
                <I />
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
          <p className="fine-print">
            The delivery guarantee excludes client-side internet failures,
            third-party Zoom outages, force majeure and circumstances outside
            our control. It does not apply when the agreed service has been
            successfully delivered.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionTitle
            tag="GOOD TO KNOW"
            title="Questions? We've got answers."
            center
          />
          <FAQ />
        </div>      </section>
      <CTA />
    </>
  );
  const PricingCards = ({ compact = false }: { compact?: boolean }) => (
    <div className={compact ? 'pricing-grid compact' : 'pricing-grid'}>
      {packages.map(p => (
        <article
          className={p.popular ? 'price-card popular' : 'price-card'}
          key={p.name}
        >
          {p.popular && <div className="popular-ribbon">MOST POPULAR</div>}
          <span className="price-label">{p.label}</span>
          <h3>{p.name}</h3>
          <p>{p.desc}</p>
          <div className="price-value">
            {p.price}
            <small>{p.unit}</small>
          </div>
          <ul>
            {p.features.map(f => (
              <li key={f}>
                <Check size={15} />
                {f}
              </li>
            ))}
          </ul>
          <a
            className={p.popular ? 'btn' : 'btn btn-outline'}
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
          >
            {p.cta}
            <ArrowUpRight size={15} />
          </a>
        </article>
      ))}
    </div>
  );
  const Steps = () => (
    <div className="steps-grid">
      {steps.map(([n, t, d, I]: any) => (
        <article className="step-card" key={n}>
          <div className="step-top">
            <span>{n}</span>
            <I />
          </div>
          <h3>{t}</h3>
          <p>{d}</p>
        </article>
      ))}
    </div>
  );
  const FAQ = () => (
    <div className="faq-list">
      {faqs.map(([q, a], i) => (
        <div
          className={openFaq === i ? 'faq-item expanded' : 'faq-item'}
          key={q}
        >
          <button
            onClick={() => setOpenFaq(openFaq === i ? null : i)}
            aria-expanded={openFaq === i}
          >
            <span>{q}</span>
            <ChevronDown size={18} />
          </button>
          {openFaq === i && <p>{a}</p>}
        </div>
      ))}
    </div>
  );
  const Services = () => (
    <>
      <PageHero
        eyebrow="OUR SERVICES"
        title="One agency. Five essential Zoom services."
        desc="Meeting operations, administrative support, participant coordination and professional production — distinct capabilities that work together."
      />
      <section className="section">
        <div className="container detail-services">
          {services.map((s, i) => (
            <article className="detail-service" key={s.n}>
              <div className="detail-number">{s.n}</div>
              <div>
                <Eyebrow>SERVICE 0{i + 1}</Eyebrow>
                <h2>{s.title}</h2>
                <p>{s.desc}</p>
                <h4>What we take care of</h4>
                <ul>
                  {s.points.map(p => (
                    <li key={p}>
                      <Check size={15} />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="service-bottom">
                  <b>{s.price}</b>
                  <a href={WHATSAPP} target="_blank" rel="noreferrer">
                    Discuss this service <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
              <div className="detail-icon">
                <s.icon size={34} />
              </div>
            </article>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
  const Pricing = () => (
    <>
      <PageHero
        eyebrow="PACKAGES & PRICING"
        title="The right production support, at a clear price."
        desc="Choose the level of support your next online event requires. Prices are in USD, with per-event and monthly options."
      />
      <section className="section">
        <div className="container">
          <PricingCards />
          <div className="pricing-notes">
            <h3>Good to know before booking</h3>
            <ul>
              <li>
                Prices are in USD. Zoom subscription fees are not included.
              </li>
              <li>
                You provide an appropriate Zoom account and meeting access.
              </li>
              <li>
                Additional hours, extra producers and complex production
                requirements may require a custom quote.
              </li>
              <li>
                Attendee capacity depends on your Zoom license and
                configuration.
              </li>
              <li>Bookings are subject to availability and confirmation.</li>
              <li>
                Payment instructions and cancellation terms are confirmed during
                booking.
              </li>
            </ul>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
  const HowItWorks = () => (
    <>
      <PageHero
        eyebrow="HOW IT WORKS"
        title="A smoother event, step by step."
        desc="From your first message to post-event delivery, we keep the process organized and transparent."
      />
      <section className="section">
        <div className="container">
          <Steps />
          <div className="checklist-panel">
            <div>
              <Eyebrow>BEFORE EVENT DAY</Eyebrow>
              <h2>Your pre-event checklist</h2>
              <p>
                We'll coordinate the details with you so the production team is
                ready.
              </p>
            </div>
            <ul>
              {[
                'Share the event date, time zone and expected attendance',
                'Confirm your selected package and production scope',
                'Provide authorized Zoom host or producer access',
                'Share slides, speaker details and run-of-show',
                'Confirm recording preferences and any brand assets',
                'Complete a rehearsal where included',
              ].map(x => (
                <li key={x}>
                  <CheckCircle2 size={17} />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
  const About = () => (
    <>
      <PageHero
        eyebrow="ABOUT COMMERCE NEXA"
        title="Behind every smooth online event is a team that knows what it's doing."
        desc="We make professional Zoom meeting management and virtual event production more accessible."      />
      <section className="section">
        <div className="container about-layout">
          <div>
            <Eyebrow>OUR PURPOSE</Eyebrow>
            <h2>Let hosts focus on their audience and their message.</h2>
          </div>
          <div className="about-copy">
            <p>
              We understand that running an online meeting involves many moving
              parts. Speakers need coordination, participants need support,
              presentations need preparation and audiences need an organized
              experience.
            </p>
            <p>
              Our purpose is simple: to take the operational pressure away from
              businesses, organizations and event hosts so they can concentrate
              on their audience and their message.
            </p>
            <p>
              We combine Zoom meeting management, participant coordination,
              live session support and webinar production into flexible event
              support services.
              Whether you are hosting a small coaching session or a large online
              event, Commerce Nexa is here to help you deliver a more organized
              experience.
            </p>
          </div>
        </div>
        <div className="container values-grid">
          <div>
            <Eyebrow>OUR MISSION</Eyebrow>
            <h3>
              Make professional online meetings and virtual events easier to
              organize, manage and deliver.
            </h3>
          </div>
          <div>
            <Eyebrow>OUR VISION</Eyebrow>
            <h3>
              Become a trusted international provider of Zoom operations and
              virtual event production services.
            </h3>
          </div>
          <div>
            <Eyebrow>OUR VALUES</Eyebrow>
            <h3>
              Reliability · Professionalism · Transparency · Organization ·
              Client satisfaction · Continuous improvement.
            </h3>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
  function PageHero({
    eyebrow,
    title,
    desc,
  }: {
    eyebrow: string;
    title: string;
    desc: string;
  }) {
    return (
      <section className="page-hero">
        <div className="container">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1>{title}</h1>
          <p>{desc}</p>
          <div className="page-hero-links">
            <Button>Talk to our team</Button>
            <Button to="pricing" secondary>
              View packages
            </Button>
          </div>
        </div>
      </section>
    );
  }
  const Book = () => (
    <>
      <PageHero
        eyebrow="LET'S PLAN YOUR EVENT"
        title="Let's make your next online event run smoothly."
        desc="Tell us what you're planning and we'll help identify the right production support."
      />
      <section className="section">
        <div className="container booking-layout">
          <div className="booking-aside">
            <div className="booking-card">
              <CalendarDays />
              <h3>Schedule a consultation</h3>
              <p>
                Choose a time that works for you. Your booking is subject to
                confirmation.
              </p>
              <a
                className="btn"
                href="https://wa.me/17783000935?text=Hi%20Commerce%20Nexa%2C%20I%27d%20like%20to%20schedule%20a%20consultation."
                target="_blank"
                rel="noreferrer"
              >
                Request a consultation <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="booking-card subtle">
              <MessageCircle />
              <h3>Prefer WhatsApp?</h3>
              <p>
                Message our team directly to discuss your event and
                availability.
              </p>
              <a
                href="https://wa.me/17783000935"
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                Chat on WhatsApp <ArrowUpRight size={15} />
              </a>
            </div>
            <p className="fine-print">
              We aim to respond within five minutes during published support
              hours. Bookings are confirmed only after availability is checked.
            </p>
          </div>
          <form className="contact-form" onSubmit={submitInquiry}>
            <Eyebrow>EVENT INQUIRY</Eyebrow>
            <h2>Tell us about your event</h2>
            <div className="form-grid">
              <label>
                Full name *
                <input
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  required
                  placeholder="Your name"
                />
              </label>
              <label>
                Email address *
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  required
                  placeholder="you@company.com"
                />
              </label>
              <label>
                Event date
                <input
                  type="date"
                  value={form.date}
                  onChange={e => setForm({ ...form, date: e.target.value })}
                />
              </label>
              <label>
                Service needed
                <select
                  value={form.service}
                  onChange={e => setForm({ ...form, service: e.target.value })}
                >
                  {[
                    'Zoom Meeting Management',
                    'Zoom Virtual Assistant',
                    'Participant & Audience Management',
                    'Live Session Support',
                    'Webinar Setup & Management',
                    'Not Sure Yet',
                  ].map(x => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </label>
              <label>
                Event duration
                <select
                  value={form.duration}
                  onChange={e => setForm({ ...form, duration: e.target.value })}
                >
                  {[
                    '1 hour',
                    '2 hours',
                    '3–4 hours',
                    'Full day',
                    'Recurring support',
                    'Not sure yet',
                  ].map(x => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </label>
              <label>
                Expected attendees
                <input
                  value={form.attendees}
                  onChange={e =>
                    setForm({ ...form, attendees: e.target.value })                  }
                  placeholder="e.g. 100"
                />
              </label>
              <label className="full-field">
                Message / event details *
                <textarea
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  required
                  rows={5}
                  placeholder="Tell us about your event, goals and support needs..."
                />
              </label>
            </div>
            <button className="btn form-submit" type="submit">
              Send my request <ArrowUpRight size={16} />
            </button>
            {formError && (
              <p className="form-feedback" role="status">
                {formError}
              </p>
            )}
            <p className="form-disclaimer">
              Submitting opens WhatsApp with your details pre-filled. You must
              press Send in WhatsApp to deliver your inquiry. No information is
              silently stored or emailed.
            </p>
          </form>
        </div>
      </section>
    </>
  );
  let page: React.ReactNode;
  switch (route) {
    case 'services':
      page = <Services />;
      break;
    case 'pricing':
      page = <Pricing />;
      break;
    case 'how-it-works':
      page = <HowItWorks />;
      break;
    case 'about':
      page = <About />;
      break;
    case 'book-a-call':
      page = <Book />;
      break;
    default:
      page = <Home />;
  }
  return (
    <>
      <Header />
      <main>{page}</main>
      <Footer />
      <WhatsApp />
    </>
  );
}
export default App;
