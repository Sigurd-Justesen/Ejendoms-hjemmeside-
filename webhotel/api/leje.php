<?php
declare(strict_types=1);

require __DIR__ . "/faelles.php";

if (($_SERVER["REQUEST_METHOD"] ?? "") !== "POST") {
    svar(false, 405);
}

$data = laes_json();

if (tekst($data, "firma_web", 80) !== "") {
    svar(true);
}

$maskiner = require __DIR__ . "/maskiner-data.php";
$maskineId = tekst($data, "maskine", 80);
$fra = tekst($data, "fra", 10);
$til = tekst($data, "til", 10);
$levering = tekst($data, "levering", 20);
$navn = tekst($data, "navn", 120);
$telefon = tekst($data, "telefon", 40);
$email = strtolower(tekst($data, "email", 160));
$besked = tekst($data, "besked", 4000);
$samtykke = ($data["samtykke"] ?? false) === true;
$timerRaat = tekst($data, "timer", 10);

$maskine = null;
foreach ($maskiner as $kandidat) {
    if (($kandidat["id"] ?? "") === $maskineId) {
        $maskine = $kandidat;
        break;
    }
}

$gyldigDato = static fn(string $dato): bool => (bool) preg_match('/^\d{4}-\d{2}-\d{2}$/', $dato);
$kraeverTimer = is_array($maskine) && !empty($maskine["timer"]);
$minimumTimer = is_array($maskine) ? (float) ($maskine["minimumTimer"] ?? 0) : 0;
$timer = $kraeverTimer ? (float) str_replace(",", ".", $timerRaat) : null;

if (
    !is_array($maskine) ||
    !$gyldigDato($fra) ||
    !$gyldigDato($til) ||
    $til < $fra ||
    ($levering !== "afhentning" && $levering !== "levering") ||
    $navn === "" ||
    $telefon === "" ||
    $email === "" ||
    !gyldig_email($email) ||
    !$samtykke ||
    ($kraeverTimer && ($timer === null || $timer <= 0 || $timer > 999 || ($minimumTimer > 0 && $timer < $minimumTimer)))
) {
    svar(false, 400);
}

rate_limit($email);

$krop = implode("\n", [
    "Ny forespørgsel om maskinleje fra sj-service.dk",
    "",
    "Maskine: " . ($maskine["navn"] ?? $maskineId),
    "Fra: " . $fra,
    "Til: " . $til,
    "Afhentning eller levering: " . $levering,
    "Timer: " . ($kraeverTimer ? (string) $timer : "-"),
    "Navn: " . $navn,
    "Telefon: " . $telefon,
    "E-mail: " . $email,
    "",
    "Besked:",
    $besked !== "" ? $besked : "-",
]);

send_mail("Forespørgsel om maskinleje fra sj-service.dk", $krop, $email);
svar(true);
