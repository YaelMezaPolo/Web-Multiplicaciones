function multiplicar() {
  let n1 = parseFloat(document.getElementById("num1").value);
  let n2 = parseFloat(document.getElementById("num2").value);

  if (isNaN(n1) || isNaN(n2)) {
    document.getElementById("resultado").innerText = "Ingrese números válidos.";
  } else {
    let producto = n1 * n2;
    document.getElementById("resultado").innerText = "Resultado: " + producto;
  }
}
