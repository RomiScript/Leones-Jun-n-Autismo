import Navbar from './Components/Navbar/navbar';
import Hero from './Components/Hero/Hero';
import Nosotros from './assets/images/viamonte.jpg';
import Actividades from './assets/images/actividades.jpg'
import Carrera from './assets/images/aem.JPG'
import Galeria from './Components/Galeria';
import IgIcon from './assets/images/ig-icon.avif'
import FbIcon from './assets/images/facebook-icon.png'
import Reme1 from './assets/images/reme1.jpeg';
import Reme2 from './assets/images/reme2.jpeg';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <div>
        <Navbar />

        <Routes>

          <Route path="/" element={
            <>
              <section id="inicio">
                <Hero />
              </section>

              <section id="musculosa" className="section">
                <div className="section-inner">
                  <h2 className="section-title">Nuestra musculosa oficial</h2>
                  <p className="section-text">
                    Te presentamos nuestra musculosa exclusiva de la segunda edición de "Autismo en Movimiento", disponible con la inscripción premium. También la podés adquirir cuando quieras, es una excelente manera de apoyar nuestra misión.
                    El costo es de $20.000 y el 100% de lo recaudado se destina a financiar nuestros proyectos y actividades. Contactanos a través de nuestras redes sociales o por email para obtener más información sobre cómo adquirirla. ¡Gracias por tu apoyo!
                  </p>
                  <div className="us-images-container">
                    <img className="section-img" src={Reme1} alt="Musculosa oficial, frente" />
                    <img className="section-img" src={Reme2} alt="Musculosa oficial, espalda" />
                  </div>
                </div>
              </section>

              <section id="nosotros" className="section section-alt">
                <div className="section-inner">
                  <h2 className="section-title">Nosotros</h2>
                  <p className="section-text">
                    Somos un club especializado en autismo, parte de Lions International, la organización de ayuda más grande del mundo. Acercamos nuestro mensaje a la sociedad, soñamos con una sociedad accesible.
                  </p>
                  <img className="section-img" src={Nosotros} alt="" />
                </div>
              </section>

              <section id="actividades" className="section">
                <div className="section-inner">
                  <h2 className="section-title">Actividades</h2>
                  <p className="section-text">
                    Organizamos eventos, talleres y charlas para promover la conciencia y el apoyo en la comunidad. Podés contactarnos para recibir una charla en tu ciudad, institución o empresa. Nuestros aportes, experiencias y servicio son 100% gratuitos.
                  </p>
                  <img className="section-img" src={Actividades} alt="" />
                </div>
              </section>

              <section id="proyectos" className="section section-alt">
                <div className="section-inner">
                  <h2 className="section-title">Proyectos</h2>
                  <p className="section-text">
                    Actualmente impulsamos "Autismo en Movimiento", una carrera inclusiva que en su primera edición reunió a más de 1200 personas corriendo, caminando, apoyando un evento que quedó para siempre en el corazón de Junín. Cada 2 de abril repetiremos esta experiencia única.
                  </p>
                  <div className="section-actions">
                    <a
                      className="btn-2"
                      target="_blank"
                      href="https://photos.app.goo.gl/C33xSPdHHhiVVJTF9"
                      rel="noopener noreferrer"
                    >
                      Ver fotos de la primera edición
                    </a>
                  </div>
                  <img src={Carrera} alt="" className="section-img" />
                </div>
              </section>

              <footer id="contacto" className="footer">
                <div className="footer-inner">
                  <h2 className="footer-title">¡Contactanos, nos encantaría saber de vos!</h2>
                  <ul className="footer-list">
                    <li>
                      <a className="footer-link" href="mailto:juninautismo@gmail.com">
                        <span className="footer-icon" aria-hidden="true">📧</span>
                        juninautismo@gmail.com
                      </a>
                    </li>
                    <li>
                      <a className="footer-link" href="https://www.instagram.com/leonesjuninautismo/?hl=en" target="_blank" rel="noopener noreferrer">
                        <img className="footer-icon" src={IgIcon} alt="" />
                        @leonesjuninautismo
                      </a>
                    </li>
                    <li>
                      <a className="footer-link" href="https://www.facebook.com/p/Club-de-Leones-Jun%C3%ADn-Autismo-61573146022450/" target="_blank" rel="noopener noreferrer">
                        <img className="footer-icon" src={FbIcon} alt="" />
                        Club de Leones Junín Autismo
                      </a>
                    </li>
                  </ul>
                </div>
              </footer>
            </>
          } />

          <Route path="/galeria" element={<Galeria />} />

        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;