import type { Metadata } from "next";

// Update these when your real links are ready.
const DOWNLOAD_URL = "#download";
// Paste your store listing links here. While empty, a button shows "Coming soon".
const APP_STORE_URL = "/download";
const PLAY_STORE_URL = "/download";
// Official store badges (with logos): download them from Apple and Google, put them
// in /public, and set e.g. "/app-store-badge.svg". Used only once the link is set.
const APP_STORE_BADGE = "/app-store-badge.svg";
const PLAY_STORE_BADGE = "/google-play-badge.svg";
const COMPANY_URL = "https://roycloud.in";
// To show real screenshots: put them in /public and set e.g. ["/screen-1.png", "/screen-2.png"].
// The first is the back phone, the second is the front one. Portrait images fit best.
const SCREENSHOTS: (string | null)[] = [null, null];

export const metadata: Metadata = {
  metadataBase: new URL("https://passwords.roycloud.in"),
  title: "Passwords by RoyCloud | Offline encrypted password manager",
  description:
    "Manage passwords, passkeys and sensitive notes in one encrypted vault that works completely offline.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Passwords by RoyCloud",
    description: "Your passwords, passkeys and notes. Encrypted and offline.",
    url: "/",
    siteName: "Passwords by RoyCloud",
    type: "website",
  },
};

const highlights = [
  {
    title: "Passwords",
    text: "Store every login in one place and generate strong, unique passwords for each account.",
  },
  {
    title: "Passkeys",
    text: "Keep your passkeys next to your passwords and sign in without typing a secret.",
  },
  {
    title: "Secure notes",
    text: "Protect recovery codes, PINs, licence keys and other private details.",
  },
];

const standards = [
  {
    name: "AES-256-GCM",
    text: "Authenticated encryption that keeps vault data private and detects tampering.",
  },
  {
    name: "ChaCha20-Poly1305",
    text: "A modern authenticated cipher that is fast, even without hardware acceleration.",
  },
  {
    name: "Elliptic curve cryptography",
    text: "Public-key signatures, such as P-256 and Ed25519, for passkeys.",
  },
  {
    name: "Argon2id",
    text: "Memory-hard key derivation that slows down guessing of your master password.",
  },
];

const features = [
  ["Zero-knowledge design", "Only you hold the key. RoyCloud cannot read your vault."],
  ["Auto-lock", "The vault locks itself after inactivity or when your device locks."],
  ["Biometric unlock", "Use your fingerprint or face on supported devices."],
  ["Clipboard clearing", "Copied secrets are removed from the clipboard after a short delay."],
  ["Password health", "Spot weak and reused passwords, checked entirely on your device."],
  ["Encrypted backups", "Export an encrypted copy and keep it wherever you choose."],
];

const faqs = [
  {
    q: "Does Passwords need an internet connection?",
    a: "No. The app works completely offline. Your vault is created, encrypted and opened on your own device.",
  },
  {
    q: "What if I forget my master password?",
    a: "It cannot be reset, because nobody else has a copy of your key. Choose a memorable passphrase and store it somewhere safe.",
  },
  {
    q: "How do I move my vault to another device?",
    a: "Export an encrypted backup, transfer it yourself, and import it on the new device.",
  },
];

const vaultItems = [
  { label: "Email", detail: "you@example.com", initial: "E", color: "bg-sky-500" },
  { label: "Work portal", detail: "Passkey", initial: "W", color: "bg-violet-500" },
  { label: "Online banking", detail: "customer-4821", initial: "O", color: "bg-amber-500" },
  { label: "Recovery codes", detail: "Secure note", initial: "R", color: "bg-rose-500" },
];

const steps = [
  ["Create your vault", "Choose a strong master password. It stays with you."],
  ["Add your secrets", "Save passwords, passkeys and private notes."],
  ["Unlock when needed", "Open your vault on your device, even with no signal."],
];

const rows = [
  {
    title: "Offline by design",
    text: "Your vault is created, encrypted and opened on your device. It never goes to the internet.",
    points: ["No cloud account", "No sync servers", "No tracking"],
  },
  {
    title: "Locked when you step away",
    text: "Everyday protections guard your vault while you use it.",
    points: ["Auto-lock", "Biometric unlock", "Clipboard clearing"],
  },
];

const button =
  "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600";
const primary = `${button} bg-indigo-600 text-white hover:bg-indigo-500`;
const heading = "text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl";

function Logo({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 512 512" className={className}>
      <rect x="8" y="8" width="496" height="496" rx="108" fill="#000" stroke="#fff" strokeWidth="16" />
      <g transform="translate(256 256) rotate(-45)" fill="none" stroke="#fff" strokeWidth="36" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="-86" r="66" />
        <path d="M-20 0H152M92 0v54M152 0v54" />
      </g>
    </svg>
  );
}

function StoreButtons() {
  const stores = [
    { name: "App Store", lead: "Download on the", url: APP_STORE_URL, badge: APP_STORE_BADGE },
    { name: "Google Play", lead: "Get it on", url: PLAY_STORE_URL, badge: PLAY_STORE_BADGE },
  ];
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {stores.map((s) =>
        s.url && s.badge ? (
          <a key={s.name} href={s.url} className="flex items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.badge} alt={`${s.lead} ${s.name}`} className="h-48 w-auto" />
          </a>
        ) : (
          <a
            key={s.name}
            href={s.url || undefined}
            className={`flex min-w-48 items-center gap-3 rounded-xl border border-slate-700 bg-slate-950 px-5 py-2.5 text-left text-white ${s.url ? "hover:bg-slate-800" : "cursor-default"}`}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-7 shrink-0">
              <rect x="6" y="2" width="12" height="20" rx="3" />
              <path d="M12 7v8m-3-3 3 3 3-3M10.5 18.5h3" />
            </svg>
            <span>
              <span className="block text-xs text-slate-300">{s.url ? s.lead : "Coming soon to"}</span>
              <span className="block text-lg font-semibold leading-tight">{s.name}</span>
            </span>
          </a>
        ),
      )}
    </div>
  );
}

function VaultScreen() {
  return (
    <div className="px-3 pt-9">
      <p className="text-xl font-bold text-slate-900">My Vault</p>
      <p className="mt-2 rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-500">Search</p>
      <ul className="mt-2 divide-y divide-slate-100">
        {vaultItems.map((item) => (
          <li key={item.label} className="flex items-center gap-2 py-3">
            <span className={`flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white ${item.color}`}>{item.initial}</span>
            <span className="min-w-0">
              <span className="block truncate text-xs font-medium text-slate-900">{item.label}</span>
              <span className="block truncate text-[11px] text-slate-500">{item.detail}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DetailScreen() {
  const fields = [["Username", "you@example.com"], ["Password", "••••••••••••"], ["Website", "mail.example.com"], ["Note", "Personal account"]];
  return (
    <div className="px-3 pt-9">
      <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-sky-500 text-2xl font-bold text-white">E</span>
      <p className="mt-2 text-center text-lg font-bold text-slate-900">Email</p>
      <div className="mt-3 rounded-xl bg-slate-50 px-3">
        {fields.map(([k, v]) => (
          <div key={k} className="border-b border-slate-200 py-2 last:border-0">
            <p className="text-[11px] text-slate-500">{k}</p>
            <p className="truncate text-xs text-slate-900">{v}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 rounded-full bg-emerald-100 py-2 text-center text-xs font-medium text-emerald-800">Offline · Encrypted</p>
    </div>
  );
}

function Phone({ src, fallback, className }: { src: string | null; fallback: React.ReactNode; className: string }) {
  return (
    <div className={`absolute w-[56%] rounded-[2.25rem] border-[6px] border-slate-900 bg-slate-900 shadow-2xl shadow-indigo-900/30 ${className}`}>
      <div className="relative aspect-[9/19] overflow-hidden rounded-[1.8rem] bg-white text-left">
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt="" className="h-full w-full object-cover object-top" />
        ) : (
          <>
            <span className="absolute left-1/2 top-2 h-4 w-16 -translate-x-1/2 rounded-full bg-slate-900" />
            {fallback}
          </>
        )}
      </div>
    </div>
  );
}

function AppPreview() {
  return (
    <div role="img" aria-label="Two screens of the Passwords app" className="relative mx-auto aspect-[1/1.3] w-full max-w-md">
      <Phone src={SCREENSHOTS[0]} fallback={<VaultScreen />} className="left-[3%] top-[2%] -rotate-8" />
      <Phone src={SCREENSHOTS[1]} fallback={<DetailScreen />} className="right-[3%] top-[9%] rotate-6" />
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-700 antialiased">
      <header className="sticky top-0 z-10 border-b border-slate-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center text-lg font-bold text-slate-900">
            <Logo className="mr-2 size-8 shrink-0" />
            Passwords<span className="ml-2 hidden text-sm font-normal text-slate-500 min-[420px]:inline">by RoyCloud</span>
          </a>
          <nav className="flex items-center gap-6 text-sm">
            <a href="#features" className="hidden hover:text-slate-900 sm:block">Features</a>
            <a href="#security" className="hidden hover:text-slate-900 sm:block">Security</a>
            <a href="#faq" className="hidden hover:text-slate-900 sm:block">FAQ</a>
            <a href={DOWNLOAD_URL} className={`${primary} whitespace-nowrap !py-2`}>Get the app</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="overflow-hidden bg-gradient-to-b from-indigo-50 to-white px-6 pb-16 pt-20 text-center">
          <Logo className="mx-auto mb-6 size-20 drop-shadow-xl" />
          <p className="mb-6 inline-block rounded-full border border-amber-300 bg-amber-50 px-4 py-1.5 text-sm font-medium text-amber-900">
            Under development · Coming soon
          </p>
          <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
            Your passwords. Your device. Nowhere else.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            Manage all your passwords, passkeys and sensitive notes in one encrypted vault that works completely offline.
          </p>
          <div className="mt-8">
            <StoreButtons />
          </div>
          <a href="#security" className="mt-4 inline-block text-sm font-semibold text-indigo-700 hover:underline">
            How it protects you
          </a>
          <div className="mt-14"><AppPreview /></div>
        </section>

        <ul className="mx-auto flex max-w-5xl flex-wrap justify-center gap-x-10 gap-y-3 px-6 py-6 text-sm font-semibold text-slate-500">
          {["100% offline", "AES-256", "ChaCha20", "Elliptic curve cryptography", "Zero-knowledge"].map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>

        <section id="features" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-16">
          <h2 className={`${heading} text-center`}>One vault for everything private</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {highlights.map((h) => (
              <div key={h.title} className="rounded-3xl bg-slate-50 p-8">
                <h3 className="text-xl font-semibold text-slate-900">{h.title}</h3>
                <p className="mt-3 text-slate-600">{h.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl space-y-6 px-6 py-8">
          {rows.map((r, i) => (
            <div key={r.title} className="grid items-center gap-8 rounded-3xl border border-slate-200 p-8 md:grid-cols-2 md:p-12">
              <div className={i % 2 ? "md:order-2" : ""}>
                <h2 className={heading}>{r.title}</h2>
                <p className="mt-4 text-lg text-slate-600">{r.text}</p>
              </div>
              <ul className="space-y-3">
                {r.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 rounded-2xl bg-indigo-50 px-5 py-4 font-medium text-slate-900">
                    <span aria-hidden="true" className="text-indigo-600">✓</span>{p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 text-center">
          <h2 className={heading}>Start in three steps</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {steps.map(([title, text], i) => (
              <li key={title}>
                <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-indigo-600 font-bold text-white">{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{title}</h3>
                <p className="mt-2 text-slate-600">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="security" className="scroll-mt-16 bg-slate-950 text-slate-300">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Built on proven cryptography</h2>
            <p className="mt-3 text-slate-400">Established, publicly reviewed standards protect your data.</p>
            <dl className="mt-10 grid gap-4 sm:grid-cols-2">
              {standards.map((s) => (
                <div key={s.name} className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
                  <dt className="font-semibold text-white">{s.name}</dt>
                  <dd className="mt-2 text-sm text-slate-400">{s.text}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {features.map(([title, text]) => (
                <li key={title}>
                  <h3 className="font-semibold text-white">{title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-3xl scroll-mt-8 px-6 py-16">
          <h2 className="text-3xl font-bold text-slate-900">Questions</h2>
          <div className="mt-6 divide-y divide-slate-200">
            {faqs.map((f) => (
              <details key={f.q} className="py-4">
                <summary className="cursor-pointer font-medium text-slate-900">{f.q}</summary>
                <p className="mt-2 text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="download" className="mx-auto max-w-6xl px-6 pb-20">
          <div className="rounded-3xl bg-indigo-600 px-6 py-14 text-center">
            <h2 className="text-3xl font-bold text-white">Take back control of your passwords</h2>
            <p className="mt-3 text-indigo-100">
              Passwords is under development and coming soon.
            </p>
            <div className="mt-8">
              <StoreButtons />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-slate-500 sm:flex-row sm:justify-between">
          <p>© 2026 RoyCloud. All rights reserved.</p>
          <a href={COMPANY_URL} className="hover:text-slate-900">roycloud.in</a>
        </div>
      </footer>
    </div>
  );
}
