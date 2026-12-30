<?php
// Primeste formularele de pe site si le trimite pe e-mail asociatiei.
// Fara cont, fara cheie. Destinatarul este fix si nu poate fi schimbat din formular.
const CATRE     = 'car.roman.brasov@gmail.com';
const DE_LA     = 'imprumut.online@car-roman-brasov.ro'; // adresa de pe domeniul site-ului
const SITE_URI  = ['https://www.car-roman-brasov.ro', 'https://car-roman-brasov.ro', 'http://www.car-roman-brasov.ro', 'http://car-roman-brasov.ro', 'https://car-roman.vercel.app', 'http://localhost:4321'];
const MAX_FISIER = 4194304; // 4 MB
const MAX_TRIMITERI = 8;    // de la aceeasi adresa, in 10 minute

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');
header('Vary: Origin');

function raspuns($cod, $ok, $mesaj) {
    http_response_code($cod);
    echo json_encode(['ok' => $ok, 'mesaj' => $mesaj], JSON_UNESCAPED_UNICODE);
    exit;
}
function curat($v) { // text simplu, fara caractere de control
    $v = str_replace(["\r\n", "\r"], "\n", (string) $v);
    $r = preg_replace('/[\x00-\x09\x0B-\x1F\x7F]/u', ' ', $v);
    return $r === null ? '' : trim($r);
}
function camp($n) { return isset($_POST[$n]) && is_string($_POST[$n]) ? curat($_POST[$n]) : ''; }
function rand1($v) { return trim(preg_replace('/\s+/u', ' ', $v)); }
function antet($v) { return '=?UTF-8?B?' . base64_encode($v) . '?='; }

$origine = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '';
$permisa = in_array($origine, SITE_URI, true);
if ($permisa) header('Access-Control-Allow-Origin: ' . $origine);

$metoda = isset($_SERVER['REQUEST_METHOD']) ? $_SERVER['REQUEST_METHOD'] : '';
if ($metoda === 'GET') raspuns(200, function_exists('mail'), 'Serviciul de formulare raspunde.');
if ($metoda !== 'POST') raspuns(405, false, 'Metodă nepermisă.');
if (!$permisa) raspuns(403, false, 'Cerere nepermisă.');
if (!$_POST) raspuns(413, false, 'Formularul este gol sau fișierul este prea mare.');
if (camp('_honey') !== '') raspuns(200, true, 'Trimis.'); // robot: nu trimitem nimic

// campurile obligatorii (PHP inlocuieste spatiul si punctul din nume cu _)
$formular = camp('_form');
if ($formular === 'contact-form') {
    $cerute = ['Nume', 'Prenume', 'Telefon', 'email', 'Subiect', 'Mesaj', 'Acord_date_personale'];
    $subiect = 'Mesaj de pe site: ' . camp('Subiect');
} elseif ($formular === 'cerere-form') {
    $cerute = ['Nume_și_prenume', 'Telefon', 'email', 'Suma_solicitată_(lei)', 'Acord_date_personale'];
    $subiect = 'Cerere de împrumut de pe site: ' . camp('Nume_și_prenume');
} else raspuns(400, false, 'Formular necunoscut.');
foreach ($cerute as $c) if (camp($c) === '') raspuns(422, false, 'Vă rugăm să completați toate câmpurile obligatorii.');
$email = camp('email');
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) raspuns(422, false, 'Adresa de e-mail nu este corectă.');

// fisierul atasat
$atasament = null;
if (isset($_FILES['attachment']) && is_array($_FILES['attachment']) && !is_array($_FILES['attachment']['error']) && $_FILES['attachment']['error'] !== UPLOAD_ERR_NO_FILE) {
    $f = $_FILES['attachment'];
    if ($f['error'] === UPLOAD_ERR_INI_SIZE || $f['error'] === UPLOAD_ERR_FORM_SIZE || $f['size'] > MAX_FISIER) raspuns(413, false, 'Fișierul depășește 4 MB. Alegeți un fișier mai mic.');
    if ($f['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($f['tmp_name'])) raspuns(400, false, 'Fișierul nu a putut fi încărcat.');
    $tipuri = [
        'pdf' => ['application/pdf', '%PDF'], 'png' => ['image/png', "\x89PNG"],
        'jpg' => ['image/jpeg', "\xFF\xD8\xFF"], 'jpeg' => ['image/jpeg', "\xFF\xD8\xFF"],
        'doc' => ['application/msword', "\xD0\xCF\x11\xE0"],
        'docx' => ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', "PK\x03\x04"],
    ];
    $ext = strtolower(pathinfo($f['name'], PATHINFO_EXTENSION));
    $date = file_get_contents($f['tmp_name']);
    if (!isset($tipuri[$ext]) || $date === false || strncmp($date, $tipuri[$ext][1], strlen($tipuri[$ext][1])) !== 0) raspuns(415, false, 'Sunt acceptate doar fișiere PDF, Word sau imagini JPG și PNG.');
    $nume = trim(substr(preg_replace('/[^A-Za-z0-9._-]+/', '-', strtr(pathinfo($f['name'], PATHINFO_FILENAME), ['ă'=>'a','â'=>'a','î'=>'i','ș'=>'s','ş'=>'s','ț'=>'t','ţ'=>'t','Ă'=>'A','Â'=>'A','Î'=>'I','Ș'=>'S','Ş'=>'S','Ț'=>'T','Ţ'=>'T'])), 0, 60), '-.');
    $atasament = [($nume === '' ? 'fisier' : $nume) . '.' . $ext, $tipuri[$ext][0], $date];
}

// limita de trimiteri; se pastreaza doar o amprenta a adresei IP, nu adresa
$jurnal = sys_get_temp_dir() . '/car-formular-' . hash('sha256', __FILE__ . (isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : ''));
$h = @fopen($jurnal, 'c+');
if ($h && flock($h, LOCK_EX)) {
    $ore = array_filter(array_map('intval', explode(',', (string) stream_get_contents($h))), function ($t) { return $t > time() - 600; });
    if (count($ore) >= MAX_TRIMITERI) raspuns(429, false, 'Ați trimis prea multe mesaje. Încercați din nou peste câteva minute.');
    $ore[] = time();
    ftruncate($h, 0); rewind($h); fwrite($h, implode(',', $ore)); fflush($h); flock($h, LOCK_UN); fclose($h);
}

// textul mesajului
$linii = [];
foreach ($_POST as $n => $v) {
    $n = (string) $n;
    if ($n === '' || $n[0] === '_' || !is_string($v) || curat($v) === '') continue;
    $eticheta = $n === 'email' ? 'E-mail' : preg_replace('/_$/', '.', $n);
    $linii[] = rand1(str_replace('_', ' ', curat($eticheta))) . ': ' . curat($v);
}
$text = implode("\n", $linii);
if (strlen($text) > 40000 || count($linii) > 60) raspuns(413, false, 'Mesajul este prea lung.');
$text .= "\n\nTrimis de pe site-ul C.A.R. ROMAN.\n";

$sep = 'car-' . bin2hex(random_bytes(12));
$corp = "--$sep\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($text)) . "\r\n";
if ($atasament) {
    $corp .= "--$sep\r\nContent-Type: {$atasament[1]}; name=\"{$atasament[0]}\"\r\nContent-Transfer-Encoding: base64\r\nContent-Disposition: attachment; filename=\"{$atasament[0]}\"\r\n\r\n" . chunk_split(base64_encode($atasament[2])) . "\r\n";
}
$corp .= "--$sep--\r\n";
// la "De la" apare numele celui care a completat formularul; adresa ramane a site-ului (altfel mesajul ar fi respins ca fals)
$expeditor = rand1($formular === 'contact-form' ? camp('Prenume') . ' ' . camp('Nume') : camp('Nume_și_prenume'));
while (strlen($expeditor) > 45) $expeditor = rtrim(preg_replace('/.$/us', '', $expeditor)); // incape intr-o singura bucata
$antete = 'From: ' . antet($expeditor) . ' <' . DE_LA . ">\r\n";
if ($email !== '') $antete .= "Reply-To: $email\r\n";
$antete .= "MIME-Version: 1.0\r\nContent-Type: multipart/mixed; boundary=\"$sep\"";
$subiect = rand1($subiect);
if (preg_match('/^.{0,120}/us', $subiect, $m)) $subiect = $m[0];
// subiectul se imparte in bucati scurte, cum cere standardul de e-mail
preg_match_all('/.{1,20}/us', $subiect, $b);
$subiect = implode("\r\n ", array_map('antet', $b[0]));

if (!function_exists('mail') || !@mail(CATRE, $subiect, $corp, $antete, '-f' . DE_LA)) {
    error_log('C.A.R. ROMAN: formularul nu a putut fi trimis prin mail()');
    raspuns(500, false, 'Mesajul nu a putut fi trimis.');
}

// confirmarea pentru cel care a completat formularul: text fix, fara datele din formular (adresa ar putea fi gresita)
$confirmare = $formular === 'cerere-form'
    ? ['Am primit cererea dumneavoastră de împrumut', "Am primit cererea dumneavoastră de împrumut. Un angajat C.A.R. ROMAN Brașov vă va contacta telefonic pentru pașii următori.\n\nAceasta este o confirmare de primire, nu o aprobare a împrumutului."]
    : ['Am primit mesajul dumneavoastră', 'Am primit mesajul dumneavoastră. Un angajat C.A.R. ROMAN Brașov vă va răspunde.'];
preg_match_all('/.{1,20}/us', $confirmare[0], $b);
$trimisa = @mail($email, implode("\r\n ", array_map('antet', $b[0])),
    chunk_split(base64_encode("Bună ziua,\n\n" . $confirmare[1] . "\n\nPentru întrebări: 0728 872 859\n")),
    'From: ' . antet('C.A.R. ROMAN Brașov') . ' <' . DE_LA . ">\r\nReply-To: " . CATRE . "\r\nAuto-Submitted: auto-replied\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64", '-f' . DE_LA);
if (!$trimisa) error_log('C.A.R. ROMAN: confirmarea nu a putut fi trimisa'); // mesajul a ajuns la asociatie, deci formularul ramane trimis
raspuns(200, true, 'Trimis.');
