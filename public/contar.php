<?php
// iPlay — contador agregado de conversão (v2, 2026-12-28)
// Grava SÓ: data;evento;pagina  — sem IP, sem user-agent, sem cookie,
// sem nome/telefone. Arquivo mensal FORA do public_html (um nível acima),
// então ninguém baixa a contagem pela web.
// Instalação: subir este arquivo na raiz do public_html como contar.php.

date_default_timezone_set('America/Sao_Paulo');

if ($_SERVER['REQUEST_METHOD'] === 'GET') { // teste de vida, sem dado
    header('Content-Type: text/plain; charset=utf-8');
    echo "ok\n";
    exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit;
}

$bruto = file_get_contents('php://input', false, null, 0, 512);
$dado = json_decode($bruto, true);
$evento = $dado['e'] ?? '';
$pagina = $dado['p'] ?? '';

// Lista fechada de eventos e formato fechado de página: o resto é descartado.
$eventosOk = ['whatsapp_click', 'agendar_click', 'agendamento_concluido'];
if (!in_array($evento, $eventosOk, true)) {
    http_response_code(204);
    exit;
}
if (!preg_match('#^/[a-z0-9\-/]{0,80}$#', $pagina)) {
    http_response_code(204);
    exit;
}

$pasta = dirname(__DIR__) . '/iplay-contagem';
if (!is_dir($pasta)) {
    @mkdir($pasta, 0755, true);
}
$arquivo = $pasta . '/contagem-' . date('Y-m') . '.csv';
$linha = date('Y-m-d') . ';' . $evento . ';' . $pagina . "\n";
@file_put_contents($arquivo, $linha, FILE_APPEND | LOCK_EX);

http_response_code(204);
