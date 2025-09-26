"use client";

import { useState } from "react";

export default function Home() {
  const [jsonInput, setJsonInput] = useState("");

  function descargarTxtDesdeJson(jsonArray, nombreArchivo = "layout_mixto.txt") {
  if (typeof window === "undefined") return;

  let contenido = "";

  jsonArray.forEach((item) => {
    if (item.cta_bbva && item.cta_bbva.trim() !== "") {
      // === Registro mismo banco ===
      const clavePago = "PTC"; // Pago mismo banco

      const ctaBeneficiario = item.cta_bbva.padStart(18, "0"); // cuenta abono
      const ctaOrdenante = item.cta_unex.padStart(18, "0");   // cuenta cargo
      const divisa = (item.divisa || "MXP").padEnd(3, " ");
      const importe = item.importe
        .toFixed(2)
        .toString()
        .padStart(16, "0");
      const concepto = (item.concepto || "")
        .toUpperCase()
        .padEnd(30, " ");

      contenido +=
        clavePago +
        ctaBeneficiario +
        ctaOrdenante +
        divisa +
        importe +
        concepto +
        "\n";
    } else {
      // === Registro interbancario ===
      const clavePago = "PSC"; // Pago interbancario

      const ctaBeneficiario = item.cta_inter.padStart(18, "0");
      const ctaOrdenante = item.cta_unex.padStart(18, "0");
      const divisa = (item.divisa || "MXP").padEnd(3, " ");
      const importe = item.importe
        .toFixed(2)
        .toString()
        .padStart(16, "0");
      const beneficiario = (item.beneficiario || "")
        .toUpperCase()
        .padEnd(30, " ");
      const tipoCuenta = (item.tipo_cta_inter || "").padStart(2, "0");
      const banco = (item.banco || "").padStart(3, "0");
      const motivo = (item.concepto || "")
        .toUpperCase()
        .padEnd(30, " ");
      const referencia = String(item.referencia || "0").padStart(7, "0");
      const disponibilidad = "H"; // fijo = mismo día SPEI

      contenido +=
        clavePago +
        ctaBeneficiario +
        ctaOrdenante +
        divisa +
        importe +
        beneficiario +
        tipoCuenta +
        banco +
        motivo +
        referencia +
        disponibilidad +
        "\n";
    }
  });

  const blob = new Blob([contenido], { type: "text/plain" });
  const enlace = document.createElement("a");
  enlace.href = URL.createObjectURL(blob);
  enlace.download = nombreArchivo;
  document.body.appendChild(enlace);
  enlace.click();
  document.body.removeChild(enlace);
  URL.revokeObjectURL(enlace.href);
}


  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      const parsed = JSON.parse(jsonInput);
      if (!Array.isArray(parsed)) {
        alert("El JSON debe ser un array (ejemplo: [{...}, {...}])");
        return;
      }
      descargarTxtDesdeJson(parsed, "layout_bancario.txt");
    } catch (err) {
      alert("JSON inválido: " + err.message);
    }
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>Generador de TXT desde JSON</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Introduce tu JSON (debe ser un array):
          <br />
          <textarea
            rows="10"
            cols="60"
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            placeholder='Ejemplo: [{"nombre":"Juan","edad":30},{"nombre":"Ana","edad":25}]'
          />
        </label>
        <br />
        <button type="submit" style={{ marginTop: "1rem", padding: "0.5rem 1rem" }}>
          Descargar layout
        </button>
      </form>
    </div>
  );
}
