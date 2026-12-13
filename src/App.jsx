import Navbar from './Components/Navbar/navbar';
import Galeria from './Components/Galeria';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';

import FotoCarrera from './assets/images/aem.JPG';
import FotoAerea from './assets/images/hero.JPG';
import FotoCharla from './assets/images/actividades.jpg';
import FotoGrupo from './assets/images/nosotros-grupo.jpg';
import Reme1 from './assets/images/reme1.jpeg';
import Reme2 from './assets/images/reme2.jpeg';
import Logo from './assets/images/logo.png';
import LogoLions from './assets/images/logo1.png';
import InfinitoColor from './assets/images/infinito-color.png';

const SOCIOS = 'https://socios.leonesjuninautismo.org';
const EMAIL = 'juninautismo@gmail.com';
const FOTOS_1RA = 'https://photos.app.goo.gl/C33xSPdHHhiVVJTF9';
const INSTAGRAM = 'https://www.instagram.com/leonesjuninautismo/';
const FACEBOOK = 'https://www.facebook.com/p/Club-de-Leones-Jun%C3%ADn-Autismo-61573146022450/';

/* Íconos de trazo simple (mismo estilo en toda la página) */
const ico = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
const IconoEscudo = () => <svg {...ico}><path d="M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6z" /><path d="M9 12l2 2 4-4" /></svg>;
const IconoCorazon = () => <svg {...ico}><path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 00-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 000-7.8z" /></svg>;
const IconoLugar = () => <svg {...ico}><path d="M12 21s-7-5.5-7-11a7 7 0 0114 0c0 5.5-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>;
const IconoCharla = () => <svg {...ico}><path d="M21 12a8 8 0 01-11.5 7.2L4 20l1-4.6A8 8 0 1121 12z" /></svg>;
const IconoCalendario = () => <svg {...ico}><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M8 3v4M16 3v4M3 10h18" /></svg>;
const IconoMail = () => <svg {...ico}><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M3 7l9 6 9-6" /></svg>;
const IconoInstagram = () => <svg {...ico}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>;
const IconoFacebook = () => <svg {...ico}><path d="M15 3h-2a4 4 0 00-4 4v3H7v4h2v7h4v-7h3l1-4h-4V7a1 1 0 011-1h2z" /></svg>;

/* Trazo del infinito en el espectro pastel */
const InfinitoPastel = ({ className, grosor = 16 }) => (
  <svg className={className} viewBox="0 0 400 200" aria-hidden="true">
    <defs>
      <linearGradient id="espectro" x1="0" x2="1">
        <stop offset="0" stopColor="#F2A598" />
        <stop offset=".25" stopColor="#F5DC8E" />
        <stop offset=".5" stopColor="#A9C6A2" />
        <stop offset=".75" stopColor="#A7CDE8" />
        <stop offset="1" stopColor="#C6B6E2" />
      </linearGradient>
    </defs>
    <path d="M200 100C160 40 60 30 50 100s110 60 150 0 110-70 150 0-110 60-150 0z" fill="none" stroke="url(#espectro)" strokeWidth={grosor} strokeLinecap="round" />
  </svg>
);

const irA = (id) => (e) => {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

function Inicio() {
  return (
    <>
      <header id="inicio" className="band" style={{ paddingTop: 'clamp(32px,5vw,72px)' }}>
        <div className="wrap hero">
          <div>
            <p className="lema"><i></i>El servicio nos une, la inclusión nos mueve</p>
            <h1>Una ciudad donde <span className="ul">todas las personas</span> tengan su lugar</h1>
            <p className="lead">Somos un grupo de vecinos y vecinas de Junín que trabaja para que la sociedad sea más accesible para las personas autistas y sus familias. Damos charlas, organizamos encuentros y lo hacemos todo de forma gratuita.</p>
            <div className="ctas">
              <a className="btn main" href="#contacto" onClick={irA('contacto')}>Pedí una charla gratuita</a>
              <a className="btn soft" href="#carrera" onClick={irA('carrera')}>Conocé Autismo en Movimiento</a>
            </div>
          </div>
          <div className="photo">
            <InfinitoPastel className="inf" />
            <div className="frame"><img src={FotoCarrera} alt="Integrantes del club abrazados en la carrera Autismo en Movimiento" /></div>
            <div className="stat"><b>+1200</b><span>personas en la primera carrera</span></div>
          </div>
        </div>
      </header>

      <section className="trust" aria-label="Respaldo">
        <div className="wrap">
          <img src={LogoLions} alt="Lions Clubs International" />
          <ul>
            <li><IconoEscudo />Parte de la red de servicio más grande del mundo</li>
            <li><IconoCorazon />Todo lo que hacemos es gratuito</li>
            <li><IconoLugar />Desde Junín, Buenos Aires</li>
          </ul>
        </div>
      </section>

      <section id="hacemos" className="band">
        <div className="wrap">
          <div className="head">
            <div>
              <span className="tag t-com">Lo que hacemos</span>
              <h2 style={{ marginTop: 14 }}>Llevamos el autismo a la conversación de todos</h2>
            </div>
            <p className="lead">Tres maneras de trabajar por una comunidad que entienda, incluya y acompañe.</p>
          </div>
          <div className="cards">
            <article className="card">
              <div className="img"><img src={FotoCharla} alt="Charla del club frente a un auditorio" loading="lazy" /></div>
              <div className="body">
                <span className="tag t-sens"><IconoCharla />Sensibilización</span>
                <h3>Charlas en tu escuela, institución o empresa</h3>
                <p>Vamos a donde nos llamen para hablar de autismo con información clara y desde los derechos de las personas. Sin costo.</p>
                <a className="more" href="#contacto" onClick={irA('contacto')}>Pedí una charla →</a>
              </div>
            </article>
            <article className="card">
              <div className="img"><img src={FotoAerea} alt="Vista aérea de la multitud en Autismo en Movimiento" loading="lazy" /></div>
              <div className="body">
                <span className="tag t-ev"><IconoCalendario />Eventos</span>
                <h3>Autismo en Movimiento, cada 2 de abril</h3>
                <p>Una carrera inclusiva para correr, caminar o acompañar. Un día en que Junín entero se suma a la causa.</p>
                <a className="more" href="#carrera" onClick={irA('carrera')}>Ver la carrera →</a>
              </div>
            </article>
            <article className="card">
              <div className="img" style={{ background: '#E9F2F9' }}><img src={Reme1} alt="Musculosa oficial del club" loading="lazy" style={{ objectFit: 'contain', paddingTop: 12 }} /></div>
              <div className="body">
                <span className="tag t-apo"><IconoCorazon />Apoyo</span>
                <h3>Sumate con la musculosa oficial</h3>
                <p>Todo lo que se recauda va a financiar nuestros proyectos y actividades.</p>
                <a className="more" href="#apoyar" onClick={irA('apoyar')}>Cómo conseguirla →</a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="carrera" className="aem">
        <div className="bg"><img src={FotoAerea} alt="" loading="lazy" /></div>
        <div className="in">
          <div className="wrap">
            <span className="tag"><IconoCalendario />Nuestro proyecto principal</span>
            <h2>Cada 2 de abril, Junín se mueve por la inclusión</h2>
            <p className="lead">Autismo en Movimiento es una carrera inclusiva: se puede correr, caminar o venir a alentar. En su primera edición fue un evento que quedó para siempre en el corazón de la ciudad.</p>
            <div className="nums">
              <div className="num"><b>+1200</b><span>personas en la primera edición</span></div>
              <div className="num"><b>2 de abril</b><span>todos los años</span></div>
              <div className="num"><b>2</b><span>ediciones realizadas</span></div>
            </div>
            <div className="ctas">
              <Link className="btn light" to="/galeria">Galería de la segunda edición</Link>
              <a className="btn ghost" href={FOTOS_1RA} target="_blank" rel="noopener noreferrer">Fotos de la primera edición</a>
            </div>
          </div>
        </div>
        <div className="spec"></div>
      </section>

      <section id="apoyar" className="band apoyo">
        <div className="wrap split">
          <div className="shirts">
            <img src={Reme1} alt="Musculosa oficial, frente" loading="lazy" />
            <img src={Reme2} alt="Musculosa oficial, espalda" loading="lazy" />
          </div>
          <div>
            <span className="tag t-apo">Apoyá al club</span>
            <h2>Llevá el infinito puesto</h2>
            <p className="lead">La musculosa oficial de la segunda edición de Autismo en Movimiento viene con la inscripción premium, y también la podés comprar cuando quieras.</p>
            <div className="price"><b>$30.000</b><span>el 100% va a nuestros proyectos</span></div>
            <ul className="check">
              <li>Financiás charlas y actividades gratuitas</li>
              <li>Ayudás a que la carrera siga creciendo</li>
              <li>Mostrás que la inclusión también se lleva puesta</li>
            </ul>
            <a className="btn main" href="#contacto" onClick={irA('contacto')}>Quiero la mía</a>
          </div>
        </div>
      </section>

      <section id="nosotros" className="band about">
        <div className="wrap split">
          <div className="ph"><img src={FotoGrupo} alt="Socios y socias del club con la remera de Autismo en Movimiento" loading="lazy" /></div>
          <div>
            <span className="tag t-com">Nosotros</span>
            <h2>Somos vecinos y vecinas que soñamos con una sociedad accesible</h2>
            <p className="lead">Somos un club especializado en autismo y formamos parte de Lions International, la organización de servicio más grande del mundo.</p>
            <p className="lead">Acercamos nuestro mensaje a la sociedad con información, encuentros y presencia en la comunidad. Nuestros aportes, experiencias y servicio son siempre gratuitos.</p>
            <div className="seal">
              <div className="dot"><img src={Logo} alt="" /></div>
              <p><b>Club de Leones Junín - Autismo.</b> Club especializado en autismo de Lions Clubs International.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="wrap box">
          <img className="inf" src={InfinitoColor} alt="" />
          <div>
            <h2>¿Querés una charla en tu institución?</h2>
            <p className="lead">Escribinos y coordinamos. Vamos a tu ciudad, institución o empresa, sin costo.</p>
          </div>
          <div className="ctas"><a className="btn main" href={`mailto:${EMAIL}`}>Escribinos</a></div>
        </div>
      </section>

      <section className="motto" aria-label="Nuestro lema">
        <img className="inf-logo" src={InfinitoColor} alt="Símbolo del infinito de la neurodiversidad" />
        <p>El servicio nos une,<br />la inclusión nos mueve.</p>
        <span>Nuestro lema</span>
      </section>
    </>
  );
}

function Pie() {
  return (
    <footer id="contacto">
      <div className="wrap">
        <div className="spec"></div>
        <div className="grid">
          <div>
            <h2>¡Contactanos, nos encantaría saber de vos!</h2>
            <p>Respondemos por mail y por redes. Si sos socio o socia, entrás al sistema del club desde acá.</p>
            <p style={{ marginTop: 22 }}><a className="btn light" href={SOCIOS}>Ingreso socios</a></p>
          </div>
          <div>
            <h3>Escribinos</h3>
            <ul>
              <li><a href={`mailto:${EMAIL}`}><IconoMail />{EMAIL}</a></li>
            </ul>
          </div>
          <div>
            <h3>Seguinos</h3>
            <ul>
              <li><a href={INSTAGRAM} target="_blank" rel="noopener noreferrer"><IconoInstagram />@leonesjuninautismo</a></li>
              <li><a href={FACEBOOK} target="_blank" rel="noopener noreferrer"><IconoFacebook />Club de Leones Junín Autismo</a></li>
            </ul>
          </div>
        </div>
        <div className="bottom">
          <img src={LogoLions} alt="Lions Clubs International" />
          <span>Club de Leones Junín - Autismo · Junín, Buenos Aires</span>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/galeria" element={<Galeria />} />
        </Routes>
      </main>
      <Pie />
    </BrowserRouter>
  );
}

export default App;
