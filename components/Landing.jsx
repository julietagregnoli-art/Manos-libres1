import { motion } from "framer-motion";
import { Check, Zap, LineChart, Workflow, Cog, Mail, Rocket, Shield, ArrowRight, PlugZap, Calendar, MessageSquare, ArrowUpRight } from "lucide-react";

const brand = {
  primary: "from-emerald-500 to-lime-400",
};

const features = [
  { icon: Workflow, title: "Chau tareas repetitivas", desc: "Automatizamos procesos operativos y contables para que tu equipo se enfoque en lo que mueve la aguja." },
  { icon: LineChart, title: "KPIs en piloto automático", desc: "Paneles y reportes que se actualizan solos: cierres, cobranzas, proyecciones de caja y más." },
  { icon: PlugZap, title: "Integraciones sin drama", desc: "Conectamos tus hojas, ERPs, CRMs y bancos. Si no existe el conector, lo creamos." },
  { icon: Shield, title: "Gobernanza & control", desc: "Trazabilidad, permisos y logs para auditar sin dolor de cabeza." },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-white text-zinc-900">
      {/* Nav */}
      <header className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-white/70">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${brand.primary} shadow`}></div>
            <span className="font-semibold tracking-tight">Manos Libres</span>
            <span className="ml-3 text-xs px-2 py-1 rounded-full bg-yellow-200 text-yellow-900">Automatización PyME</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#features" className="hover:opacity-80">Soluciones</a>
            <a href="#plans" className="hover:opacity-80">Planes</a>
            <a href="#integrations" className="hover:opacity-80">Integraciones</a>
            <a href="#contact" className="hover:opacity-80">Contacto</a>
          </nav>
          <div className="flex items-center gap-3">
            <a href="#contact" className="hidden sm:inline-block">
              <button className="rounded-2xl px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white">Hablar ahora</button>
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br ${brand.primary} opacity-10`} />
        <div className="max-w-6xl mx-auto px-4 pt-16 pb-12 grid md:grid-cols-2 gap-8 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 text-xs font-medium bg-yellow-200 text-yellow-900 px-3 py-1 rounded-full">
              <Zap className="w-4 h-4"/> Automatizá hoy, medí mañana
            </span>
            <h1 className="mt-4 text-4xl md:text-5xl font-extrabold leading-tight">
              Procesos en automático, <span className="underline decoration-yellow-300 decoration-8 underline-offset-6">finanzas en control</span>.
            </h1>
            <p className="mt-4 text-lg text-zinc-700">
              Somos tu equipo ágil de automatización. Menos tareas manuales, más cash flow y foco estratégico.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a href="#contact"><button className="rounded-2xl px-6 py-5 bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-2"><Rocket className="w-4 h-4"/> Empezar</button></a>
              <a href="#plans" className="inline-flex items-center gap-2 text-emerald-700 font-medium">
                Ver planes <ArrowRight className="w-4 h-4"/>
              </a>
            </div>
            <div className="mt-6 text-sm text-zinc-600 flex items-center gap-4">
              <div className="flex items-center gap-1"><Check className="w-4 h-4 text-emerald-600"/> Sprints quincenales</div>
              <div className="flex items-center gap-1"><Check className="w-4 h-4 text-emerald-600"/> ROI en semanas</div>
              <div className="flex items-center gap-1"><Check className="w-4 h-4 text-emerald-600"/> Sin lock‑in</div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <div className="rounded-2xl border border-emerald-100 shadow-lg p-6">
              <div className="flex items-center gap-2 font-semibold"><Cog className="w-5 h-5 text-emerald-600"/> Quick wins típicos</div>
              <ul className="mt-4 grid gap-3 text-sm">
                <li className="flex items-start gap-2"><Check className="mt-0.5 w-4 h-4 text-emerald-600"/> Conciliaciones bancarias y reporte de caja automáticos</li>
                <li className="flex items-start gap-2"><Check className="mt-0.5 w-4 h-4 text-emerald-600"/> Envío masivo de facturas y recordatorios de cobro</li>
                <li className="flex items-start gap-2"><Check className="mt-0.5 w-4 h-4 text-emerald-600"/> Integración de e‑commerce/ERP con contabilidad</li>
                <li className="flex items-start gap-2"><Check className="mt-0.5 w-4 h-4 text-emerald-600"/> Tableros de KPIs: ventas, margen, aging y DSO</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }}>
                <div className="rounded-2xl border border-emerald-100 hover:shadow-md transition p-5">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br ${brand.primary} text-white`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="mt-3 text-lg font-semibold">{f.title}</div>
                  <div className="text-sm text-zinc-600">{f.desc}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Integrations */}
      <section id="integrations" className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Integraciones</h2>
            <span className="text-sm text-zinc-600">Si no está en la lista, lo conectamos igual <ArrowUpRight className="inline w-4 h-4"/></span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {["Google Sheets","Zapier","Make","Slack","Notion","SAP","Tango","Xubio","AFIP","Mercado Pago","Todoist","Bancos"].map((name,i)=> (
              <div key={i} className="rounded-xl border border-emerald-100 px-3 py-2 text-center text-sm bg-white hover:bg-emerald-50 transition">{name}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Plans */}
      <section id="plans" className="py-12 bg-gradient-to-b from-white to-emerald-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-center">Planes simples, impacto rápido</h2>
          <p className="text-center text-zinc-600 mt-2">10% off contratando 2 o más servicios. Soporte adicional: US$ 50/h.</p>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {[
              { name: "Chau tareas repetitivas", price: "US$ 100–150", period: "por proyecto", bullets: ["Automatización de 1–3 tareas críticas","Flujos simples (RPA/Scripts/Workflows)","Onboarding express para tu equipo"] },
              { name: "Ordená tu caos", price: "US$ 200–300", period: "diagnóstico + 1 flujo", bullets: ["Mapa de procesos y quick wins","1 flujo automatizado end-to-end","Seguimiento mensual opcional US$ 100–150"], highlight: true },
              { name: "Tu sistema, sin sistemas", price: "US$ 250–350", period: "tool a medida", bullets: ["App/plantilla personalizada (nocode/code)","Automatización básica incluida","Capacitación y handover claros"] },
            ].map((p, i) => (
              <div key={i} className={`rounded-2xl border border-emerald-100 p-6 ${p.highlight ? 'ring-2 ring-yellow-300' : ''}`}>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold">{p.name}</span>
                  {p.highlight && <span className="text-xs px-2 py-1 rounded-full bg-yellow-300 text-yellow-900">Recomendado</span>}
                </div>
                <div className="mt-2 text-3xl font-extrabold">{p.price}</div>
                <div className="text-sm text-zinc-600">{p.period}</div>
                <ul className="mt-4 space-y-2 text-sm">
                  {p.bullets.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-2"><Check className="mt-0.5 w-4 h-4 text-emerald-600"/> {b}</li>
                  ))}
                </ul>
                <a href="#contact"><button className="mt-6 w-full rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white py-2">Quiero esto</button></a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-12 bg-emerald-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="rounded-2xl border border-emerald-100 p-6 bg-white">
            <div className="flex items-center gap-2 font-semibold"><MessageSquare className="w-5 h-5 text-emerald-600"/> Contanos tu caso</div>
            <form className="grid md:grid-cols-2 gap-4 mt-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="text-sm">Nombre</label>
                <input className="w-full border rounded-xl px-3 py-2" placeholder="Tu nombre" />
              </div>
              <div>
                <label className="text-sm">Email</label>
                <input className="w-full border rounded-xl px-3 py-2" type="email" placeholder="nombre@empresa.com" />
              </div>
              <div className="md:col-span-2">
                <label className="text-sm">¿Qué querés automatizar?</label>
                <textarea className="w-full border rounded-xl px-3 py-2" rows="4" placeholder="Ej: conciliaciones bancarias, recordatorios de cobro, integración ERP"></textarea>
              </div>
              <div className="md:col-span-2 flex flex-col sm:flex-row gap-3">
                <a href="mailto:hola@manoslibres.com" className="inline-flex"><button className="rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 flex items-center gap-2"><Mail className="w-4 h-4"/> Enviar por email</button></a>
                <a href="https://calendly.com/" target="_blank" rel="noreferrer" className="inline-flex"><button type="button" className="rounded-2xl border px-4 py-2 flex items-center gap-2"><Calendar className="w-4 h-4"/> Agendar llamada</button></a>
              </div>
            </form>
            <p className="mt-4 text-xs text-zinc-500">Al enviar aceptás recibir un email de respuesta. Podemos firmar NDA si lo necesitás.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${brand.primary} shadow`} />
            <div>
              <div className="font-semibold">Manos Libres</div>
              <div className="text-xs text-zinc-500">Automatización para PyMEs • Hecho con 💚 y ⚡</div>
            </div>
          </div>
          <div className="text-xs text-zinc-500">© {new Date().getFullYear()} Manos Libres. Todos los derechos reservados.</div>
        </div>
      </footer>
    </div>
  );
}
