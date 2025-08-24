import React, { useContext, useState } from 'react';
import './Main.css';
import { assets } from '../../assets/assets';
import { Context } from '../../context/Context';

const Main = () => {
  const { onSent, recentPrompt, showResult, loading, resultData, setInput, input } =
    useContext(Context);

  return (
    <div className="main">
      <div className="nav">
        <p>Gemini.AI</p>
        <img src={assets.user_icon} alt="" />
      </div>
      <div className="main-container">
        {showResult ? (
          <div className="result">
            <div className="result-title">
              <img src={assets.user_icon} alt="" />
              <p>{recentPrompt}</p>
            </div>
            <div className="result-data">
              <img src={assets.gemini_icon} alt="" />
              {loading ? (
                <div className="loader">
                  <hr className="animated-bg" />
                  <hr className="animated-bg" />
                  <hr className="animated-bg" />
                </div>
              ) : (
                <p dangerouslySetInnerHTML={{ __html: resultData }}></p>
              )}
            </div>
          </div>
        ) : (
          <>
            <div className="greet">
              <p>
                <span>Hola, Dev.</span>
              </p>
              <p>¿En qué puedo ayudarte hoy?</p>
            </div>
            <div className="cards">
              <div className="card">
                <p>Sugiereme lugares hermosos para ver en un próximo viaje por carretera.</p>
                <img src={assets.compass_icon} alt="" />
              </div>
              <div className="card">
                <p>Haz un breve resumen sobre este concepto: planificación urbana.</p>
                <img src={assets.bulb_icon} alt="" />
              </div>
              <div className="card">
                <p>
                  Haz una lluvia de ideas de actividades para fortalecer al equipo en nuestro retiro
                  de trabajo.
                </p>
                <img src={assets.message_icon} alt="" />
              </div>
              <div className="card">
                <p>Mejora la legibilidad del siguiente código.</p>
                <img src={assets.code_icon} alt="" />
              </div>
            </div>
          </>
        )}

        <div className="main-bottom">
          <div className="search-box">
            <input
              onChange={(e) => setInput(e.target.value)}
              value={input}
              type="text"
              placeholder="Ingresa una instrucción aquí..."
            />
            <div>
              <img src={assets.gallery_icon} width={30} alt="" />
              <img src={assets.mic_icon} width={30} alt="" />
              {input ? (
                <img onClick={() => onSent()} src={assets.send_icon} width={30} alt="" />
              ) : null}
            </div>
          </div>
          <p className="bottom-info">
            Gemini.AI puede mostrar información inexacta, incluso sobre personas; verifica sus
            respuestas. Tu privacidad y las apps de Gemini.AI.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Main;
