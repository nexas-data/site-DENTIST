<?php
/* Primește cererile din formular și le trimite pe e-mail. Merge pe orice găzduire cu PHP 7.4+.
   Adresa este câmpul `email` din config.js. Nu salvează cererile. Nu conține parole. */
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
function gata($cod, $ok) { http_response_code($cod); exit(json_encode(['ok' => $ok])); }
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') gata(405, false);
$gazda = preg_replace('/[^a-z0-9.:-]/i', '', $_SERVER['HTTP_HOST'] ?? '');
$origine = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origine !== '' && preg_replace('~^https?://~i', '', $origine) !== $gazda) gata(403, false);
if (stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== 0) gata(415, false);
$brut = file_get_contents('php://input', false, null, 0, 20001);
if (strlen($brut) > 20000) gata(413, false);
$d = json_decode($brut, true);
if (!is_array($d) || !is_array($d['campuri'] ?? null) || !$d['campuri'] || count($d['campuri']) > 20) gata(400, false);
if (!empty($d['website'])) gata(200, true); // capcana pentru roboți

$config = '';
foreach (['config.js', 'js/config.js'] as $f) if (is_file(__DIR__ . '/' . $f)) { $config = file_get_contents(__DIR__ . '/' . $f); break; }
$catre = preg_match('/^\s*email\s*:\s*[\'"]([^\'"]+)[\'"]/m', $config, $m) ? $m[1] : '';
if (!filter_var($catre, FILTER_VALIDATE_EMAIL)) { error_log('trimite.php: completează email în config.js'); gata(500, false); }

// Cel mult 6 cereri pe oră de la aceeași adresă.
$fis = sys_get_temp_dir() . '/cereri-' . hash('sha256', __DIR__ . ($_SERVER['REMOTE_ADDR'] ?? ''));
$h = @fopen($fis, 'c+');
if ($h && flock($h, LOCK_EX)) {
  $ore = array_filter(explode(',', stream_get_contents($h)), function ($t) { return (int)$t > time() - 3600; });
  if (count($ore) >= 6) { fclose($h); gata(429, false); }
  $ore[] = time();
  ftruncate($h, 0); rewind($h); fwrite($h, implode(',', $ore)); fclose($h);
}

$text = ''; $raspuns = '';
foreach ($d['campuri'] as $k => $v) {
  if (!is_string($v) || strlen($v) > 6000) gata(400, false);
  $k = substr(preg_replace('/[\x00-\x1f\x7f]+/', ' ', (string)$k), 0, 80);
  $v = trim(preg_replace('/[\x00-\x08\x0b-\x1f\x7f]+/', ' ', $v));
  if ($v === '') continue;
  $text .= $k . ': ' . $v . "\r\n";
  if (filter_var($v, FILTER_VALIDATE_EMAIL)) $raspuns = $v;
}
if ($text === '') gata(400, false);
$domeniu = preg_replace('/^www\.|:\d+$/i', '', $gazda) ?: 'localhost';
$antet = "From: site@$domeniu\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64" . ($raspuns ? "\r\nReply-To: $raspuns" : '');
$subiect = '=?UTF-8?B?' . base64_encode('Cerere nouă de pe site') . '?=';
$corp = chunk_split(base64_encode("Cerere nouă de pe $gazda\r\n\r\n$text"));
$ok = @mail($catre, $subiect, $corp, $antet);
gata($ok ? 200 : 502, $ok);
