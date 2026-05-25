/* ═══════════════════════════════════════════════
   SIMULADORES MATEMÁTICOS — scripts.js
   ═══════════════════════════════════════════════ */

/* ──────────────────────────────────────────────
   UTILIDADES DOM
   ────────────────────────────────────────────── */

/**
 * Muestra un error en el contenedor de resultado indicado.
 * @param {string} idContenedor - ID del div de resultado
 * @param {string} mensaje      - Texto del mensaje de error
 */
function mostrarError(idContenedor, mensaje) {
  const caja = document.getElementById(idContenedor);
  caja.className = "result result--error";
  caja.innerHTML = `
    <div class="result__error">
      <div class="result__error-icon">⚠️</div>
      <p class="result__error-msg">${mensaje}</p>
    </div>
  `;
}

/**
 * Restablece el estado vacío del contenedor de resultado.
 * @param {string} idContenedor - ID del div de resultado
 */
function resetResultado(idContenedor) {
  const caja = document.getElementById(idContenedor);
  caja.className = "result";
  caja.innerHTML = `<p class="result__empty">El resultado aparecerá aquí tras el cálculo</p>`;
}


/* ══════════════════════════════════════════════
   EJERCICIO 1 — TRANSFERENCIA DE CALOR
   Fórmula: T = Ts + (T0 - Ts) * e^(-k * t)
   ══════════════════════════════════════════════ */

function calcularCalor() {

  /* --- 1. Captura de datos con document.getElementById --- */
  const valorT0 = document.getElementById("T0").value;
  const valorTs = document.getElementById("Ts").value;
  const valorK  = document.getElementById("k").value;
  const valorT  = document.getElementById("t").value;

  /* --- 2. Validación: campos vacíos --- */
  if (valorT0 === "" || valorTs === "" || valorK === "" || valorT === "") {
    mostrarError("result-calor", "Por favor, completa todos los campos antes de calcular.");
    return;
  }

  /* --- 3. Conversión a número --- */
  const T0 = parseFloat(valorT0);
  const Ts = parseFloat(valorTs);
  const k  = parseFloat(valorK);
  const t  = parseFloat(valorT);

  /* --- 4. Validaciones de rango y coherencia --- */
  if (isNaN(T0) || isNaN(Ts) || isNaN(k) || isNaN(t)) {
    mostrarError("result-calor", "Todos los valores deben ser números válidos.");
    return;
  }
  if (k < 0) {
    mostrarError("result-calor", "La constante k debe ser un número positivo (k ≥ 0).");
    return;
  }
  if (t < 0) {
    mostrarError("result-calor", "El tiempo t no puede ser un valor negativo.");
    return;
  }

  /* --- 5. CÁLCULO PRINCIPAL ---
     T = Ts + (T0 - Ts) * e^(-k * t)
     Redondeado al entero más cercano con Math.round()  */
  const exponente    = -k * t;
  const factorExp    = Math.exp(exponente);           // e^(-k*t)
  const sinRedondeo  = Ts + (T0 - Ts) * factorExp;   // resultado exacto
  const T            = Math.round(sinRedondeo);        // entero más cercano

  /* --- 6. Renderizado del resultado en el DOM --- */
  const caja = document.getElementById("result-calor");
  caja.className = "result result--show";
  caja.innerHTML = `
    <div class="result__content">
      <span class="result__tag">Temperatura Final</span>
      <p class="result__value">${T} °F</p>
      <p class="result__unit">Redondeado al entero más cercano</p>
      <div class="result__detail">
        <strong>Desarrollo:</strong><br />
        e<sup>${exponente.toFixed(4)}</sup> &asymp; ${factorExp.toFixed(6)}<br />
        T (exacto) &asymp; ${sinRedondeo.toFixed(4)} °F<br />
        T (redondeado) = <strong>${T} °F</strong>
      </div>
    </div>
  `;
}


/* ══════════════════════════════════════════════
   EJERCICIO 2 — COMBINACIONES
   Fórmula: C(n, r) = n! / (r! * (n - r)!)
   Total    = C(n1, r1) × C(n2, r2)
   ══════════════════════════════════════════════ */

/**
 * Calcula el factorial de un entero no negativo
 * de forma ITERATIVA, sin librerías externas.
 * @param {number} num - Entero ≥ 0
 * @returns {number}   - Factorial de num
 */
function factorial(num) {
  if (num < 0)           return NaN;  // no definido para negativos
  if (num === 0 || num === 1) return 1;

  let resultado = 1;
  for (let i = 2; i <= num; i++) {
    resultado *= i;
  }
  return resultado;
}

/**
 * Calcula las combinaciones C(n, r) = n! / (r! * (n-r)!)
 * @param {number} n - Total de objetos
 * @param {number} r - Objetos elegidos
 * @returns {number}
 */
function combinacion(n, r) {
  if (r > n)             return NaN;  // imposible elegir más de los disponibles
  if (r === 0 || r === n) return 1;
  return factorial(n) / (factorial(r) * factorial(n - r));
}

/**
 * Formatea un número con separadores de miles para legibilidad.
 * @param {number} num
 * @returns {string}
 */
function formatearNumero(num) {
  if (!Number.isFinite(num)) return "Error";
  return num.toLocaleString("es-BO");
}


function calcularCombinaciones() {

  /* --- 1. Captura de datos con document.getElementById --- */
  const valorN1 = document.getElementById("n1").value;
  const valorR1 = document.getElementById("r1").value;
  const valorN2 = document.getElementById("n2").value;
  const valorR2 = document.getElementById("r2").value;

  /* --- 2. Validación: campos vacíos --- */
  if (valorN1 === "" || valorR1 === "" || valorN2 === "" || valorR2 === "") {
    mostrarError("result-combo", "Por favor, completa todos los campos antes de calcular.");
    return;
  }

  /* --- 3. Conversión a enteros --- */
  const n1 = parseInt(valorN1, 10);
  const r1 = parseInt(valorR1, 10);
  const n2 = parseInt(valorN2, 10);
  const r2 = parseInt(valorR2, 10);

  /* --- 4. Validaciones de rango y compatibilidad --- */
  if (isNaN(n1) || isNaN(r1) || isNaN(n2) || isNaN(r2)) {
    mostrarError("result-combo", "Todos los valores deben ser números enteros válidos.");
    return;
  }
  if (n1 < 0 || r1 < 0 || n2 < 0 || r2 < 0) {
    mostrarError("result-combo", "Los valores no pueden ser negativos.");
    return;
  }
  if (r1 > n1) {
    mostrarError("result-combo", `Grupo 1: r₁ (${r1}) no puede ser mayor que n₁ (${n1}).`);
    return;
  }
  if (r2 > n2) {
    mostrarError("result-combo", `Grupo 2: r₂ (${r2}) no puede ser mayor que n₂ (${n2}).`);
    return;
  }

  /* --- 5. CÁLCULO PRINCIPAL ---
     C1 = C(n1, r1)   →   combinaciones del Grupo 1
     C2 = C(n2, r2)   →   combinaciones del Grupo 2
     Total = C1 × C2                                  */
  const C1    = combinacion(n1, r1);
  const C2    = combinacion(n2, r2);
  const total = C1 * C2;

  /* --- 6. Renderizado del resultado en el DOM --- */
  const caja = document.getElementById("result-combo");
  caja.className = "result result--show";
  caja.innerHTML = `
    <div class="result__content">
      <span class="result__tag">Total de Combinaciones</span>
      <p class="result__value">${formatearNumero(total)}</p>
      <p class="result__unit">combinaciones únicas posibles</p>
      <div class="result__detail">
        <strong>Desarrollo:</strong><br />
        C(${n1}, ${r1}) = ${formatearNumero(C1)}<br />
        C(${n2}, ${r2}) = ${formatearNumero(C2)}<br />
        Total = ${formatearNumero(C1)} &times; ${formatearNumero(C2)} = <strong>${formatearNumero(total)}</strong>
      </div>
    </div>
  `;
}
