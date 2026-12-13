<?php
// Receives the contact and quote forms and emails them to the forms mailbox.
// The mailbox address is not stored in this file. It is read from
// form-config.php, which is created on the hosting from form-config.sample.php.
//
// Spam protection:
//  - a hidden field that real visitors never fill in
//  - a minimum time between the page loading and the form being sent
//  - no web addresses in the name, business name or message
//  - at most 3 submissions an hour from the same connection
//  - at most 10 messages sent a day in total, so a flood cannot use up the
//    hosting's daily email allowance

const MAX_PER_HOUR = 3;
const MAX_PER_DAY  = 10;
const MIN_SECONDS_TO_FILL = 3;

header('Content-Type: application/json; charset=utf-8');

function reply(int $status, array $body): void {
    http_response_code($status);
    echo json_encode($body);
    exit;
}

function fail_message(): string {
    return 'Your message could not be sent. Please call or email us instead.';
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    reply(405, ['ok' => false, 'error' => 'Method not allowed.']);
}

// Honeypot: real visitors never fill this in. Pretend it worked.
if (!empty($_POST['website'])) {
    reply(200, ['ok' => true]);
}

// Too fast, or no timing sent: almost certainly a bot. Pretend it worked.
$elapsed = isset($_POST['elapsed']) ? (int) $_POST['elapsed'] : 0;
if ($elapsed < MIN_SECONDS_TO_FILL * 1000) {
    reply(200, ['ok' => true]);
}

$configFile = __DIR__ . '/form-config.php';
$config = is_file($configFile) ? include $configFile : null;
if (!is_array($config) || empty($config['to']) || empty($config['from'])
    || !filter_var($config['to'], FILTER_VALIDATE_EMAIL)
    || !filter_var($config['from'], FILTER_VALIDATE_EMAIL)) {
    reply(500, ['ok' => false, 'error' => fail_message()]);
}

// Strip line breaks so nothing can inject extra email headers.
function one_line(string $value): string {
    return trim(preg_replace('/[\r\n]+/', ' ', $value));
}

function field(string $name, int $max = 2000): string {
    $value = isset($_POST[$name]) ? (string) $_POST[$name] : '';
    return mb_substr(trim($value), 0, $max);
}

$name         = one_line(field('name', 200));
$businessName = one_line(field('businessName', 200));
$email        = one_line(field('email', 200));
$message      = field('message', 5000);

if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    reply(400, ['ok' => false, 'error' => 'Please enter your name and a valid email address.']);
}
if (empty($_POST['consent'])) {
    reply(400, ['ok' => false, 'error' => 'Please tick the box to agree to the privacy policy.']);
}
if (preg_match('~(https?://|www\.)~i', $name . ' ' . $businessName . ' ' . $message)) {
    reply(400, ['ok' => false, 'error' => 'Please remove any web addresses from your message and try again.']);
}

// ---- Limits -------------------------------------------------------------
// Counts are kept in a folder next to this file. It is closed to the web.
// Only a scrambled (hashed) form of the visitor's IP address is stored, and
// only for an hour.

function limits_dir(): string {
    $dir = __DIR__ . '/form-limits';
    if (!is_dir($dir)) {
        @mkdir($dir, 0700, true);
    }
    $htaccess = $dir . '/.htaccess';
    if (is_dir($dir) && !is_file($htaccess)) {
        @file_put_contents($htaccess,
            "<IfModule mod_authz_core.c>\nRequire all denied\n</IfModule>\n"
            . "<IfModule !mod_authz_core.c>\nOrder deny,allow\nDeny from all\n</IfModule>\n");
    }
    return $dir;
}

function read_json(string $file): array {
    if (!is_file($file)) {
        return [];
    }
    $data = json_decode((string) @file_get_contents($file), true);
    return is_array($data) ? $data : [];
}

function write_json(string $file, array $data): void {
    @file_put_contents($file, json_encode($data), LOCK_EX);
}

$dir = limits_dir();
$limitsWork = is_dir($dir) && is_writable($dir);

if ($limitsWork) {
    // Tidy away old files (older than two days).
    foreach (glob($dir . '/*.json') ?: [] as $old) {
        if (filemtime($old) < time() - 2 * 86400) {
            @unlink($old);
        }
    }

    $salt   = isset($config['salt']) ? (string) $config['salt'] : 'caerphilly-accounting';
    $ipHash = hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? 'unknown') . '|' . $salt);
    $ipFile = $dir . '/ip-' . $ipHash . '.json';
    $now    = time();

    $times = array_values(array_filter(read_json($ipFile), fn($t) => is_int($t) && $t > $now - 3600));
    if (count($times) >= MAX_PER_HOUR) {
        reply(429, ['ok' => false, 'error' => 'Too many messages from your connection in the last hour. Please try again later, or call us.']);
    }

    $dayFile  = $dir . '/day-' . date('Ymd') . '.json';
    $dayCount = (int) (read_json($dayFile)['count'] ?? 0);
    if ($dayCount >= MAX_PER_DAY) {
        reply(429, ['ok' => false, 'error' => 'We have had a lot of messages today. Please call or email us instead.']);
    }

    $times[] = $now;
    write_json($ipFile, $times);
}

// ---- Build and send the email ----------------------------------------------

$formType = field('formType', 20) === 'quote' ? 'Quote request' : 'Contact form';

$labels = [
    'name'             => 'Name',
    'businessName'     => 'Business name',
    'email'            => 'Email',
    'phone'            => 'Phone',
    'service'          => 'Service',
    'businessType'     => 'Business type',
    'turnover'         => 'Turnover',
    'isVatRegistered'  => 'VAT registered',
    'employees'        => 'Employees',
    'bookkeeping'      => 'Bookkeeping',
    'bookkeepingHours' => 'Bookkeeping hours a month',
    'needsMtd'         => 'MTD Income Tax wanted',
    'monthlyTotal'     => 'Estimate per month (GBP)',
];

$lines = [$formType, ''];
foreach ($labels as $key => $label) {
    $value = one_line(field($key, 300));
    if ($value !== '') {
        $lines[] = $label . ': ' . $value;
    }
}
$lines[] = '';
$lines[] = 'Message:';
$lines[] = $message !== '' ? $message : '(none)';
$lines[] = '';
$lines[] = 'Sent from the website form on ' . date('d/m/Y H:i') . ' (server time).';

$subject = $formType . ' from ' . $name;
$headers = [
    'From'         => $config['from'],
    'Reply-To'     => $email,
    'Content-Type' => 'text/plain; charset=UTF-8',
    'X-Mailer'     => 'PHP/' . phpversion(),
];

$sent = mail(
    $config['to'],
    '=?UTF-8?B?' . base64_encode($subject) . '?=',
    implode("\r\n", $lines),
    $headers
);

if (!$sent) {
    reply(500, ['ok' => false, 'error' => fail_message()]);
}

if ($limitsWork) {
    write_json($dayFile, ['count' => $dayCount + 1]);
}

reply(200, ['ok' => true]);
