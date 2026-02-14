<!DOCTYPE html>
<html lang="pt-br">

<head>
    <meta charset="UTF-8">
    <link rel="stylesheet" href="./assets/css/style.css">
</head>

<body>
    <h1>🐘 PHPSP Sorteador 🐘</h1>

    <form method="get">
        <label>Quantos competidores? </label>
        <input type="number" name="qtd" min="2" max="100" value="<?php echo $_GET['qtd'] ?? 5; ?>">
        <button type="submit">Preparar Largada</button>
    </form>

    <?php
    if (isset($_GET['qtd'])):
        $qtd = (int)$_GET['qtd'];
        $vencedor_index = rand(0, $qtd - 1);
    ?>
        <div class="pista" id="pista-elephpant" data-total="<?php echo $qtd; ?>" data-vencedor="<?php echo $vencedor_index; ?>">
            <?php for ($i = 0; $i < $qtd; $i++): ?>
                <div class="elephpant-container" id="ele-<?php echo $i; ?>">
                    <span class="label-numero">#<?php echo $i + 1; ?></span>
                    <img src="./assets/image/elephant_parado.png" alt="Elephpant">
                </div>
            <?php endfor; ?>
        </div>

        <button class="btn-largada" id="btnPlay" onclick="largada()">DAR LARGADA!</button>
        <h2 id="resultado">Aguardando largada...</h2>
    <?php endif; ?>

    <script src="./assets/js/script.js"></script>
</body>

</html>