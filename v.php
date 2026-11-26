<?php
// Public page opened by the QR code:  v.php?t=<token>
// Shows the student's certificate in the NEWTRI design (templates/*.png) + a "Verified" banner.
require __DIR__ . '/lib.php';
$t = $_GET['t'] ?? '';
$db = dbc();
$ip = $_SERVER['REMOTE_ADDR'] ?? '';
$row = null; $state = 'notfound';

// simple protection against guessing: too many failed lookups from one IP
$st = $db->prepare('SELECT COUNT(*) FROM verify_attempts WHERE ip=? AND success=0 AND created_at > (NOW() - INTERVAL 10 MINUTE)');
$st->bind_param('s', $ip); $st->execute();
if ((int)$st->get_result()->fetch_row()[0] >= 30) { http_response_code(429); $state = 'busy'; }
elseif (preg_match('/^[a-f0-9]{32}$/', $t)) {
    $st = $db->prepare('SELECT * FROM certificates WHERE qr_token=?');
    $st->bind_param('s', $t); $st->execute();
    $row = $st->get_result()->fetch_assoc();
    if ($row) $state = $row['status'];
}
$isExport = (($_GET['export'] ?? '') === '1') && in_array($ip, ['127.0.0.1', '::1'], true);   // PDF export from this computer
if ($state !== 'busy' && !$isExport) {
    $ok = ($state === 'approved') ? 1 : 0; $cid = $row['certificate_id'] ?? '';
    $lg = $db->prepare('INSERT INTO verify_attempts (ip,certificate_id,success) VALUES (?,?,?)');
    $lg->bind_param('ssi', $ip, $cid, $ok); $lg->execute();
}

page_head('Verify certificate | NEWTRI Technologies');
echo '<style>.msg{max-width:640px;margin:40px auto;text-align:center}.msg h2{font-size:24px}</style>';
if ($state !== 'approved') {
    $text = ['pending' => 'This certificate has not been approved yet.', 'revoked' => 'This certificate has been cancelled by NEWTRI Technologies.',
             'busy' => 'Too many attempts. Please try again after a few minutes.', 'notfound' => 'This certificate was not found. It may be fake.'][$state] ?? 'Not valid.';
    echo '<div class="wrap"><div class="card msg"><h2 class="err">❌ Not a valid certificate</h2><p>' . e($text) . '</p>'
       . '<p class="muted">For help contact NEWTRI Technologies — newtritechnologies@gmail.com</p></div></div></body></html>';
    exit;
}

// ---------- values that go onto the certificate ----------
$type   = $row['cert_type'];
$name   = mb_convert_case(mb_strtolower($row['student_name'], 'UTF-8'), MB_CASE_TITLE, 'UTF-8');
$course = $row['course'];
$cid    = $row['certificate_id'];
$st_ts  = strtotime($row['start_date']); $en_ts = strtotime($row['end_date']);
function ordinal_day($ts) { $n = (int)date('j', $ts); $s = ($n % 100 >= 11 && $n % 100 <= 13) ? 'th' : ([1 => 'st', 2 => 'nd', 3 => 'rd'][$n % 10] ?? 'th'); return $n . $s . ' ' . date('F', $ts); }
$period = e($row['duration']) . ' &nbsp;(' . e(fmt_date($row['start_date'])) . ' to ' . e(fmt_date($row['end_date'])) . ')';

// <text> helper: all text is centred on the page (x=421.125); y = baseline, size in "points" of the template
function tx($y, $size, $family, $weight, $fill, $text, $extra = '', $style = 'normal') {
    return '<text x="421.125" y="' . $y . '" text-anchor="middle" font-family="' . $family . '" font-size="' . $size . '" data-size="' . $size . '" font-weight="' . $weight
         . '" font-style="' . $style . '" fill="' . $fill . '" data-text="' . e($text) . '" ' . $extra . '>' . e($text) . '</text>';
}

if ($type === 'Internship') {
    $img = 'internship'; $qr = [712, 466, 57]; $ink = '#040606';
    $dur = strtolower($row['duration']);
    if (date('Y', $st_ts) === date('Y', $en_ts)) $dates = ordinal_day($st_ts) . ' – ' . ordinal_day($en_ts) . ', ' . date('Y', $en_ts);
    else $dates = ordinal_day($st_ts) . ' ' . date('Y', $st_ts) . ' – ' . ordinal_day($en_ts) . ' ' . date('Y', $en_ts);
    $svg  = tx(283.6, 64.2, "'Great Vibes',cursive", 400, '#000000', $name, 'data-fit="1" data-maxw="400"');
    $svg .= tx(377.7, 14, "Montserrat,sans-serif", 400, $ink, $dur . ' internship program in');
    $svg .= tx(401, 15.5, "Montserrat,sans-serif", 700, $ink, $course, 'data-fit="1" data-maxw="560"');
    $svg .= tx(426.9, 14, "Montserrat,sans-serif", 400, $ink, 'Conducted from ' . $dates, 'data-fit="1" data-maxw="620"');
    $svg .= tx(442, 10.5, "Montserrat,sans-serif", 500, $ink, 'Certificate ID: ' . $cid);
} elseif ($type === 'Value-added') {
    $img = 'value_added'; $qr = [70, 462, 57]; $ink = '#2E3A51';
    $sm = date('F', $st_ts); $em = date('F', $en_ts); $sy = date('Y', $st_ts); $ey = date('Y', $en_ts);
    $when = ($sy === $ey && $sm === $em) ? "held in $sm $sy" : (($sy === $ey) ? "held between $sm and $em $ey" : "held between $sm $sy and $em $ey");
    $desc = 'For successfully completing the "' . $course . '" ' . $when . '. Your commitment to personal growth and excellence has been truly inspiring.';
    $svg  = tx(277.2, 55, "'Dancing Script',cursive", 600, '#5E8A92', $name, 'data-fit="1" data-maxw="470"');
    $svg .= tx(335.6, 14, "Inter,sans-serif", 400, $ink, $desc, 'data-wrap="1" data-maxw="525" data-lh="19.5"');
    $svg .= tx(416.9, 13.3, "Inter,sans-serif", 700, $ink, 'Date: ' . date('F j, Y', $en_ts));
    $svg .= tx(436, 11, "Inter,sans-serif", 700, $ink, 'Certificate ID: ' . $cid);
} else {   // Course
    $img = 'course'; $qr = [704, 430, 57]; $ink = '#003049';
    $desc = 'The participant has completed the training with dedication and has demonstrated the knowledge and practical skills required in this program.';
    $svg  = tx(232.5, 55, "'Kaushan Script',cursive", 400, $ink, $name, 'data-fit="1" data-maxw="430"');
    $svg .= tx(317.2, 18, "Lora,serif", 700, $ink, '“' . $course . '”', 'data-fit="1" data-maxw="600"');
    $svg .= tx(344, 15, "Lora,serif", 400, $ink, $desc, 'data-wrap="1" data-maxw="560" data-lh="21"');
    $svg .= tx(395.4, 15, "Lora,serif", 700, $ink, 'Date of Completion : ' . date('j F Y', $en_ts));
    $svg .= tx(415.5, 15, "Lora,serif", 700, $ink, 'Certificate ID: ' . $cid);
}
[$qx, $qy, $qs] = $qr; $pad = 5;
?>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600&family=Great+Vibes&family=Inter:wght@400;700&family=Kaushan+Script&family=Lora:wght@400;700&family=Montserrat:wght@400;500;700&display=swap">
<style>
.verify{max-width:1123px;margin:14px auto;padding:0 10px}
.vbanner{background:#fff;border:1px solid #CFE5FF;border-left:6px solid #1E6FE0;border-radius:10px;padding:14px 18px;margin-bottom:12px}
.vbanner b{color:#0B2F6B} .vbanner div{font-size:14px;color:#55657F;margin-top:4px}
#cert{display:block;width:100%;height:auto;background:#fff;box-shadow:0 4px 20px rgba(11,47,107,.15)}
.actions{text-align:center;margin:14px 0}
@media print{ html,body{margin:0;padding:0;height:210mm;overflow:hidden} body{background:#fff} .top,.vbanner,.actions{display:none!important} .verify{margin:0;padding:0;max-width:none}
  #cert{width:297mm;height:210mm;box-shadow:none} @page{size:A4 landscape;margin:0} }
</style>
<div class="verify">
  <div class="vbanner">✅ <b>Verified — issued by NEWTRI Technologies</b>
    <div><?= e($row['cert_type']) ?>: <b><?= e($row['course']) ?></b> &nbsp;|&nbsp; Period: <?= $period ?> &nbsp;|&nbsp; ID: <?= e($cid) ?></div></div>
  <svg id="cert" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 842.25 595.5">
    <image href="templates/<?= $img ?>.png" x="0" y="0" width="842.25" height="595.5"/>
    <?= $svg ?>
    <image id="qrimg" x="<?= $qx + $pad ?>" y="<?= $qy + $pad ?>" width="<?= $qs - 2 * $pad ?>" height="<?= $qs - 2 * $pad ?>"/>
  </svg>
  <div class="actions"><button class="btn" onclick="window.print()">⬇ Download / Print certificate (choose “Save as PDF”)</button></div>
</div>
<div id="qrtmp" style="position:absolute;left:-9999px;top:0"></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>
<script>
const NS = 'http://www.w3.org/2000/svg';
new QRCode(document.getElementById('qrtmp'), { text: <?= json_encode(verify_url($t)) ?>, width: 300, height: 300, colorDark: <?= json_encode($ink) ?>, colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.M });
const cv = document.querySelector('#qrtmp canvas');
if (cv) document.getElementById('qrimg').setAttribute('href', cv.toDataURL('image/png'));

function layout() {
  document.querySelectorAll('#cert text').forEach(el => {
    el.setAttribute('font-size', el.dataset.size);
    if (el.dataset.wrap) {                         // wrap long sentences into centred lines
      const x = el.getAttribute('x'), max = +el.dataset.maxw, lh = +el.dataset.lh;
      el.textContent = '';
      const mk = dy => { const s = document.createElementNS(NS, 'tspan'); s.setAttribute('x', x); if (dy) s.setAttribute('dy', dy); el.appendChild(s); return s; };
      let ts = mk(0), line = '';
      el.dataset.text.split(/\s+/).forEach(w => {
        const test = line ? line + ' ' + w : w;
        ts.textContent = test;
        if (ts.getComputedTextLength() > max && line) { ts.textContent = line; ts = mk(lh); ts.textContent = w; line = w; }
        else line = test;
      });
    } else if (el.dataset.fit) {                   // shrink long names / course titles to fit
      let s = +el.dataset.size; const max = +el.dataset.maxw;
      while (el.getComputedTextLength() > max && s > 8) { s -= 0.5; el.setAttribute('font-size', s); }
    }
  });
}
layout();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
window.addEventListener('load', layout);
</script>
</body></html>
