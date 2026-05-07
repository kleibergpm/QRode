document.getElementById("btnGenerar").addEventListener("click", generarQR);

function generarQR() {

  const nombre = document.getElementById("nombre").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  const email = document.getElementById("email").value.trim();
  const empresa = document.getElementById("empresa").value.trim();
  const errorDiv = document.getElementById("error");

  // Validación
  if (!nombre || !telefono) {
    errorDiv.textContent = "Nombre y teléfono son obligatorios";
    return;
  }

  errorDiv.textContent = "";

  // Crear vCard
const vCard = `
BEGIN:VCARD
VERSION:3.0
N:${nombre};;;;
FN:${nombre}
TEL:${telefono}
EMAIL:${email}
END:VCARD
`;

  const qrDiv = document.getElementById("qr");
  qrDiv.innerHTML = "";

  // Generar QR
  QRCode.toCanvas(vCard, { width: 220 }, function (error, canvas) {
    if (error) {
      console.error(error);
      errorDiv.textContent = "Error generando el QR";
      return;
    }

    qrDiv.appendChild(canvas);
  });
}