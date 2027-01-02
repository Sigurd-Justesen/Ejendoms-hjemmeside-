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

$navn = tekst($data, "navn", 120);
$firma = tekst($data, "firma", 160);
$telefon = tekst($data, "telefon", 40);
$email = strtolower(tekst($data, "email", 160));
$ejendom = tekst($data, "ejendom", 200);
$besked = tekst($data, "besked", 4000);
$samtykke = ($data["samtykke"] ?? false) === true;

if ($navn === "" || $telefon === "" || $email === "" || $ejendom === "" || $besked === "" || !gyldig_email($email) || !$samtykke) {
    svar(false, 400);
}

rate_limit($email);

$krop = implode("\n", [
    "Ny henvendelse fra sj-service.dk",
    "",
    "Navn: " . $navn,
    "Firma eller forening: " . ($firma !== "" ? $firma : "-"),
    "Telefon: " . $telefon,
    "E-mail: " . $email,
    "Ejendom: " . $ejendom,
    "",
    "Besked:",
    $besked,
]);

send_mail("Henvendelse fra sj-service.dk", $krop, $email);
svar(true);
