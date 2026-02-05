document.getElementById("calcular").addEventListener("click", () => {
    const monto = Number(document.getElementById("monto").value);
    const tasa = Number(document.getElementById("tasa").value);
    const plazo = Number(document.getElementById("plazo").value);

    if (isNaN(monto) || isNaN(tasa) || isNaN(plazo)) {
        alert("COMPLETA TODOS LOS CAMPOS");
        return;
    }

    if (monto <= 0 || tasa <= 0 || plazo <= 0) {
        alert("LOS VALORES DEBEN SER MAYORES A CERO");
        return;
    }

    const tasaMensual = tasa / 100 / 12;

    const cuota = monto * (tasaMensual * Math.pow(1 + tasaMensual, plazo)) /
                  (Math.pow(1 + tasaMensual, plazo) - 1);

    const total = cuota * plazo;
    const intereses = total - monto;

    document.getElementById("Resultado").innerHTML = `
      <p>Cuota mensual: $${cuota.toFixed(1)}</p>
      <p>Total pagado: $${total.toFixed(1)}</p>
      <p>Intereses: $${intereses.toFixed(1)}</p>
    `;

    console.log(monto, tasa, plazo);
});