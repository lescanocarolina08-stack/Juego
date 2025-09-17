<?php
// Guardar resultados en un archivo de texto
if (isset($_POST['resultado'])) {
    $resultado = $_POST['resultado'];
    $archivo = "historial.txt";

    // Escribir resultado con fecha y hora
    $registro = date("d-m-Y H:i:s") . " - " . $resultado . "\n";
    file_put_contents($archivo, $registro, FILE_APPEND);
}
?>

<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Resultado</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Resultado de la partida</h1>
  <p><?php echo $resultado; ?></p>
  <a href="index.html">Jugar otra vez</a>

  <h2>Historial</h2>
  <pre><?php echo file_get_contents("historial.txt"); ?></pre>
</body>
</html>