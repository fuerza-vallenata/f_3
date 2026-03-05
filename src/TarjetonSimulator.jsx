import React, { useState } from 'react';
// Importa aquí tu archivo de estilos, por ejemplo:
// import './styles.css';

const TarjetonSimulator = () => {
  // 1. DEFINICIÓN DE ESTADOS (STATE)
  // Aquí guardamos si el logo y el número han sido marcados (true o false)
  const [logoMarked, setLogoMarked] = useState(false);
  const [numMarked, setNumMarked] = useState(false);
  
  // Controlamos el nivel de zoom de la tarjeta
  const zoomSteps = [1, 2, 4];
  const [zoomIdx, setZoomIdx] = useState(0);

  // 2. FUNCIONES CONTROLADORAS (HANDLERS)
  const handleZoom = () => {
    // Avanza al siguiente nivel de zoom y vuelve al inicio si llega al límite
    setZoomIdx((prevIdx) => (prevIdx + 1) % zoomSteps.length);
  };

  const toggleLogo = () => {
    setLogoMarked(!logoMarked);
    // Agregamos vibración para móviles si el navegador lo soporta
    if (!logoMarked && navigator.vibrate) navigator.vibrate(25);
  };

  const toggleNum = () => {
    setNumMarked(!numMarked);
    if (!numMarked && navigator.vibrate) navigator.vibrate(25);
  };

  const handleShare = () => {
    const data = {
      title: '#AlejoVergel · Frente Amplio Unitario #5',
      text: 'Aprende cómo votar por Alejo Vergel al Senado. Frente Amplio Unitario #5. ¡Practica antes del 8 de marzo!',
      url: window.location.href,
    };
    
    // Si el navegador soporta compartir nativamente, lo usa. Si no, abre WhatsApp.
    if (navigator.share) {
      navigator.share(data).catch(() => {});
    } else {
      window.open(`https://wa.me/?text=${encodeURIComponent(data.text + ' ' + data.url)}`, '_blank');
    }
  };

  // 3. FUNCIONES AUXILIARES
  // Esta función crea dinámicamente las casillas del 1 al 100 para ahorrar código
  const renderNumbers = (isFau = false) => {
    let numbers = [];
    for (let i = 1; i <= 100; i++) {
      // Si estamos en la casilla especial de FAU y es el número 5, lo renderizamos diferente
      if (isFau && i === 5) {
        numbers.push(
          <div className="n5-wrap" key={i}>
            {!numMarked && (
              <div className="arrow-hint arrow-hint--num">
                <span>#5 ↓</span>
              </div>
            )}
            <button 
              className={`n n--five ${numMarked ? 'marked' : ''}`} 
              type="button" 
              onClick={toggleNum}
            >
              <span className="n-val">5</span>
              <span className="xm xm--num">✕</span>
            </button>
          </div>
        );
      } else {
        numbers.push(
          <div className="n" key={i}>
            <span className="n-val">{i}</span>
          </div>
        );
      }
    }
    return numbers;
  };

  // 4. VARIABLES DERIVADAS
  const isDone = logoMarked && numMarked;
  const currentZoom = zoomSteps[zoomIdx];

  // 5. RENDERIZADO DEL COMPONENTE (JSX)
  return (
    <div>
      {/* BARRA SUPERIOR */}
      <div className={`topbar ${isDone ? 'done' : ''}`}>
        <img src="/logo.avif" className="topbar__logo" alt="Alejo Vergel · Frente Amplio #5" />
        <p className="topbar__msg">
          {isDone ? (
            <>✓ <strong>¡Así se vota por Alejo Vergel!</strong> Frente Amplio #5</>
          ) : (
            <>Marca el logo <strong>✕</strong> y el número <strong>5 ✕</strong></>
          )}
        </p>
        <button className={`topbar__zoom ${currentZoom > 1 ? 'active' : ''}`} onClick={handleZoom} type="button">
          <span className="zoom-level">{currentZoom}×</span>
          {/* Iconos de lupa (puedes ajustar el SVG según tu necesidad) */}
          <span style={{ marginLeft: '4px' }}>🔍</span>
        </button>
      </div>

      {/* ÁREA DESLIZABLE Y TARJETÓN */}
      <div className="main-scroll">
        <div 
          className="tarjeton-wrap" 
          style={{ transform: `scale(${currentZoom})`, transition: 'transform 0.25s ease', transformOrigin: 'top center' }}
        >
          <div className="tarjeton">
            <div className="tj-head">
              <p className="tj-title">VOTO PARA SENADO DE LA REPÚBLICA</p>
              <p className="tj-sub">CIRCUNSCRIPCIÓN NACIONAL</p>
              <p className="tj-sub">8 MARZO DE 2026</p>
              <p className="tj-warn">MARCAR MÁS DE UNA LISTA ANULA EL VOTO</p>
            </div>

            <div className="tj-grid">
              
              {/* Ejemplo de un partido genérico */}
              <div className="cell">
                <div className="cell-inner">
                  <div className="cell-left">
                    <span className="cell-name">PARTIDO DE LA U</span>
                    <span className="cell-label">PREFERENTE</span>
                  </div>
                  <div className="cell-nums">
                    {renderNumbers()}
                  </div>
                </div>
              </div>

              {/* CASILLA OBJETIVO: FRENTE AMPLIO UNITARIO */}
              <div className="cell cell--fau" id="fauCell">
                <div className="cell-inner">
                  <div className="cell-left">
                    <span className="cell-name">FRENTE AMPLIO UNITARIO</span>
                    <div className="logo-wrap">
                      {!logoMarked && (
                        <div className="arrow-hint">
                          <span>Marca aquí ↓</span>
                        </div>
                      )}
                      <button 
                        className={`cell-logo cell-logo--btn ${logoMarked ? 'marked' : ''}`} 
                        type="button" 
                        onClick={toggleLogo}
                      >
                        <img src="/logos/frente-amplio.png" alt="FRENTE AMPLIO UNITARIO" />
                        <div className="xm xm--logo">✕</div>
                      </button>
                    </div>
                    <span className="cell-label">PREFERENTE</span>
                  </div>
                  <div className="cell-nums">
                    {renderNumbers(true)}
                  </div>
                </div>
              </div>
              
              {/* Casilla de Voto en Blanco */}
              <div className="cell cell--blank">
                <span className="blank-label">VOTO EN<br/>BLANCO</span>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* BARRA INFERIOR (COMPARTIR) */}
      <div className="bottom-bar">
        <button className="cta cta--share" onClick={handleShare} type="button">
          Compartir 📢
        </button>
      </div>
    </div>
  );
};

export default TarjetonSimulator;