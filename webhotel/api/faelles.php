<?php
declare(strict_types=1);

const MODTAGER = "sj.multiservice2@gmail.com";
const AFSENDER = "SJ Hjemmeside <hjemmeside@sj-service.dk>";
const GRAENSE_PR_TIME = 5;

function svar(bool $ok, int $status = 200): void
{
    http_response_code($status);
    header("Content-Type: application/json; charset=utf-8");
    echo json_encode(["ok" => $ok], JSON_UNESCAPED_UNICODE);
    exit;
}

function laes_json(): array
{
    $raa = file_get_contents("php://input");
    $data = json_decode($raa ?: "", true);
    if (!is_array($data)) {
        svar(false, 400);
    }
    return $data;
}

function tekst(array $data, string $noegle, int $max): string
{
    $vaerdi = $data[$noegle] ?? "";
    if (!is_string($vaerdi) && !is_numeric($vaerdi)) {
        return "";
    }
    $vaerdi = trim((string) $vaerdi);
    if (function_exists("mb_substr")) {
        return mb_substr($vaerdi, 0, $max);
    }
    return substr($vaerdi, 0, $max);
}

function gyldig_email(string $email): bool
{
    return (bool) filter_var($email, FILTER_VALIDATE_EMAIL);
}

function header_sikker(string $vaerdi): string
{
    return str_replace(["\r", "\n", "%0a", "%0d"], "", $vaerdi);
}

function rate_limit(string $email): void
{
    $mappe = __DIR__ . "/data";
    if (!is_dir($mappe) && !mkdir($mappe, 0750, true) && !is_dir($mappe)) {
        svar(false, 500);
    }
    $fil = $mappe . "/" . hash("sha256", strtolower($email)) . ".json";
    $nu = time();
    $poster = [];
    if (is_file($fil)) {
        $gemt = json_decode((string) file_get_contents($fil), true);
        if (is_array($gemt)) {
            $poster = $gemt;
        }
    }
    $poster = array_values(array_filter($poster, static fn($tid) => is_int($tid) && $tid > $nu - 3600));
    if (count($poster) >= GRAENSE_PR_TIME) {
        svar(false, 429);
    }
    $poster[] = $nu;
    file_put_contents($fil, json_encode($poster), LOCK_EX);
}

function send_mail(string $emne, string $krop, string $replyTo): void
{
    $replyTo = header_sikker($replyTo);
    $emne = header_sikker($emne);
    $headers = [
        "MIME-Version: 1.0",
        "Content-Type: text/plain; charset=UTF-8",
        "From: " . AFSENDER,
        "Reply-To: " . $replyTo,
        "X-Mailer: sj-service.dk",
    ];
    $kodetEmne = "=?UTF-8?B?" . base64_encode($emne) . "?=";
    $ok = mail(MODTAGER, $kodetEmne, $krop, implode("\r\n", $headers));
    if (!$ok) {
        svar(false, 500);
    }
}
