"use client";

import { useState } from "react";
import { FIRMA, PLANES } from "@/contenido/sitio";
import ui from "./ui.module.css";
import css from "./Planes.module.css";

const pesos = (n: number) => "$" + n.toLocaleString("es-MX");

type Columna = (typeof PLANES.columnas)[number];

/** Un plan con su propio interruptor para sumar llamadas con voz. */
function Plan({ c }: { c: Columna }) {
  const [voz, setVoz] = useState(false);
  const total = voz ? c.precio + c.voz.precio : c.precio;

  return (
    <li className={css.plan} data-elegido={c.elegido ? "1" : "0"} data-voz={voz ? "1" : "0"}>
      <div className={css.planCabeza}>
        <h3 className={css.nombre}>{c.nombre}</h3>
        {c.elegido && <span className={css.sello}>Recomendado</span>}
      </div>
      <p className={css.descripcion}>{c.descripcion}</p>

      <p className={css.precio}>
        <span className={css.monto}>{pesos(total)}</span>
        <span className={css.periodo}>MXN al mes + IVA</span>
      </p>
      <p className={css.desglose} aria-live="polite">
        {voz ? `Plataforma ${pesos(c.precio)} + llamadas con voz ${pesos(c.voz.precio)}` : " "}
      </p>

      <p className={css.incluyeTitulo}>Incluye en su plataforma</p>
      <ul className={css.incluye}>
        {voz && (
          <li className={css.item} data-voz="1">
            <i aria-hidden="true" />
            <div>
              <b>Llamadas con voz de inteligencia artificial</b>
              <span>Contesta su teléfono a cualquier hora. {c.voz.minutos} minutos al mes.</span>
            </div>
          </li>
        )}
        {c.incluye.map((x) => (
          <li key={x.titulo} className={css.item}>
            <i aria-hidden="true" />
            <div>
              <b>{x.titulo}</b>
              <span>{x.texto}</span>
            </div>
          </li>
        ))}
        {c.bloqueado.map((t) => (
          <li key={t} className={css.item} data-bloqueado="1">
            <i aria-hidden="true" />
            <div>
              <b>{t}</b>
              <span>Desde Negocio</span>
            </div>
          </li>
        ))}
      </ul>

      <p className={css.uso}>{c.uso}</p>

      <button
        type="button"
        role="switch"
        aria-checked={voz}
        className={css.voz}
        onClick={() => setVoz((v) => !v)}
      >
        <span className={css.vozTexto}>
          <b>Agregar llamadas con voz</b>
          <small>
            +{pesos(c.voz.precio)} al mes · {c.voz.minutos} minutos
          </small>
        </span>
        <span className={css.pista} aria-hidden="true" />
      </button>

      <a href="#contacto" className={c.elegido ? css.botonClaro : ui.botonSecundario}>
        Agendar demostración
      </a>
    </li>
  );
}

/** Precios: Dimia como plataforma; la voz se suma en cada plan con su interruptor. */
export function Planes() {
  return (
    <section id="precios" className={ui.seccion}>
      <div className={ui.contenedor}>
        <div className={ui.encabezado}>
          <p className={ui.rotulo}>{PLANES.rotulo}</p>
          <h2 className={ui.titulo}>{PLANES.titular}</h2>
          <p className={ui.entrada}>{PLANES.entrada}</p>
          <ul className={css.modulos}>
            {PLANES.modulos.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>

        <ol className={css.planes}>
          {PLANES.columnas.map((c) => (
            <Plan key={c.nombre} c={c} />
          ))}
        </ol>

        <p className={css.prueba}>
          ¿Quiere escuchar cómo contesta la voz? <a href={FIRMA.telefonoHref}>Llame al {FIRMA.telefono}</a>
        </p>

        <ul className={css.condiciones}>
          {PLANES.condiciones.map((cond) => (
            <li key={cond}>{cond}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
