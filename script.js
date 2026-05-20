const particles = document.querySelector(".particles");

for (let i = 0; i < 80; i++) {
  const span = document.createElement("span");

  span.style.left = Math.random() * 100 + "%";
  span.style.animationDuration = 5 + Math.random() * 10 + "s";
  span.style.animationDelay = Math.random() * 5 + "s";

  particles.appendChild(span);
}

function diagnosticar() {
  const sistema = document.getElementById("sistema").value;
  const problema = document.getElementById("problema").value.toLowerCase();

  let nombreSistema = "";
  let causas = "";
  let manuales = "";
  let acciones = "";
  let riesgo = "";
  let clase = "";

  if (sistema === "motor") {
    nombreSistema = "ATA 71-80 | Sistema de motor";
    causas = "Posible vibración, falla de combustión, sensor, lubricación, sobretemperatura o daño interno.";
    manuales = "AMM, TSM/FIM, IPC, Engine Manual, SB y AD.";
    acciones = "Verificar parámetros EGT, N1/N2, aceite, vibraciones y registros de mantenimiento.";
  }

  if (sistema === "electrico") {
    nombreSistema = "ATA 24 | Sistema eléctrico";
    causas = "Posible falla de generador, batería, GCU, cableado o breaker.";
    manuales = "AMM ATA 24, WDM, TSM/FIM, IPC y SB.";
    acciones = "Verificar buses eléctricos, breakers, voltaje y continuidad.";
  }

  if (sistema === "hidraulico") {
    nombreSistema = "ATA 29 | Sistema hidráulico";
    causas = "Posible fuga, baja presión, bomba defectuosa o contaminación.";
    manuales = "AMM ATA 29, IPC, TSM/FIM y WDM.";
    acciones = "Revisar presión, nivel de fluido, líneas y actuadores.";
  }

  if (sistema === "combustible") {
    nombreSistema = "ATA 28 | Sistema combustible";
    causas = "Posible contaminación, fuga, baja presión o bomba defectuosa.";
    manuales = "AMM ATA 28, IPC, TSM/FIM y WDM.";
    acciones = "Inspeccionar filtros, presión, drenajes y válvulas.";
  }

  if (sistema === "tren") {
    nombreSistema = "ATA 32 | Tren de aterrizaje";
    causas = "Posible falla de indicación, actuador, hidráulico o sensor.";
    manuales = "AMM ATA 32, SRM, IPC, TSM/FIM.";
    acciones = "Verificar extensión alterna y sistema hidráulico asociado.";
  }

  if (sistema === "avionica") {
    nombreSistema = "ATA 23/34 | Aviónica";
    causas = "Posible falla de radio, software, pantalla o alimentación.";
    manuales = "AMM ATA 23/34, WDM, SSM y TSM/FIM.";
    acciones = "Comprobar alimentación, antenas, configuración y BIT test.";
  }

  if (sistema === "controles") {
    nombreSistema = "ATA 27 | Controles de vuelo";
    causas = "Posible restricción mecánica, servo, trim o daño estructural.";
    manuales = "AMM ATA 27, SRM, Rigging Manual y IPC.";
    acciones = "Verificar superficies, cables, actuadores y recorrido.";
  }

  if (
    problema.includes("fuego") ||
    problema.includes("humo") ||
    problema.includes("explosion") ||
    problema.includes("perdida total")
  ) {
    riesgo = "CRÍTICO";
    clase = "critico";
  } else if (
    problema.includes("vibracion") ||
    problema.includes("alarma") ||
    problema.includes("sobretemperatura") ||
    problema.includes("fuga")
  ) {
    riesgo = "ALTO";
    clase = "alto";
  } else if (
    problema.includes("intermitente") ||
    problema.includes("ruido") ||
    problema.includes("luz")
  ) {
    riesgo = "MEDIO";
    clase = "medio";
  } else {
    riesgo = "BAJO / REQUIERE MÁS DATOS";
    clase = "bajo";
  }

  document.getElementById("resultado").style.display = "block";
  document.getElementById("resSistema").textContent = nombreSistema;
  document.getElementById("resRiesgo").innerHTML = `<span class="${clase}">${riesgo}</span>`;
  document.getElementById("resCausas").textContent = causas;
  document.getElementById("resManuales").textContent = manuales;
  document.getElementById("resAcciones").textContent = acciones;
}