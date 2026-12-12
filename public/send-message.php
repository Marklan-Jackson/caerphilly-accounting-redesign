<?php
// Receives the contact and quote forms and emails them to the forms mailbox.
// The mailbox address is not stored in this file. It is read from
// form-config.php, which is created on the hosting from form-config.sample.php.

header('Content-Type: application/json; charset=utf-8');

function reply(int $status, array $body): void {
    http_response_code($status);
    echo json_encode($body);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    reply(405, ['ok' => false, 'error' => 'Method not allowed.']);
}

// Honeypot: real visitors never fill this in. Pretend it worked.
if (!empty($_POST['website'])) {
    reply(200, ['ok' => true]);
}

$configFile = __DIR__ . '/form-config.php';
$config = is_file($configFile) ? include $configFile : null;
if (!is_array($config) || empty($config['to']) || empty($config['from'])
    || !filter_var($config['to'], FILTER_VALIDATE_EMAIL)
    || !filter_var($config['from'], FILTER_VALIDATE_EMAIL)) {
    reply(500, ['ok' => false, 'error' => 'Your message could not be sent. Please call or email us instead.']);
}

// Strip line breaks so nothing can inject extra email headers.
function one_line(string $value): string {
    return trim(preg_replace('/[\r\n]+/', ' ', $value));
}

function field(string $name, int $max = 2000): string {
    $value = isset($_POST[$name]) ? (string) $_POST[$name] : '';
    return mb_substr(trim($value), 0, $max);
}

$name    = one_line(field('name', 200));
$email   = one_line(field('email', 200));
$message = field('message', 5000);

if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    reply(400, ['ok' => false, 'error' => 'Please enter your name and a valid email address.']);
}
if (empty($_POST['consent'])) {
    reply(400, ['ok' => false, 'error' => 'Please tick the box to agree to the privacy policy.']);
}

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
    reply(500, ['ok' => false, 'error' => 'Your message could not be sent. Please call or email us instead.']);
}

reply(200, ['ok' => true]);
