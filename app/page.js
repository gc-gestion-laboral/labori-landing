'use client';
import { useState, useEffect, useRef } from 'react';

const API = 'https://gc-gestion.online/api';
const CAP = 'https://gc-gestion.online/capturas/';
const VER = '?v=20261014';
const WSP_DEMO = 'https://wa.me/56931338036?text=' + encodeURIComponent('Hola, quiero agendar una demostración de Labori.');
const fmt = (n) => Math.round(n).toLocaleString('es-CL');

function useCountUp(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setInView(true);
    }, { threshold });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, inView];
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);
  return isMobile;
}

const ocultarSiFalla = (e) => { const c = e.currentTarget.closest('[data-marco]'); if (c) c.style.display = 'none'; else e.currentTarget.style.display = 'none'; };

export default function Home() {
  const isMobile = useIsMobile();
  const [paso, setPaso] = useState('landing');

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.search.includes('registro')) {
      setPaso('registro');
    }
  }, []);

  const [form, setForm] = useState({ nombre: '', email: '', password: '', confirmar: '', rut: '', telefono: '' });
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);
  const [trialFin, setTrialFin] = useState(null);
  const [statsRef, statsInView] = useInView();
  const empresasN = 2500;
  const docs = 8500;
  const tiempo = 83;
  const horas = 18;
  const [menu, setMenu] = useState(false);

  const irA = (id) => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth' }); };

  const registrar = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmar) { setError('Las contraseñas no coinciden'); return; }
    if (form.password.length < 8) { setError('La contraseña debe tener al menos 8 caracteres'); return; }
    setCargando(true);
    try {
      const r = await fetch(API + '/suscripciones/registro', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nombre: form.nombre, email: form.email, password: form.password, rut: form.rut, telefono: form.telefono, plan_id: 'starter' }) });
      const d = await r.json();
      if (!r.ok) { setError(d.error || 'Error al crear cuenta'); return; }
      setTrialFin(d.trial_fin);
      setPaso('exito');
    } catch { setError('Error de conexión.'); }
    finally { setCargando(false); }
  };

  if (paso === 'exito') return (
    <div style={{ minHeight: '100vh', background: '#060F1E', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', fontFamily: 'system-ui,sans-serif' }}>
      <div style={{ maxWidth: '520px', width: '100%', textAlign: 'center' }}>
        <div style={{ fontSize: '72px', marginBottom: '1rem' }}>🎉</div>
        <h1 style={{ fontSize: '32px', fontWeight: '900', color: 'white', margin: '0 0 12px' }}>Bienvenido a Labori</h1>
        <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.5)', margin: '0 0 2rem', lineHeight: '1.7' }}>Tu cuenta fue creada. Tienes <strong style={{ color: '#00c8ff' }}>15 días de prueba gratuita</strong>.</p>
        {trialFin && <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '12px', padding: '1rem', marginBottom: '2rem', border: '1px solid rgba(255,255,255,0.1)' }}><p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px', margin: 0 }}>Tu prueba gratuita vence el</p><p style={{ color: 'white', fontSize: '20px', fontWeight: '700', margin: '4px 0 0' }}>{new Date(trialFin).toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric' })}</p></div>}
        <a href="https://gc-gestion.online" style={{ display: 'block', padding: '16px', background: 'linear-gradient(135deg,#1A56DB,#0EA5E9)', color: 'white', borderRadius: '12px', textDecoration: 'none', fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>Ingresar a Labori</a>
      </div>
    </div>
  );

  if (paso === 'registro') return (
    <div style={{ minHeight: '100vh', background: '#060F1E', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', fontFamily: 'system-ui,sans-serif' }}>
      <div style={{ maxWidth: '480px', width: '100%' }}>
        <button onClick={() => setPaso('landing')} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', cursor: 'pointer', fontSize: '14px', marginBottom: '1.5rem' }}>← Volver</button>
        <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '20px', padding: '2rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <div style={{ fontSize: '28px', fontWeight: '900', color: 'white', marginBottom: '8px' }}>Labori<span style={{ color: '#00c8ff' }}>X</span></div>
            <h2 style={{ fontSize: '22px', fontWeight: '800', color: 'white', margin: '0 0 8px' }}>Crear cuenta gratis</h2>
            <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', margin: 0 }}>15 días de prueba · sin tarjeta de crédito · sin compromiso</p>
          </div>
          <form onSubmit={registrar} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {[{ key: 'nombre', label: 'Nombre completo', ph: 'Juan González', type: 'text', req: true }, { key: 'email', label: 'Email', ph: 'juan@empresa.cl', type: 'email', req: true }, { key: 'rut', label: 'RUT (opcional)', ph: '12.345.678-9', type: 'text' }, { key: 'telefono', label: 'WhatsApp de contacto', ph: '+56 9 1234 5678', type: 'tel', req: true }, { key: 'password', label: 'Contraseña', ph: 'Mínimo 8 caracteres', type: 'password', req: true }, { key: 'confirmar', label: 'Confirmar contraseña', ph: 'Repite tu contraseña', type: 'password', req: true }].map(f => (
              <div key={f.key}>
                <label style={{ fontSize: '12px', fontWeight: '600', color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: '6px' }}>{f.label}</label>
                <input type={f.type} required={f.req} placeholder={f.ph} value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} style={{ width: '100%', height: '44px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)', padding: '0 14px', fontSize: '16px', outline: 'none', background: 'rgba(255,255,255,0.05)', color: 'white', boxSizing: 'border-box' }} />
              </div>
            ))}
            {error && <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '8px', padding: '10px 14px', fontSize: '13px', color: '#EF4444' }}>{error}</div>}
            <button type="submit" disabled={cargando} style={{ height: '48px', background: 'linear-gradient(135deg,#1A56DB,#0EA5E9)', color: 'white', border: 'none', borderRadius: '12px', fontSize: '15px', fontWeight: '700', cursor: 'pointer', opacity: cargando ? 0.7 : 1 }}>{cargando ? 'Creando cuenta...' : 'Comenzar prueba gratis'}</button>
            <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)', textAlign: 'center', margin: 0 }}>Al registrarte aceptas los <a href="/terminos" style={{ color: '#00c8ff' }}>Términos</a> y <a href="/privacidad" style={{ color: '#00c8ff' }}>Privacidad</a></p>
          </form>
        </div>
      </div>
    </div>
  );

  const PAD = isMobile ? '3.5rem 1.25rem' : '5.5rem 2rem';

  const modulos = [
    {
      ic: '🏢', color: '#7C3AED', titulo: 'Gestión de Oficina Contable',
      desc: 'Administra clientes, obligaciones tributarias, vencimientos y documentación desde un solo lugar.',
      detalle: ['CRM y bitácora de clientes', 'Confección masiva y control de F29', 'Declaraciones de Renta', 'Credenciales SII centralizadas', 'Calendario de vencimientos y alertas', 'Bodega de formatos y documentos', 'Captación y formalización de empresas', 'Modificaciones societarias y patentes', 'Oficinas virtuales', 'Apertura de cuentas bancarias', 'Término de giro'],
    },
    {
      ic: '📊', color: '#FBBF24', titulo: 'Contabilidad Integrada',
      desc: 'Libros contables, balances y registros de compras y ventas conectados con la información del SII.',
      detalle: ['Libro Diario y Libro Mayor', 'Balance de 8 columnas', 'Estado de Resultados', 'Libros de Compras, Ventas y Honorarios', 'Libro Caja 14D', 'Foliador de hojas', 'Conciliación bancaria con lectura automática de cartolas', 'Tesorería: pagos y cobros masivos', 'Contabilidad Express desde Excel'],
    },
    {
      ic: '👥', color: '#0EA5E9', titulo: 'Remuneraciones y RR.HH.',
      desc: 'Calcula remuneraciones y emite en forma masiva liquidaciones y contratos, además de anexos y toda la documentación laboral.',
      detalle: ['Emisión masiva de liquidaciones', 'Emisión masiva de contratos', 'Liquidaciones con AFP, salud, IUSC y AFC', 'Archivo Previred', 'Libro de remuneraciones', 'Certificado N°6 del SII y DJ 1887', 'Contratos y anexos automáticos', 'Finiquitos y amonestaciones', 'Licencias médicas', 'Expediente laboral por trabajador', 'Informes de costo'],
    },
    {
      ic: '⚡', color: '#F59E0B', titulo: 'Cobranza Inteligente', extra: 'Incluida en Corporativo Plus',
      desc: 'Controla tus honorarios pendientes y automatiza la cobranza por correo y WhatsApp con inteligencia artificial.',
      detalle: ['WhatsApp y correo automáticos', 'Labori Talk: IA de cobranza 24/7', 'Convenios de pago', 'Links de pago con Mercado Pago', 'Portal del deudor', 'Cartera de cobranza en tiempo real'],
    },
    {
      ic: '✨', color: '#A78BFA', titulo: 'Documentos e Inteligencia Artificial', extra: 'IA: complemento',
      desc: 'Documentación comercial incluida en todos los planes. Con el complemento Labori AI Studio redactas en segundos lo que antes tomaba horas.',
      detalle: ['Incluido: 13 documentos comerciales', 'Incluido: 3 contratos con respaldo jurídico', 'AI Studio: objetos sociales y cláusulas', 'AI Studio: cartas explicativas al SII', 'AI Studio: comodatos, poderes y mandatos', 'AI Studio: Artículo 38 bis', 'AI Studio: depurador de F29', 'AI Studio: 40 consultas especializadas al mes con fuentes citadas'],
    },
  ];

  const beneficios = [
    { ic: '💵', t: 'Flujo de caja', d: 'Ingresos, egresos y movimientos financieros ordenados.' },
    { ic: '📦', t: 'Control de inventario', d: 'Existencias y movimientos de productos al día.' },
    { ic: '🗓️', t: 'Planificador de pagos', d: 'Obligaciones y próximos vencimientos a la vista.' },
    { ic: '📁', t: 'Gestión de proyectos', d: 'Tareas, avances y actividades de la empresa.' },
  ];

  const faq = [
    ['¿Puedo probar Labori antes de contratar?', 'Sí. Puedes utilizar Labori durante 15 días gratis, sin tarjeta de crédito y sin compromiso, para conocer sus herramientas.'],
    ['¿Cuál es la diferencia entre los planes?', 'Todos incluyen Gestión de Oficina, Contabilidad, Remuneraciones, Integración SII y AutoBalance. El Plan Profesional permite hasta 60 empresas, el Plan Corporativo empresas ilimitadas y el Plan Corporativo Plus suma la Cobranza Inteligente, también con empresas ilimitadas.'],
    ['¿Qué es el Asistente Virtual de Labori?', 'Es un asistente por WhatsApp conectado a tu cuenta. Le pides lo que necesitas —liquidaciones, contratos, el estado de tus F29, un balance— y él entra a Labori, hace la tarea y te responde con el resultado. Solo funciona desde los números que tú autorizas y con los permisos que definas.'],
    ['¿Labori está diseñado para contadores independientes?', 'Sí. Está pensado tanto para contadores independientes como para oficinas contables que administran muchas empresas.'],
    ['¿Puedo integrar la información de mis clientes con el SII?', 'Sí. Labori trae el Registro de Compras y Ventas desde el SII, lo contabiliza con AutoBalance y te ayuda a preparar el F29.'],
    ['¿Puedo emitir liquidaciones y contratos en forma masiva?', 'Sí. Labori emite en forma masiva las liquidaciones de sueldo y los contratos de trabajo, y genera el archivo para Previred y el Libro de Remuneraciones Electrónico.'],
    ['¿Puedo migrar desde otro sistema?', 'Sí. Puedes importar tu plan de cuentas, el balance de apertura y el libro de remuneraciones desde Excel.'],
    ['¿Necesito instalar algún programa?', 'No. Labori funciona en el navegador, desde Mac o Windows, y tiene app para tus clientes y trabajadores.'],
    ['¿Mis clientes pueden utilizar herramientas gratuitas?', 'Sí. Tus clientes acceden a su propio portal con herramientas de gestión empresarial sin costo adicional, conforme a las condiciones del servicio.'],
    ['¿Qué sucede después de los 15 días gratuitos?', 'Eliges el plan que necesitas para continuar. El cobro es mensual, en pesos según el valor de la UF, y puedes pagar con tarjeta en forma automática o en forma manual.'],
    ['¿Puedo agregar más funciones después?', 'Sí. Desde Mi Plan puedes sumar complementos cuando los necesites, como el Asistente Virtual por WhatsApp o la facturación electrónica.'],
  ];

  const btnPrincipal = { background: 'linear-gradient(135deg,#1A56DB,#0EA5E9)', color: 'white', border: 'none', borderRadius: '13px', fontWeight: '800', cursor: 'pointer', boxShadow: '0 6px 26px rgba(26,86,219,0.45)' };
  const btnSecundario = { background: 'rgba(255,255,255,0.06)', color: 'white', border: '1px solid rgba(255,255,255,0.16)', borderRadius: '13px', fontWeight: '600', cursor: 'pointer' };
  const eyebrow = (bg, col) => ({ display: 'inline-flex', alignItems: 'center', gap: '6px', background: bg, borderRadius: '20px', padding: '5px 14px', fontSize: '11px', color: col, fontWeight: '800', letterSpacing: '0.08em', marginBottom: '1.25rem' });
  const h2 = (col) => ({ fontSize: 'clamp(25px,3.6vw,40px)', fontWeight: '900', color: col, margin: '0 0 0.9rem', lineHeight: '1.18', letterSpacing: '-0.5px' });

  return (
    <div style={{ fontFamily: 'system-ui,sans-serif', overflowX: 'hidden', background: '#060F1E', paddingBottom: isMobile ? '72px' : 0 }}>

      {/* NAVBAR */}
      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: 'rgba(6,15,30,0.95)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: isMobile ? '0 1rem' : '0 2rem', height: '62px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontSize: isMobile ? '19px' : '22px', fontWeight: '900', color: 'white', flexShrink: 0 }}>Labori<span style={{ color: '#00c8ff' }}>X</span></div>
          <div style={{ display: 'flex', gap: isMobile ? '0.5rem' : '1.4rem', alignItems: 'center' }}>
            {!isMobile && ['asistente:Asistente WhatsApp', 'autobalance:Integración SII', 'soluciones:Soluciones', 'beneficios:Beneficios', 'planes:Planes'].map(x => {
              const [id, txt] = x.split(':');
              return <a key={id} href={'#' + id} style={{ color: 'rgba(255,255,255,0.62)', textDecoration: 'none', fontSize: '13.5px', fontWeight: '500' }}>{txt}</a>;
            })}
            {!isMobile && <a href="https://gc-gestion.online" style={{ height: '34px', padding: '0 14px', background: 'rgba(255,255,255,0.07)', color: 'white', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '8px', fontSize: '13px', textDecoration: 'none', display: 'flex', alignItems: 'center' }}>Iniciar sesión</a>}
            <button onClick={() => setPaso('registro')} style={{ ...btnPrincipal, height: '34px', padding: isMobile ? '0 12px' : '0 16px', borderRadius: '8px', fontSize: isMobile ? '12px' : '12.5px', whiteSpace: 'nowrap', boxShadow: 'none' }}>Probar gratis</button>
            {isMobile && <button aria-label="Menú" onClick={() => setMenu(!menu)} style={{ width: '38px', height: '34px', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.14)', borderRadius: '8px', color: 'white', fontSize: '18px', cursor: 'pointer', lineHeight: 1 }}>{menu ? '✕' : '☰'}</button>}
          </div>
        </div>
        {isMobile && menu && (
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', padding: '0.5rem 1rem 1rem', display: 'flex', flexDirection: 'column' }}>
            {['asistente:Asistente por WhatsApp', 'autobalance:Integración SII y AutoBalance', 'soluciones:Soluciones', 'beneficios:Beneficios para tus clientes', 'planes:Planes y precios', 'faq:Preguntas frecuentes'].map(x => {
              const [id, txt] = x.split(':');
              return <a key={id} href={'#' + id} onClick={() => setMenu(false)} style={{ color: 'rgba(255,255,255,0.82)', textDecoration: 'none', fontSize: '15px', padding: '12px 4px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>{txt}</a>;
            })}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '12px' }}>
              <a href="https://gc-gestion.online" style={{ height: '42px', background: 'rgba(255,255,255,0.08)', color: 'white', border: '1px solid rgba(255,255,255,0.16)', borderRadius: '10px', fontSize: '14px', fontWeight: '600', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Iniciar sesión</a>
              <a href="https://gc-gestion.online/trabajadores" style={{ height: '42px', background: 'rgba(16,185,129,0.14)', color: '#6EE7B7', border: '1px solid rgba(16,185,129,0.35)', borderRadius: '10px', fontSize: '14px', fontWeight: '600', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Trabajadores</a>
            </div>
          </div>
        )}
      </nav>

      {/* BARRA DE MARCA */}
      <div style={{ marginTop: '62px', background: '#0A1424', borderTop: '1px solid rgba(251,191,36,0.18)', borderBottom: '1px solid rgba(251,191,36,0.18)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '9px 1.25rem', textAlign: 'center' }}>
          <span style={{ fontSize: 'clamp(9.5px,1.2vw,12px)', fontWeight: '700', color: '#FBBF24', letterSpacing: '0.16em', textTransform: 'uppercase', lineHeight: '1.5' }}>
            Tecnología creada por contadores · para contadores
          </span>
        </div>
      </div>

      {/* 1 · HERO */}
      <section style={{ background: 'linear-gradient(170deg,#060F1E 0%,#0C1A3A 55%,#060F1E 100%)', padding: isMobile ? '2.5rem 1.25rem 3rem' : '4rem 2rem 4.5rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-25%', right: '-15%', width: '620px', height: '620px', borderRadius: '50%', background: 'radial-gradient(circle,rgba(26,86,219,0.2) 0%,transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-30%', left: '-15%', width: '520px', height: '520px', borderRadius: '50%', background: 'radial-gradient(circle,rgba(0,200,255,0.1) 0%,transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: '980px', margin: '0 auto', position: 'relative' }}>

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.22)', borderRadius: '20px', padding: '5px 15px', marginBottom: '1.5rem' }}>
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10B981' }} />
            <span style={{ fontSize: '11.5px', color: '#6EE7B7', fontWeight: '700' }}>15 días gratis · sin tarjeta de crédito</span>
          </div>

          <h1 style={{ fontSize: 'clamp(31px,5.4vw,60px)', fontWeight: '900', color: 'white', margin: '0 0 1.1rem', lineHeight: '1.07', letterSpacing: '-1.5px' }}>
            Toda tu oficina contable,<br /><span style={{ color: '#00c8ff' }}>en una sola plataforma.</span>
          </h1>

          <p style={{ fontSize: 'clamp(15.5px,1.9vw,19px)', color: 'rgba(255,255,255,0.66)', margin: '0 auto 1.4rem', lineHeight: '1.65', maxWidth: '720px' }}>
            Automatiza la contabilidad de tus clientes, conecta con el SII, emite liquidaciones y contratos en forma masiva, controla tus F29 y pídele a tu asistente por WhatsApp que lo haga por ti.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: isMobile ? '8px 14px' : '10px 22px', margin: '0 auto 2rem', maxWidth: '760px' }}>
            {['Integrado con SII, Previred y la DT', 'Contabilidad y remuneraciones multiempresa', 'Asistente virtual por WhatsApp', 'Portal gratuito para tus clientes'].map(t => (
              <span key={t} style={{ fontSize: isMobile ? '13px' : '14px', color: 'rgba(255,255,255,0.8)', display: 'inline-flex', alignItems: 'center', gap: '7px' }}><span style={{ color: '#4ADE80', fontWeight: '800' }}>✓</span>{t}</span>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '1rem' }}>
            <button onClick={() => setPaso('registro')} style={{ ...btnPrincipal, height: '54px', padding: isMobile ? '0 24px' : '0 34px', fontSize: isMobile ? '15px' : '16.5px' }}>Probar Labori gratis</button>
            <a href={WSP_DEMO} target="_blank" rel="noopener noreferrer" style={{ ...btnSecundario, height: '54px', padding: isMobile ? '0 22px' : '0 30px', fontSize: isMobile ? '14.5px' : '15.5px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', boxSizing: 'border-box' }}>Agendar demostración</a>
          </div>
          <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.45)', marginBottom: '2.75rem' }}>
            Planes desde <strong style={{ color: 'white' }}>1,5 UF + IVA</strong> al mes · <button onClick={() => irA('video')} style={{ background: 'none', border: 'none', color: '#00c8ff', cursor: 'pointer', fontSize: '13px', padding: 0 }}>▶ Ver cómo funciona</button>
          </div>

          {/* CAPTURA DASHBOARD */}
          <div style={{ position: 'relative', maxWidth: '860px', margin: '0 auto' }}>
            <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '16px', padding: '7px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 36px 80px rgba(0,0,0,0.55)' }}>
              <div style={{ background: '#1A1A2E', borderRadius: '9px', padding: '7px 11px', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                {['#FF5F56', '#FFBD2E', '#27C93F'].map(c => <div key={c} style={{ width: '9px', height: '9px', borderRadius: '50%', background: c }} />)}
                <div style={{ flex: 1, background: 'rgba(255,255,255,0.06)', borderRadius: '6px', height: '18px', marginLeft: '8px' }} />
              </div>
              <img src={CAP + 'home.png' + VER} alt="Panel principal de Labori" loading="eager" style={{ width: '100%', borderRadius: '8px', display: 'block' }} />
            </div>
            {!isMobile && (
              <>
                <div style={{ position: 'absolute', top: '-18px', right: '-26px', background: 'rgba(16,185,129,0.92)', borderRadius: '12px', padding: '11px 15px', boxShadow: '0 8px 24px rgba(16,185,129,0.3)' }}>
                  <div style={{ fontSize: '10.5px', color: 'rgba(255,255,255,0.75)', marginBottom: '2px' }}>Contratos generados</div>
                  <div style={{ fontSize: '21px', fontWeight: '900', color: 'white' }}>+3.200</div>
                </div>
                <div style={{ position: 'absolute', bottom: '-18px', left: '-26px', background: 'rgba(26,86,219,0.92)', borderRadius: '12px', padding: '11px 15px', boxShadow: '0 8px 24px rgba(26,86,219,0.3)' }}>
                  <div style={{ fontSize: '10.5px', color: 'rgba(255,255,255,0.75)', marginBottom: '2px' }}>Documentos generados</div>
                  <div style={{ fontSize: '21px', fontWeight: '900', color: 'white' }}>+8.500</div>
                </div>
              </>
            )}
          </div>

          {/* INDICADORES */}
          <div ref={statsRef} style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4,1fr)', gap: isMobile ? '0.75rem' : '1.25rem', marginTop: isMobile ? '2.5rem' : '3.5rem' }}>
            {[
              { valor: '+' + fmt(empresasN), sufijo: '', label: 'Empresas gestionadas', color: '#00c8ff' },
              { valor: fmt(docs), sufijo: '+', label: 'Documentos generados', color: '#10B981' },
              { valor: tiempo, sufijo: '%', label: 'Menos tiempo manual', color: '#8B5CF6' },
              { valor: horas, sufijo: ' hrs', label: 'Ahorradas por semana', color: '#F59E0B' },
            ].map(s => (
              <div key={s.label} style={{ padding: isMobile ? '1.1rem 0.6rem' : '1.5rem 1rem', background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '14px' }}>
                <div style={{ fontSize: isMobile ? '28px' : '38px', fontWeight: '900', color: s.color, lineHeight: 1 }}>{s.valor}{s.sufijo}</div>
                <div style={{ fontSize: isMobile ? '11px' : '12.5px', color: 'rgba(255,255,255,0.42)', marginTop: '7px', lineHeight: '1.4' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ASISTENTE VIRTUAL */}
      <section id="asistente" style={{ padding: PAD, background: 'linear-gradient(150deg,#03140F 0%,#062A22 45%,#071A2E 100%)', borderTop: '1px solid rgba(37,211,102,0.18)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-20%', left: '-10%', width: '560px', height: '560px', borderRadius: '50%', background: 'radial-gradient(circle,rgba(37,211,102,0.14) 0%,transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: '1150px', margin: '0 auto', position: 'relative' }}>
          <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 2.75rem' }}>
            <style>{'@keyframes avBrillo{0%{box-shadow:0 0 0 0 rgba(37,211,102,0.6),0 0 24px rgba(37,211,102,0.35)}70%{box-shadow:0 0 0 14px rgba(37,211,102,0),0 0 24px rgba(37,211,102,0.35)}100%{box-shadow:0 0 0 0 rgba(37,211,102,0),0 0 24px rgba(37,211,102,0.35)}} @keyframes avPunto{0%,100%{opacity:1}50%{opacity:0.35}}'}</style>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: isMobile ? '8px' : '12px', padding: isMobile ? '7px 14px 7px 7px' : '8px 22px 8px 8px', borderRadius: '40px', background: 'linear-gradient(135deg,rgba(37,211,102,0.22),rgba(16,185,129,0.12))', border: '1.5px solid rgba(74,222,128,0.7)', animation: 'avBrillo 2.4s infinite', marginBottom: '1.5rem' }}>
              <span style={{ background: 'linear-gradient(135deg,#FACC15,#F59E0B)', color: '#3B2300', fontWeight: '900', fontSize: isMobile ? '11px' : '13px', letterSpacing: '0.08em', padding: isMobile ? '5px 10px' : '6px 14px', borderRadius: '30px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>✨ NUEVO</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'white', fontWeight: '800', fontSize: isMobile ? '13px' : '16px', letterSpacing: '0.02em' }}>
                <svg width={isMobile ? 18 : 22} height={isMobile ? 18 : 22} viewBox="0 0 24 24" fill="#25D366"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.1-4.7-4-4.9-4.2-.1-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.2 1.4 2.5 1.5.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>
                Asistente Virtual Labori
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4ADE80', animation: 'avPunto 1.4s infinite' }} />
              </span>
            </div>
            <h2 style={{ ...h2('white'), fontSize: 'clamp(28px,4.4vw,50px)' }}>Pídelo por WhatsApp.<br /><span style={{ color: '#4ADE80' }}>Labori lo hace por ti.</span></h2>
            <p style={{ fontSize: 'clamp(15px,1.8vw,18px)', color: 'rgba(255,255,255,0.68)', lineHeight: '1.7', margin: 0 }}>
              Le escribes a tu asistente como le escribirías a un colaborador. Él entra a Labori con tu cuenta, hace la tarea y te responde con el resultado: liquidaciones, contratos, el estado de tus F29, la contabilidad de un cliente. Sin abrir el computador.
            </p>
          </div>

          {/* FLUJO */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: isMobile ? '6px' : '10px', flexWrap: 'wrap', marginBottom: '2.75rem' }}>
            {[['💬', 'Tú pides por WhatsApp'], ['🤖', 'El asistente entiende'], ['⚙️', 'Ingresa a Labori y lo hace'], ['✅', 'Te responde con el resultado']].map(([ic, t], i) => (
              <span key={t} style={{ display: 'inline-flex', alignItems: 'center', gap: isMobile ? '6px' : '10px' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: i === 3 ? 'linear-gradient(135deg,#25D366,#10B981)' : 'rgba(255,255,255,0.06)', border: '1px solid ' + (i === 3 ? 'transparent' : 'rgba(74,222,128,0.3)'), color: i === 3 ? '#032016' : 'white', borderRadius: '999px', padding: isMobile ? '7px 12px' : '9px 16px', fontSize: isMobile ? '12px' : '13.5px', fontWeight: '700', whiteSpace: 'nowrap' }}>{ic} {t}</span>
                {i < 3 && <span style={{ color: 'rgba(74,222,128,0.6)', fontSize: '16px' }}>→</span>}
              </span>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '0.95fr 1.05fr', gap: isMobile ? '2rem' : '3rem', alignItems: 'center' }}>
            {/* CHAT */}
            <div style={{ maxWidth: '430px', width: '100%', margin: '0 auto', background: '#0B141A', borderRadius: '26px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 30px 70px rgba(0,0,0,0.55)', overflow: 'hidden' }}>
              <div style={{ background: '#1F2C33', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '11px' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'linear-gradient(135deg,#1A56DB,#00c8ff)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '900', fontSize: '15px' }}>L<span style={{ color: '#0C1A2E' }}>X</span></div>
                <div><div style={{ color: 'white', fontSize: '14.5px', fontWeight: '600' }}>Asistente Virtual Labori</div><div style={{ color: '#8696A0', fontSize: '11.5px' }}>en línea</div></div>
              </div>
              <div style={{ padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: '9px', background: '#0B141A' }}>
                {[
                  ['yo', 'Envíame las liquidaciones de diciembre de Panadería Los Robles'],
                  ['ia', 'Listo ✅ Te envío las 6 liquidaciones de diciembre en PDF. Total líquido: $4.203.359.'],
                  ['yo', '¿Qué empresas tienen liquidaciones pendientes este mes?'],
                  ['ia', 'De tu cartera, 4 empresas tienen trabajadores sin liquidar. La que más tiene es Constructora Andes (12). ¿Las emito?'],
                  ['yo', 'Haz un anexo de extensión a indefinido para María Soto'],
                  ['ia', 'Anexo generado y guardado en su expediente 📄 ¿Te lo envío para firma?'],
                ].map(([q, t], i) => (
                  <div key={i} style={{ alignSelf: q === 'yo' ? 'flex-end' : 'flex-start', maxWidth: '84%', background: q === 'yo' ? '#005C4B' : '#202C33', color: '#E9EDEF', fontSize: '13.5px', lineHeight: '1.45', padding: '8px 11px', borderRadius: q === 'yo' ? '12px 3px 12px 12px' : '3px 12px 12px 12px' }}>{t}</div>
                ))}
              </div>
            </div>

            {/* CAPACIDADES */}
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '0.8rem', marginBottom: '1.5rem' }}>
                {[
                  ['👥', 'Recursos Humanos', 'Liquidaciones y contratos en PDF, anexos, certificados, finiquitos y fichas de trabajadores.'],
                  ['🏢', 'Tu oficina contable', 'Estado de los F29, vencimientos, avance de la cartera y gestiones pendientes.'],
                  ['🧾', 'Cierre F29', 'Trae el RCV, contabiliza, revisa diferencias con el SII y guarda el F29 con tu confirmación.'],
                  ['📊', 'Contabilidad', 'Balances, libros, centralización de remuneraciones y avance contable de cada cliente.'],
                ].map(([ic, t, d]) => (
                  <div key={t} style={{ background: 'rgba(255,255,255,0.045)', border: '1px solid rgba(74,222,128,0.2)', borderRadius: '14px', padding: '1rem 1.1rem' }}>
                    <div style={{ fontSize: '15px', fontWeight: '800', color: 'white', marginBottom: '6px' }}>{ic} {t}</div>
                    <div style={{ fontSize: '12.5px', color: 'rgba(255,255,255,0.55)', lineHeight: '1.55' }}>{d}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '1.75rem' }}>
                {['Solo responde a los números que tú autorizas, con los permisos que definas.', 'Antes de cualquier acción importante te pide confirmación.', 'Todo lo que hace queda registrado en el historial de tu cuenta.'].map(t => (
                  <div key={t} style={{ display: 'flex', gap: '9px', fontSize: '13.5px', color: 'rgba(255,255,255,0.75)', lineHeight: '1.5' }}><span style={{ color: '#4ADE80', fontWeight: '800', flexShrink: 0 }}>🔒</span>{t}</div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <button onClick={() => setPaso('registro')} style={{ height: '50px', padding: '0 28px', background: 'linear-gradient(135deg,#25D366,#10B981)', color: '#032016', border: 'none', borderRadius: '13px', fontSize: '15px', fontWeight: '800', cursor: 'pointer', boxShadow: '0 6px 24px rgba(37,211,102,0.35)' }}>Quiero mi asistente</button>
                <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.45)' }}>Se activa como complemento en cualquier plan.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2 · SII + AUTOBALANCE */}
      <section id="autobalance" style={{ padding: PAD, background: 'linear-gradient(135deg,#04101F,#07233B 55%,#051424)', borderTop: '1px solid rgba(0,200,255,0.12)' }}>
        <div style={{ maxWidth: '1150px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1.05fr 1fr', gap: isMobile ? '2.25rem' : '3.5rem', alignItems: 'center' }}>
            <div>
              <div style={eyebrow('rgba(0,200,255,0.12)', '#00c8ff')}>⚡ INTEGRACIÓN SII · AUTOBALANCE</div>
              <h2 style={h2('white')}>Tu contabilidad conectada directamente con el SII.</h2>
              <p style={{ fontSize: '17px', fontWeight: '700', color: '#00c8ff', margin: '0 0 1rem', lineHeight: '1.5' }}>Prepara balances en minutos, no en horas, con AutoBalance Asistido.</p>
              <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.58)', lineHeight: '1.75', margin: '0 0 1.75rem' }}>
                Labori integra la información tributaria disponible en el SII con tu sistema contable y automatiza procesos que tradicionalmente requieren horas de trabajo manual.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '0.75rem', marginBottom: '1.75rem' }}>
                {[
                  ['🔗', 'Integración con el SII', 'Recupera la información tributaria de tus clientes.'],
                  ['📥', 'Importación inteligente', 'Incorpora compras y ventas sin duplicar documentos.'],
                  ['⚙️', 'Contabilización automatizada', 'Genera asientos con tu plan de cuentas.'],
                  ['🧮', 'Ajustes asistidos', 'Facilita los ajustes de IVA y cierres.'],
                  ['📗', 'Balances en minutos', 'Con revisión y complementación manual.'],
                  ['🔍', 'Control de diferencias', 'Identifica los períodos que requieren revisión.'],
                ].map(([ic, t, d]) => (
                  <div key={t} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(0,200,255,0.14)', borderRadius: '12px', padding: '0.85rem 1rem' }}>
                    <div style={{ fontSize: '13.5px', fontWeight: '700', color: 'white', marginBottom: '4px' }}>{ic} {t}</div>
                    <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.46)', lineHeight: '1.5' }}>{d}</div>
                  </div>
                ))}
              </div>

              <div style={{ fontSize: '13px', fontWeight: '800', color: '#FBBF24', letterSpacing: '0.06em', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                MENOS DIGITACIÓN. MENOS TRABAJO MANUAL. MÁS TIEMPO PARA TUS CLIENTES.
              </div>

              <button onClick={() => setPaso('registro')} style={{ ...btnPrincipal, height: '50px', padding: '0 30px', fontSize: '15px' }}>Comenzar 15 días gratis</button>
            </div>

            <div>
              <div data-marco style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '16px', padding: '7px', border: '1px solid rgba(0,200,255,0.2)', boxShadow: '0 24px 60px rgba(0,0,0,0.45)', marginBottom: '1.25rem' }}>
                <img src={CAP + 'autobalance.png' + VER} alt="AutoBalance Asistido" loading="lazy" onError={ocultarSiFalla} style={{ width: '100%', borderRadius: '10px', display: 'block' }} />
              </div>
              {/* FLUJO */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', flexWrap: 'wrap' }}>
                {['SII', 'Labori', 'AutoBalance', 'Balance'].map((p, i) => (
                  <span key={p} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontSize: '11.5px', fontWeight: '800', color: i === 3 ? '#0C1A2E' : '#00c8ff', background: i === 3 ? 'linear-gradient(135deg,#00c8ff,#0EA5E9)' : 'rgba(0,200,255,0.1)', border: '1px solid rgba(0,200,255,0.3)', borderRadius: '20px', padding: '5px 13px', whiteSpace: 'nowrap' }}>{p}</span>
                    {i < 3 && <span style={{ color: 'rgba(0,200,255,0.5)', fontSize: '13px' }}>→</span>}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* F29 DIRECTO AL SII */}
      <section id="f29" style={{ padding: PAD, background: 'radial-gradient(ellipse at 75% 40%, rgba(0,140,255,0.16), transparent 60%), linear-gradient(135deg,#050E1D,#081A33 55%,#050E1D)', borderTop: '1px solid rgba(0,200,255,0.12)', overflow: 'hidden' }}>
        <div style={{ maxWidth: '1180px', margin: '0 auto', display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '0.95fr 1.05fr', gap: isMobile ? '2.5rem' : '3rem', alignItems: 'center' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(0,140,255,0.12)', border: '1px solid rgba(0,170,255,0.45)', borderRadius: '14px', padding: '8px 18px', marginBottom: '1.4rem' }}>
              <span style={{ color: '#FACC15', fontSize: '18px' }}>⚡</span><span style={{ color: 'white', fontWeight: '800', fontSize: '16px' }}>F29 Automático</span>
            </div>
            <h2 style={{ fontSize: 'clamp(30px,4.4vw,52px)', fontWeight: '900', color: 'white', margin: '0 0 1rem', lineHeight: '1.1', letterSpacing: '-1px' }}>Declara y guarda el F29 directamente en el <span style={{ color: '#1EA7FF' }}>SII.</span></h2>
            <p style={{ fontSize: isMobile ? '15px' : '17px', color: 'rgba(255,255,255,0.72)', lineHeight: '1.65', margin: '0 0 1.75rem' }}>Prepara, revisa y envía tu Declaración Mensual (F29) desde Labori. El formulario queda guardado automáticamente en tu cuenta del SII, sin salir del sistema.</p>
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '0.85rem', marginBottom: '2rem' }}>
              {[
                { t: 'Envío directo al SII', d: 'Guarda el F29 en tu cuenta del SII sin salir del sistema.', i: <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" /> },
                { t: 'Revisión antes de enviar', d: 'Compara con el RCV y te avisa las diferencias antes de guardar.', i: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M9 15l2 2 4-4" /></> },
                { t: 'Prefill desde el SII', d: 'Trae la información de compras y ventas automáticamente.', i: <><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16" /><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8" /><path d="M21 3v5h-5M3 21v-5h5" /></> },
                { t: 'Historial y seguimiento', d: 'Revisa todos tus F29 y su estado en un solo lugar.', i: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></> },
              ].map(f => (
                <div key={f.t} style={{ display: 'flex', gap: '14px', background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '1.1rem 1.1rem' }}>
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#1EA7FF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: '2px' }}>{f.i}</svg>
                  <div><div style={{ color: 'white', fontWeight: '800', fontSize: '15.5px', marginBottom: '4px' }}>{f.t}</div><div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13.5px', lineHeight: '1.5' }}>{f.d}</div></div>
                </div>
              ))}
            </div>
            <button onClick={() => setPaso('registro')} style={{ height: '58px', padding: '0 34px', background: 'linear-gradient(135deg,#1D63ED,#0EA5E9)', color: 'white', border: 'none', borderRadius: '14px', fontSize: '18px', fontWeight: '800', cursor: 'pointer', boxShadow: '0 8px 30px rgba(29,99,237,0.45)', display: 'inline-flex', alignItems: 'center', gap: '14px' }}>Probar 15 días gratis <span style={{ fontSize: '22px' }}>→</span></button>
          </div>

          {/* Maqueta */}
          <div style={{ position: 'relative', minHeight: isMobile ? 0 : '470px' }}>
            <div style={{ position: isMobile ? 'relative' : 'absolute', left: 0, top: isMobile ? 0 : '30px', width: isMobile ? '100%' : '60%', background: 'linear-gradient(160deg,#0D1B33,#0A1428)', border: '2px solid rgba(60,150,255,0.55)', borderRadius: '22px', boxShadow: '0 0 40px rgba(30,140,255,0.25), 0 30px 60px rgba(0,0,0,0.5)', transform: isMobile ? 'none' : 'perspective(1400px) rotateY(9deg) rotateX(3deg)', overflow: 'hidden' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <span style={{ color: 'white', fontWeight: '900', fontSize: '20px' }}>Labori<span style={{ color: '#38BDF8' }}>X</span></span>
                <span style={{ color: 'rgba(255,255,255,0.5)' }}>›</span><span style={{ color: 'white', fontSize: '14px', fontWeight: '600' }}>Declaración F29</span>
              </div>
              <div style={{ display: 'flex' }}>
                <div style={{ width: isMobile ? '96px' : '128px', padding: '12px 8px', borderRight: '1px solid rgba(255,255,255,0.07)' }}>
                  {['Contabilidad', 'SII', 'F29', 'Registros', 'Historial'].map(m => (
                    <div key={m} style={{ padding: '9px 10px', borderRadius: '8px', fontSize: '12px', color: 'white', marginBottom: '3px', background: m === 'F29' ? '#1D63ED' : 'transparent', fontWeight: m === 'F29' ? '700' : '500' }}>{m}</div>
                  ))}
                </div>
                <div style={{ flex: 1, padding: '14px' }}>
                  <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '16px 14px 20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '22px' }}>
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M8 13h8M8 17h6" /></svg>
                      <span style={{ color: 'white', fontWeight: '800', fontSize: '16px' }}>Formulario F29</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', position: 'relative', marginBottom: '22px' }}>
                      <div style={{ position: 'absolute', top: '12px', left: '14%', right: '14%', height: '2px', background: 'linear-gradient(90deg,#10B981,#10B981 50%,#1EA7FF)' }} />
                      {[['1. Preparar', 'ok'], ['2. Revisar', 'ok'], ['3. Enviar al SII', '3']].map(([l, s]) => (
                        <div key={l} style={{ position: 'relative', textAlign: 'center', flex: 1 }}>
                          <div style={{ width: '26px', height: '26px', borderRadius: '50%', margin: '0 auto 8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: '800', color: 'white', background: s === 'ok' ? '#10B981' : '#1D63ED', border: s === 'ok' ? 'none' : '2px solid #7CC4FF' }}>{s === 'ok' ? '✓' : '3'}</div>
                          <div style={{ fontSize: '10.5px', color: 'white', padding: s === 'ok' ? 0 : '3px 6px', borderRadius: '6px', background: s === 'ok' ? 'none' : 'rgba(30,140,255,0.25)', display: 'inline-block' }}>{l}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{ position: 'relative', background: 'linear-gradient(135deg,#1D63ED,#0EA5E9)', borderRadius: '10px', padding: '12px', textAlign: 'center', color: 'white', fontWeight: '800', fontSize: isMobile ? '11.5px' : '13px', whiteSpace: 'nowrap', boxShadow: '0 6px 20px rgba(14,165,233,0.4)' }}>➤ Enviar y guardar en el SII<span style={{ position: 'absolute', right: '14px', bottom: '-12px', fontSize: '24px' }}>👆</span></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Flecha */}
            {!isMobile && <svg width="110" height="70" viewBox="0 0 110 70" style={{ position: 'absolute', left: '53%', top: '120px', filter: 'drop-shadow(0 0 8px rgba(56,189,248,0.8))' }}><path d="M5 60 C 35 10, 70 10, 92 30" fill="none" stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" /><path d="M80 18 L100 34 L76 40 Z" fill="#38BDF8" /></svg>}

            {/* Tarjeta resultado */}
            <div style={{ position: isMobile ? 'relative' : 'absolute', right: 0, top: isMobile ? 'auto' : '0', width: isMobile ? '86%' : '35%', margin: isMobile ? '1.5rem auto 0' : 0, background: 'white', borderRadius: '20px', padding: '22px 18px 18px', border: '3px solid #38BDF8', boxShadow: '0 0 40px rgba(56,189,248,0.45), 0 20px 50px rgba(0,0,0,0.4)', textAlign: 'center' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                <span style={{ background: '#0B3A8C', color: 'white', fontWeight: '900', fontSize: '18px', borderRadius: '8px', padding: '4px 10px' }}>SII</span>
                <span style={{ color: '#0B3A8C', fontSize: '11px', fontWeight: '700', textAlign: 'left', lineHeight: '1.2' }}>Tu cuenta<br />en el SII</span>
              </div>
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: '#22C55E', margin: '0 auto 12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '30px', fontWeight: '900' }}>✓</div>
              <div style={{ color: '#0F172A', fontWeight: '900', fontSize: '17px', marginBottom: '12px' }}>F29 guardado en el SII</div>
              <div style={{ background: '#EEF2F7', borderRadius: '10px', padding: '10px 12px', textAlign: 'left', fontSize: '13px', color: '#0F172A', lineHeight: '1.8', marginBottom: '12px' }}>
                <div>Período: <b>11 / 2026</b></div><div>Fecha: <b>30-11-2026</b></div><div>Estado: <b>Guardado</b></div>
              </div>
              <div style={{ background: '#DCFCE7', color: '#166534', borderRadius: '8px', padding: '8px', fontSize: '13px', fontWeight: '800' }}>✓ Declaración registrada</div>
            </div>

            {/* Etiqueta inferior */}
            <div style={{ position: isMobile ? 'relative' : 'absolute', left: isMobile ? 0 : '8%', bottom: isMobile ? 'auto' : '18px', marginTop: isMobile ? '1rem' : 0, display: 'flex', alignItems: 'center', gap: '14px', background: 'rgba(8,22,45,0.95)', border: '2px solid #38BDF8', borderRadius: '16px', padding: '14px 20px', boxShadow: '0 0 30px rgba(56,189,248,0.35)' }}>
              <span style={{ fontSize: '28px' }}>☁️</span>
              <span style={{ color: 'white', fontWeight: '800', fontSize: '15px', lineHeight: '1.3' }}>Guardado directo en<br />tu cuenta del SII</span>
              <span style={{ fontSize: '26px' }}>🛡️</span>
            </div>
          </div>
        </div>
      </section>

      {/* EMISIÓN MASIVA */}
      <section style={{ padding: isMobile ? '3rem 1.25rem' : '4rem 2rem', background: 'linear-gradient(135deg,#0A1830,#0E2246)', borderTop: '1px solid rgba(14,165,233,0.15)' }}>
        <div style={{ maxWidth: '1150px', margin: '0 auto', display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1.2fr', gap: isMobile ? '1.75rem' : '3rem', alignItems: 'center' }}>
          <div>
            <div style={eyebrow('rgba(14,165,233,0.14)', '#38BDF8')}>👥 REMUNERACIONES</div>
            <h2 style={h2('white')}>Emisión masiva de liquidaciones y contratos.</h2>
            <p style={{ fontSize: '15.5px', color: 'rgba(255,255,255,0.6)', lineHeight: '1.75', margin: 0 }}>
              Emite las liquidaciones de toda una empresa en un solo paso y genera contratos de trabajo en lote, listos para firmar. Labori calcula AFP, salud, impuesto único y seguro de cesantía, y deja preparados Previred y el Libro de Remuneraciones Electrónico.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(3,1fr)', gap: '0.75rem' }}>
            {[['📄', 'Liquidaciones masivas'], ['✍️', 'Contratos masivos'], ['📎', 'Anexos y finiquitos'], ['🏦', 'Archivo Previred'], ['📘', 'LRE para la DT'], ['📂', 'Expediente por trabajador']].map(([ic, t]) => (
              <div key={t} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(56,189,248,0.2)', borderRadius: '13px', padding: '1rem', textAlign: 'center' }}>
                <div style={{ fontSize: '24px', marginBottom: '6px' }}>{ic}</div>
                <div style={{ fontSize: '13px', fontWeight: '700', color: 'white' }}>{t}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SII + PREVIRED + DT EN UNA SOLA PLATAFORMA */}
      <section style={{ padding: isMobile ? '2.25rem 1.25rem' : '2.75rem 2rem', background: 'linear-gradient(90deg,#0B1D3F,#102B5C 50%,#0B1D3F)', borderTop: '1px solid rgba(56,189,248,0.2)', borderBottom: '1px solid rgba(56,189,248,0.2)' }}>
        <div style={{ maxWidth: '1150px', margin: '0 auto', display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem', textAlign: isMobile ? 'center' : 'left' }}>
          <div>
            <div style={{ fontSize: '12px', fontWeight: '800', letterSpacing: '0.12em', color: '#38BDF8', marginBottom: '6px' }}>TODO CONECTADO</div>
            <div style={{ fontSize: isMobile ? '22px' : '28px', fontWeight: '900', color: 'white', lineHeight: '1.2' }}>SII, Previred y Dirección del Trabajo,<br /><span style={{ color: '#38BDF8' }}>en una sola plataforma.</span></div>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            {[['SII', 'Contabilidad y F29'], ['Previred', 'Nóminas previsionales'], ['DT', 'Contratos y finiquitos']].map(([t, d]) => (
              <div key={t} style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(56,189,248,0.35)', borderRadius: '14px', padding: '12px 18px', minWidth: '150px', textAlign: 'center' }}>
                <div style={{ fontSize: '20px', fontWeight: '900', color: 'white' }}>{t}</div>
                <div style={{ fontSize: '12.5px', color: 'rgba(255,255,255,0.6)' }}>{d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PREVIRED */}
      <section id="previred" style={{ padding: PAD, background: 'radial-gradient(ellipse at 80% 50%, rgba(0,140,255,0.15), transparent 60%), linear-gradient(135deg,#050E1D,#081A33 55%,#050E1D)', overflow: 'hidden' }}>
        <div style={{ maxWidth: '1150px', margin: '0 auto', display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1.05fr 1fr', gap: isMobile ? '2.25rem' : '3.5rem', alignItems: 'center' }}>
          <div>
            <div style={{ display: 'inline-flex', border: '1.5px solid rgba(56,189,248,0.6)', borderRadius: '20px', padding: '6px 16px', fontSize: '12px', fontWeight: '800', letterSpacing: '0.16em', color: 'white', marginBottom: '1.25rem' }}>REMUNERACIONES · PREVIRED</div>
            <h2 style={{ fontSize: 'clamp(30px,4.2vw,50px)', fontWeight: '900', color: 'white', margin: '0 0 1rem', lineHeight: '1.1', letterSpacing: '-1px' }}>Carga tus nóminas en Previred <span style={{ color: '#38BDF8' }}>automáticamente.</span></h2>
            <p style={{ fontSize: isMobile ? '15px' : '17px', color: 'rgba(255,255,255,0.72)', lineHeight: '1.65', margin: '0 0 1.5rem' }}>Labori genera la planilla desde tus liquidaciones y la carga en Previred. <strong style={{ color: 'white' }}>Tú conservas el control del pago.</strong></p>
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '0.7rem', marginBottom: '1.9rem' }}>
              {['Carga automática de nóminas previsionales', 'Certificados de cotizaciones por trabajador', 'Descarga de planillas pagadas', 'Consulta de moras presuntas en la DT', 'Gestión de planillas atrasadas', 'Archivos para el F30-1'].map(t => (
                <div key={t} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: '14.5px', color: 'rgba(255,255,255,0.88)', fontWeight: '600', lineHeight: '1.4' }}>
                  <span style={{ width: '22px', height: '22px', borderRadius: '50%', background: 'rgba(34,197,94,0.18)', color: '#4ADE80', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: '900', flexShrink: 0 }}>✓</span>{t}
                </div>
              ))}
            </div>
            <a href={WSP_DEMO} target="_blank" rel="noopener noreferrer" style={{ height: '56px', padding: '0 30px', background: 'linear-gradient(135deg,#1D4ED8,#38BDF8)', color: 'white', borderRadius: '14px', fontSize: '17px', fontWeight: '800', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '12px', boxShadow: '0 8px 30px rgba(29,99,237,0.4)' }}>Agendar demostración <span style={{ fontSize: '20px' }}>→</span></a>
          </div>
          <div style={{ background: 'linear-gradient(160deg,#0D1B33,#0A1428)', border: '1.5px solid rgba(148,190,255,0.4)', borderRadius: '24px', padding: isMobile ? '1.5rem' : '2rem', boxShadow: '0 0 50px rgba(30,140,255,0.2)' }}>
            <div style={{ fontSize: isMobile ? '20px' : '24px', fontWeight: '900', color: 'white', marginBottom: '1.1rem' }}>Labori<span style={{ color: '#38BDF8' }}>X</span> <span style={{ color: 'rgba(255,255,255,0.5)', margin: '0 6px' }}>/</span> Portal Previred</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1.5px solid rgba(148,190,255,0.35)', borderRadius: '12px', padding: '12px 16px', color: 'white', fontSize: '16px', marginBottom: '1.25rem' }}>Noviembre 2026 <span style={{ color: 'rgba(255,255,255,0.7)' }}>⌄</span></div>
            <div style={{ fontSize: '19px', fontWeight: '900', color: 'white', marginBottom: '0.8rem' }}>Carga de nómina</div>
            <div style={{ height: '12px', borderRadius: '8px', background: 'linear-gradient(90deg,#1D63ED,#38BDF8)', marginBottom: '1.1rem' }} />
            {['Planilla generada', 'Nómina cargada en Previred'].map(t => (
              <div key={t} style={{ display: 'flex', alignItems: 'center', gap: '14px', border: '1px solid rgba(148,190,255,0.25)', borderRadius: '12px', padding: '12px 16px', marginBottom: '0.7rem', color: 'white', fontSize: '15.5px' }}>
                <span style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#22C55E', color: 'white', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', fontSize: '15px' }}>✓</span>{t}
              </div>
            ))}
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', border: '1.5px solid #F59E0B', background: 'rgba(245,158,11,0.12)', borderRadius: '12px', padding: '14px 16px', marginTop: '1.1rem', color: '#FBBF24', fontSize: '16.5px', fontWeight: '800' }}>
              <span style={{ fontSize: '22px' }}>🕒</span>Pago pendiente en Previred
            </div>
          </div>
        </div>
      </section>

      {/* DIRECCIÓN DEL TRABAJO */}
      <section id="dt" style={{ padding: PAD, background: 'radial-gradient(ellipse at 20% 50%, rgba(0,140,255,0.15), transparent 60%), linear-gradient(135deg,#050E1D,#081A33 55%,#050E1D)', borderTop: '1px solid rgba(0,200,255,0.1)', overflow: 'hidden' }}>
        <div style={{ maxWidth: '1150px', margin: '0 auto', display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1.05fr', gap: isMobile ? '2.25rem' : '3.5rem', alignItems: 'center' }}>
          <div style={{ order: isMobile ? 2 : 1, background: 'linear-gradient(160deg,#0D1B33,#0A1428)', border: '1.5px solid rgba(148,190,255,0.4)', borderRadius: '24px', padding: isMobile ? '1.5rem' : '2rem', boxShadow: '0 0 50px rgba(30,140,255,0.2)' }}>
            <div style={{ fontSize: isMobile ? '20px' : '24px', fontWeight: '900', color: 'white', marginBottom: '1rem' }}>Labori<span style={{ color: '#38BDF8' }}>X</span> <span style={{ color: 'rgba(255,255,255,0.5)', margin: '0 6px' }}>/</span> Gestión DT</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', paddingBottom: '1rem', borderBottom: '1px solid rgba(148,190,255,0.2)', marginBottom: '1rem', flexWrap: 'wrap' }}>
              <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: '16px' }}>Contratos laborales</span>
              <span style={{ border: '1.5px solid #22C55E', background: 'rgba(34,197,94,0.12)', color: '#4ADE80', borderRadius: '10px', padding: '5px 12px', fontSize: '13px', fontWeight: '700' }}>🔌 Extensión conectada</span>
            </div>
            {[['Contrato 001', true], ['Contrato 002', true], ['Contrato 003', false]].map(([t, ok]) => (
              <div key={t} style={{ display: 'flex', alignItems: 'center', gap: '14px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(148,190,255,0.18)', borderRadius: '12px', padding: '12px 14px', marginBottom: '0.7rem' }}>
                <span style={{ width: '24px', height: '24px', borderRadius: '6px', border: ok ? 'none' : '2px solid rgba(255,255,255,0.6)', background: ok ? '#1D63ED' : 'transparent', color: 'white', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', fontSize: '14px', flexShrink: 0 }}>{ok ? '✓' : ''}</span>
                <span style={{ flex: 1, color: 'white', fontSize: '16px', fontWeight: '800' }}>{t}</span>
                <span style={{ border: '1.5px solid ' + (ok ? '#22C55E' : '#F59E0B'), background: ok ? 'rgba(34,197,94,0.12)' : 'rgba(245,158,11,0.14)', color: ok ? '#4ADE80' : '#FBBF24', borderRadius: '10px', padding: '5px 10px', fontSize: '12.5px', fontWeight: '700', whiteSpace: 'nowrap' }}>{ok ? '✓ Listo para enviar' : '⚠ Revisar datos'}</span>
              </div>
            ))}
            <div style={{ marginTop: '1.1rem', height: '50px', borderRadius: '12px', background: 'linear-gradient(135deg,#1D63ED,#3B82F6)', color: 'white', fontSize: '16px', fontWeight: '800', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Registrar seleccionados (2)</div>
          </div>
          <div style={{ order: isMobile ? 1 : 2 }}>
            <div style={{ fontSize: '12.5px', fontWeight: '800', letterSpacing: '0.16em', color: '#38BDF8', marginBottom: '1rem' }}>GESTIÓN LABORAL · DIRECCIÓN DEL TRABAJO</div>
            <h2 style={{ fontSize: 'clamp(30px,4.2vw,50px)', fontWeight: '900', color: 'white', margin: '0 0 1rem', lineHeight: '1.1', letterSpacing: '-1px' }}>Automatiza el registro de contratos <span style={{ color: '#38BDF8' }}>en Mi DT.</span></h2>
            <p style={{ fontSize: isMobile ? '15px' : '17px', color: 'rgba(255,255,255,0.72)', lineHeight: '1.65', margin: '0 0 1.5rem' }}>Revisa los datos y selecciona los contratos. La extensión Labori DT los registra por ti.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.9rem' }}>
              {[['🔎', 'Detecta antecedentes incompletos', 'Te avisa qué datos faltan antes de enviar.'], ['☑️', 'Selección múltiple de contratos', 'Registra varios contratos en un solo paso.'], ['📄', 'Finiquitos y términos de contrato', 'También gestiona los términos de la relación laboral.'], ['🔌', 'Extensión Labori DT', 'Automatiza el registro directamente en Mi DT.']].map(([ic, t, d]) => (
                <div key={t} style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                  <span style={{ width: '48px', height: '48px', borderRadius: '13px', border: '1.5px solid rgba(148,190,255,0.35)', background: 'rgba(255,255,255,0.04)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', flexShrink: 0 }}>{ic}</span>
                  <div><div style={{ color: 'white', fontWeight: '800', fontSize: '16px' }}>{t}</div><div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13.5px' }}>{d}</div></div>
                </div>
              ))}
            </div>
            <a href={WSP_DEMO} target="_blank" rel="noopener noreferrer" style={{ height: '56px', padding: '0 30px', background: 'linear-gradient(135deg,#1D4ED8,#38BDF8)', color: 'white', borderRadius: '14px', fontSize: '17px', fontWeight: '800', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '12px', boxShadow: '0 8px 30px rgba(29,99,237,0.4)' }}>Agendar demostración <span style={{ fontSize: '20px' }}>→</span></a>
          </div>
        </div>
      </section>

      {/* 3 · ECOSISTEMA */}
      <section id="soluciones" style={{ padding: PAD, background: '#F8FAFC' }}>
        <div style={{ maxWidth: '1150px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <div style={eyebrow('#EDE9FE', '#7C3AED')}>ECOSISTEMA LABORI</div>
            <h2 style={h2('#0C1A2E')}>Una sola plataforma para toda tu oficina contable.</h2>
            <p style={{ fontSize: '16px', color: '#6B7280', lineHeight: '1.7', maxWidth: '640px', margin: '0 auto' }}>
              Centraliza tus operaciones, automatiza procesos y mantén el control de toda tu cartera de clientes.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit,minmax(300px,1fr))', gap: '1.1rem' }}>
            {modulos.map(m => (
              <div key={m.titulo} style={{ background: 'white', border: '1px solid #E5E7EB', borderRadius: '18px', padding: '1.5rem', boxShadow: '0 2px 10px rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '10px', marginBottom: '12px' }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: m.color + '1A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', flexShrink: 0 }}>{m.ic}</div>
                  {m.extra && <span style={{ fontSize: '10px', fontWeight: '800', letterSpacing: '0.04em', textTransform: 'uppercase', background: m.color + '18', color: m.color, border: '1px solid ' + m.color + '44', padding: '4px 9px', borderRadius: '20px', whiteSpace: 'nowrap' }}>{m.extra}</span>}
                </div>
                <div style={{ fontSize: '16px', fontWeight: '800', color: '#0C1A2E', marginBottom: '7px', lineHeight: '1.3' }}>{m.titulo}</div>
                <div style={{ fontSize: '13.5px', color: '#6B7280', lineHeight: '1.65', marginBottom: '14px', flex: 1 }}>{m.desc}</div>
                <details style={{ borderTop: '1px solid #F1F5F9', paddingTop: '11px' }}>
                  <summary style={{ fontSize: '12.5px', fontWeight: '700', color: m.color, cursor: 'pointer', listStyle: 'none', outline: 'none' }}>Ver qué incluye +</summary>
                  <div style={{ marginTop: '11px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {m.detalle.map(d => (
                      <div key={d} style={{ display: 'flex', gap: '7px', fontSize: '12.5px', color: '#374151', lineHeight: '1.5' }}>
                        <span style={{ color: m.color, fontWeight: '700', flexShrink: 0 }}>✓</span>{d}
                      </div>
                    ))}
                  </div>
                </details>
              </div>
            ))}
          </div>

          <p style={{ textAlign: 'center', fontSize: '12.5px', color: '#94A3B8', marginTop: '1.75rem' }}>
            Gestión de Oficina, Contabilidad, RR.HH. e Integración SII vienen incluidos en todos los planes. La Cobranza Inteligente viene incluida en el Plan Corporativo Plus.
          </p>
        </div>
      </section>

      {/* 4 · BENEFICIOS GRATIS PARA LOS CLIENTES */}
      <section id="beneficios" style={{ padding: PAD, background: 'linear-gradient(140deg,#041A14,#062B20 55%,#04121C)', borderTop: '1px solid rgba(16,185,129,0.15)' }}>
        <div style={{ maxWidth: '1150px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: isMobile ? '2.25rem' : '3.5rem', alignItems: 'center' }}>
            <div>
              <div style={eyebrow('rgba(16,185,129,0.14)', '#6EE7B7')}>🎁 SIN COSTO ADICIONAL</div>
              <h2 style={h2('white')}>Entrega más valor a tus clientes sin pagar más.</h2>
              <p style={{ fontSize: '15.5px', color: 'rgba(255,255,255,0.6)', lineHeight: '1.75', margin: '0 0 1.75rem' }}>
                Con Labori, tus clientes acceden a su propio portal empresarial con herramientas de gestión totalmente gratuitas.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.5rem' }}>
                {beneficios.map(b => (
                  <div key={b.t} style={{ background: 'rgba(255,255,255,0.045)', border: '1px solid rgba(16,185,129,0.22)', borderRadius: '13px', padding: '1rem' }}>
                    <div style={{ fontSize: '22px', marginBottom: '7px' }}>{b.ic}</div>
                    <div style={{ fontSize: '13.5px', fontWeight: '700', color: 'white', marginBottom: '4px' }}>{b.t}</div>
                    <div style={{ fontSize: '11.5px', color: 'rgba(255,255,255,0.45)', lineHeight: '1.5' }}>{b.d}</div>
                  </div>
                ))}
              </div>

              <div style={{ fontSize: '13px', fontWeight: '800', color: '#6EE7B7', letterSpacing: '0.04em', lineHeight: '1.6', marginBottom: '1.25rem' }}>
                TUS CLIENTES RECIBEN MÁS BENEFICIOS. TU OFICINA ENTREGA MÁS VALOR.
              </div>

              <p style={{ fontSize: '12.5px', color: 'rgba(255,255,255,0.4)', lineHeight: '1.6', margin: '0 0 1.5rem' }}>
                Labori también incluye un <a href="https://gc-gestion.online/trabajadores" style={{ color: '#6EE7B7', textDecoration: 'none', fontWeight: '600' }}>portal para trabajadores</a>, donde consultan su documentación laboral y liquidaciones.
              </p>

              <button onClick={() => setPaso('registro')} style={{ height: '50px', padding: '0 30px', background: 'linear-gradient(135deg,#10B981,#059669)', color: 'white', border: 'none', borderRadius: '13px', fontSize: '15px', fontWeight: '800', cursor: 'pointer', boxShadow: '0 6px 24px rgba(16,185,129,0.35)' }}>Comenzar 15 días gratis</button>
            </div>

            <div style={{ position: 'relative' }}>
              <div data-marco style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '16px', padding: '7px', border: '1px solid rgba(16,185,129,0.25)', boxShadow: '0 24px 60px rgba(0,0,0,0.45)' }}>
                <img src={CAP + 'portal-clientes.png' + VER} alt="Portal de clientes de Labori" loading="lazy" onError={ocultarSiFalla} style={{ width: '100%', borderRadius: '10px', display: 'block' }} />
                <div style={{ position: 'absolute', top: '-14px', right: isMobile ? '10px' : '-14px', background: 'linear-gradient(135deg,#10B981,#059669)', borderRadius: '11px', padding: '8px 16px', boxShadow: '0 8px 22px rgba(16,185,129,0.45)', fontSize: '14px', fontWeight: '900', color: 'white', letterSpacing: '0.06em' }}>GRATIS</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 · PLANES */}
      <section id="planes" style={{ padding: PAD, background: 'linear-gradient(170deg,#060F1E,#0B1A33 60%,#060F1E)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ maxWidth: '1150px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={eyebrow('rgba(26,86,219,0.16)', '#60A5FA')}>PLANES Y PRECIOS</div>
            <h2 style={h2('white')}>Elige el plan según cuántas empresas administras.</h2>
            <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.55)', margin: 0 }}>Todos los planes incluyen las mismas herramientas. La diferencia está en la cantidad de empresas y en la Cobranza Inteligente.</p>
          </div>

          <div style={{ maxWidth: '760px', margin: '0 auto 2.5rem', background: 'linear-gradient(135deg,rgba(251,191,36,0.16),rgba(245,158,11,0.06))', border: '1px solid rgba(251,191,36,0.35)', borderRadius: '14px', padding: '12px 18px', textAlign: 'center', fontSize: '14px', color: '#FDE68A', lineHeight: '1.55' }}>
            <strong>🎉 Oferta exclusiva por tiempo limitado:</strong> 50% de descuento en tus 3 primeros meses al contratar. Desde el 4° mes pagas el valor normal del plan.
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3,1fr)', gap: '1.25rem', marginBottom: '2.25rem', alignItems: 'stretch' }}>
            {[
              { nombre: 'Plan Profesional', ideal: 'Contadores independientes', precio: '1,5', empresas: 'Hasta 60', sub: 'empresas', destacado: false, extra: [] },
              { nombre: 'Plan Corporativo', ideal: 'Oficinas contables en crecimiento', precio: '2,0', empresas: 'Ilimitadas', sub: 'empresas', destacado: true, extra: [] },
              { nombre: 'Plan Corporativo Plus', ideal: 'Oficinas con cobranza automática', precio: '3,2', empresas: 'Ilimitadas', sub: 'empresas + Cobranza Inteligente', destacado: false, plus: true, extra: ['Cobranza Inteligente incluida', 'Cobro automático por WhatsApp y correo', 'Convenios y links de pago'] },
            ].map(pl => (
              <div key={pl.nombre} style={{
                position: 'relative', display: 'flex', flexDirection: 'column',
                background: pl.destacado ? 'linear-gradient(160deg,rgba(26,86,219,0.18),rgba(255,255,255,0.03))' : pl.plus ? 'linear-gradient(160deg,rgba(245,158,11,0.14),rgba(255,255,255,0.03))' : 'rgba(255,255,255,0.03)',
                border: '1px solid ' + (pl.destacado ? 'rgba(59,130,246,0.55)' : pl.plus ? 'rgba(245,158,11,0.5)' : 'rgba(255,255,255,0.1)'),
                borderRadius: '20px', padding: '2rem 1.6rem',
                boxShadow: pl.destacado ? '0 8px 40px rgba(26,86,219,0.22)' : pl.plus ? '0 8px 40px rgba(245,158,11,0.14)' : 'none',
              }}>
                {(pl.destacado || pl.plus) && (
                  <span style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', background: pl.plus ? 'linear-gradient(135deg,#F59E0B,#D97706)' : 'linear-gradient(135deg,#1A56DB,#0EA5E9)', color: 'white', fontSize: '11px', fontWeight: '800', letterSpacing: '0.5px', padding: '5px 16px', borderRadius: '20px', whiteSpace: 'nowrap' }}>{pl.plus ? 'Más completo' : 'Más elegido'}</span>
                )}
                <div style={{ fontSize: '17px', fontWeight: '800', color: 'white', marginBottom: '4px' }}>{pl.nombre}</div>
                <div style={{ fontSize: '12.5px', color: 'rgba(255,255,255,0.5)', marginBottom: '18px' }}>Ideal para {pl.ideal.toLowerCase()}</div>
                <div style={{ background: 'rgba(0,200,255,0.08)', border: '1px solid rgba(0,200,255,0.25)', borderRadius: '14px', padding: '14px 16px', marginBottom: '18px', textAlign: 'center', minHeight: isMobile ? 0 : '104px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <div style={{ fontSize: '13px', fontWeight: '700', color: 'rgba(255,255,255,0.8)', marginBottom: '4px' }}>Empresas</div>
                  <div style={{ fontSize: '30px', fontWeight: '900', color: '#00c8ff', lineHeight: 1.05 }}>{pl.empresas}</div>
                  {pl.plus && <div style={{ fontSize: '13px', fontWeight: '700', color: '#FBBF24', marginTop: '6px' }}>+ Cobranza Inteligente</div>}
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '4px' }}>
                  <span style={{ fontSize: '42px', fontWeight: '900', color: 'white', letterSpacing: '-2px', lineHeight: 1 }}>{pl.precio}</span>
                  <span style={{ fontSize: '17px', fontWeight: '700', color: 'rgba(255,255,255,0.75)' }}>UF</span>
                </div>
                <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.55)', marginBottom: '18px' }}>+ IVA al mes</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '9px', marginBottom: '22px', flex: 1 }}>
                  {['Gestión de Oficina Contable', 'Sistema de Contabilidad', 'Remuneraciones con emisión masiva', 'Integración SII y AutoBalance', 'Portal gratuito para tus clientes', ...pl.extra].map((f, i) => (
                    <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ color: i >= 5 ? '#FBBF24' : '#4ADE80', fontSize: '14px', fontWeight: '700', flexShrink: 0 }}>{i >= 5 ? '★' : '✓'}</span>
                      <span style={{ fontSize: '13.5px', color: i >= 5 ? '#FDE68A' : 'rgba(255,255,255,0.78)', fontWeight: i >= 5 ? '700' : '400' }}>{f}</span>
                    </div>
                  ))}
                </div>
                <button onClick={() => setPaso('registro')} style={{
                  width: '100%', height: '46px',
                  background: pl.destacado ? 'linear-gradient(135deg,#1A56DB,#0EA5E9)' : pl.plus ? 'linear-gradient(135deg,#F59E0B,#D97706)' : 'rgba(255,255,255,0.08)',
                  border: pl.destacado || pl.plus ? 'none' : '1px solid rgba(255,255,255,0.18)',
                  borderRadius: '12px', color: 'white', fontSize: '14.5px', fontWeight: '700', cursor: 'pointer',
                }}>Comenzar gratis</button>
              </div>
            ))}
          </div>

          {/* COMPLEMENTOS (solo mención) */}
          <div style={{ background: 'linear-gradient(135deg,rgba(167,139,250,0.12),rgba(0,200,255,0.06))', border: '1px solid rgba(167,139,250,0.3)', borderRadius: '18px', padding: isMobile ? '1.4rem' : '1.6rem 2rem', display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: 'center', gap: isMobile ? '1rem' : '1.75rem', textAlign: isMobile ? 'center' : 'left' }}>
            <div style={{ fontSize: '34px' }}>🚀</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '17px', fontWeight: '800', color: 'white', marginBottom: '4px' }}>Lleva Labori a otro nivel con complementos</div>
              <div style={{ fontSize: '13.5px', color: 'rgba(255,255,255,0.6)', lineHeight: '1.6' }}>Cuando lo necesites, suma desde Mi Plan herramientas que hacen tu sistema mucho más potente, como el Asistente Virtual por WhatsApp o la facturación electrónica. Funcionan con cualquier plan.</div>
            </div>
          </div>

          <div style={{ marginTop: '1.75rem', textAlign: 'center' }}>
            <div style={{ color: 'white', fontWeight: '800', fontSize: '16px', marginBottom: '0.9rem' }}>Todos los planes incluyen:</div>
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3,1fr)', gap: '0.8rem', maxWidth: '980px', margin: '0 auto' }}>
              {[['🎁', '15 días de prueba gratis', 'Sin tarjeta de crédito'], ['👥', 'Hasta 3 usuarios editores', 'Trabaja en equipo en la misma cuenta'], ['💳', 'Valores en UF + IVA', 'Cobrados mensualmente en pesos']].map(([i, t, d]) => (
                <div key={t} style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: '14px', padding: '14px 16px', textAlign: 'left' }}>
                  <span style={{ fontSize: '26px' }}>{i}</span>
                  <div><div style={{ color: 'white', fontWeight: '800', fontSize: '15px' }}>{t}</div><div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px' }}>{d}</div></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5 · VIDEO */}
      <section id="video" style={{ padding: PAD, background: '#060F1E' }}>
        <div style={{ maxWidth: '880px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.25rem' }}>
            <div style={eyebrow('rgba(0,200,255,0.1)', '#00c8ff')}>▶ VIDEO EXPLICATIVO</div>
            <h2 style={h2('white')}>Conoce Labori por dentro.</h2>
            <p style={{ fontSize: '15.5px', color: 'rgba(255,255,255,0.55)', margin: '0 auto', lineHeight: '1.7', maxWidth: '580px' }}>
              Descubre cómo funciona la plataforma y las herramientas que pueden transformar la gestión de tu oficina contable.
            </p>
          </div>
          <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, borderRadius: isMobile ? '12px' : '18px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.12)', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
            <iframe
              src="https://www.youtube.com/embed/mihOA_hOiRg"
              title="Conoce Labori"
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
            />
          </div>
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <button onClick={() => setPaso('registro')} style={{ ...btnPrincipal, height: '50px', padding: '0 32px', fontSize: '15px' }}>Probar gratis 15 días</button>
          </div>
        </div>
      </section>

      {/* 7 · FAQ + CTA FINAL */}
      <section id="faq" style={{ padding: PAD, background: '#060F1E' }}>
        <div style={{ maxWidth: '720px', margin: '0 auto' }}>
          <h2 style={{ ...h2('white'), textAlign: 'center', marginBottom: '2rem' }}>Preguntas frecuentes</h2>
          {faq.map(([p, r]) => (
            <details key={p} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '12px', padding: '1.1rem 1.35rem', marginBottom: '0.75rem', border: '1px solid rgba(255,255,255,0.08)', cursor: 'pointer' }}>
              <summary style={{ fontSize: '14.5px', fontWeight: '600', color: 'white', listStyle: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', outline: 'none' }}>{p} <span style={{ color: 'rgba(255,255,255,0.4)', flexShrink: 0 }}>+</span></summary>
              <p style={{ fontSize: '13.5px', color: 'rgba(255,255,255,0.52)', margin: '0.9rem 0 0', lineHeight: '1.7' }}>{r}</p>
            </details>
          ))}
        </div>

        <div style={{ maxWidth: '760px', margin: isMobile ? '3rem auto 0' : '4.5rem auto 0', textAlign: 'center', position: 'relative' }}>
          <h2 style={{ fontSize: 'clamp(26px,4vw,44px)', fontWeight: '900', color: 'white', margin: '0 0 1rem', letterSpacing: '-1px', lineHeight: '1.15' }}>
            Tu oficina contable puede<br />trabajar de otra manera.
          </h2>
          <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.5)', margin: '0 auto 2rem', lineHeight: '1.7', maxWidth: '560px' }}>
            Automatiza procesos, centraliza tus clientes y descubre todo lo que puedes lograr con Labori.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => setPaso('registro')} style={{ ...btnPrincipal, height: '56px', padding: isMobile ? '0 26px' : '0 40px', fontSize: isMobile ? '15.5px' : '17px', borderRadius: '14px' }}>Comenzar mis 15 días gratis</button>
            <a href={WSP_DEMO} target="_blank" rel="noopener noreferrer" style={{ ...btnSecundario, height: '56px', padding: isMobile ? '0 24px' : '0 32px', fontSize: isMobile ? '15px' : '16px', borderRadius: '14px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', boxSizing: 'border-box' }}>Agendar demostración</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: '#030810', padding: '2.5rem 1.5rem', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div style={{ maxWidth: '1150px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', textAlign: isMobile ? 'center' : 'left' }}>
          <div style={{ fontSize: '20px', fontWeight: '900', color: 'white', width: isMobile ? '100%' : 'auto' }}>Labori<span style={{ color: '#00c8ff' }}>X</span></div>
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center', width: isMobile ? '100%' : 'auto' }}>
            <a href="/terminos" style={{ color: 'rgba(255,255,255,0.35)', fontSize: '12.5px', textDecoration: 'none' }}>Términos</a>
            <a href="/privacidad" style={{ color: 'rgba(255,255,255,0.35)', fontSize: '12.5px', textDecoration: 'none' }}>Privacidad</a>
            <a href="https://gc-gestion.online" style={{ color: 'rgba(255,255,255,0.35)', fontSize: '12.5px', textDecoration: 'none' }}>Iniciar sesión</a>
            <a href="mailto:asistencia@soporte-labori.cl" style={{ color: 'rgba(255,255,255,0.35)', fontSize: '12.5px', textDecoration: 'none' }}>Contacto</a>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.18)', fontSize: '11.5px', margin: 0, width: isMobile ? '100%' : 'auto' }}>2026 Labori · Hecho por contadores para contadores · Chile</p>
        </div>
      </footer>

      {/* WHATSAPP COMERCIAL */}
      <a href={WSP_DEMO} target="_blank" rel="noopener noreferrer" aria-label="Escríbenos por WhatsApp" style={{ position: 'fixed', right: isMobile ? '14px' : '22px', bottom: isMobile ? '84px' : '22px', zIndex: 98, width: isMobile ? '50px' : '56px', height: isMobile ? '50px' : '56px', borderRadius: '50%', background: '#25D366', boxShadow: '0 8px 24px rgba(37,211,102,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.1c-.24.68-1.42 1.3-1.95 1.34-.5.05-.97.23-3.27-.68-2.77-1.09-4.52-3.92-4.66-4.1-.14-.18-1.1-1.46-1.1-2.79 0-1.33.7-1.98.95-2.25.24-.27.53-.34.71-.34l.51.01c.16.01.38-.06.6.46.23.54.77 1.87.84 2.01.07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.29-.12.56.16.27.71 1.17 1.52 1.9 1.05.93 1.93 1.22 2.2 1.36.27.14.43.12.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.23.61-.14.25.09 1.58.75 1.85.88.27.14.45.2.52.32.07.11.07.66-.17 1.33z"/></svg>
      </a>

      {/* CTA FIJO MOVIL */}
      {isMobile && (
        <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 99, background: 'rgba(6,15,30,0.96)', backdropFilter: 'blur(16px)', borderTop: '1px solid rgba(255,255,255,0.1)', padding: '10px 14px calc(10px + env(safe-area-inset-bottom))', display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '8px' }}>
          <button onClick={() => irA('planes')} style={{ ...btnSecundario, height: '48px', fontSize: '14px', borderRadius: '12px' }}>Ver planes</button>
          <button onClick={() => setPaso('registro')} style={{ ...btnPrincipal, height: '48px', fontSize: '14.5px', borderRadius: '12px' }}>Probar 15 días gratis</button>
        </div>
      )}
    </div>
  );
}
