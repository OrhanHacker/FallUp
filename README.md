# Fallup – mobiele demo

Een Expo / React Native prototype voor Fallup met donkerblauw-gouden huisstijl.

## Wat zit erin?
- Home, Sport, Wallet, Transacties en Profiel
- Nederlands, Frans en Engels
- Fictief demo-saldo
- Gesimuleerde stortingen en opnames
- Fictieve sportselectie en demo-weddenschap
- Transactiegeschiedenis
- Geen echte betalingen, bankkoppelingen of echte weddenschappen

## Lokaal starten

1. Installeer Node.js (LTS): https://nodejs.org/
2. Installeer Expo Go op je telefoon.
3. Pak deze projectmap uit.
4. Open een terminal in de map `fallup`.
5. Voer uit:

```bash
npm install
npx expo start
```

6. Scan de QR-code met Expo Go (Android) of de Camera-app (iPhone).

Voor web-preview:

```bash
npx expo start --web
```

## Uploaden naar GitHub

1. Maak een nieuwe repository op https://github.com/new, bijvoorbeeld `fallup`.
2. Upload de bestanden uit deze map (de inhoud van de map, niet alleen de ZIP).
3. Of gebruik Git:

```bash
git init
git add .
git commit -m "Initial Fallup demo app"
git branch -M main
git remote add origin https://github.com/JOUW-GEBRUIKERSNAAM/fallup.git
git push -u origin main
```

Vervang `JOUW-GEBRUIKERSNAAM` door je eigen GitHub-gebruikersnaam.

## Belangrijk voor productie

Deze repository is uitsluitend een prototype. Er is geen backend, echte gebruikersauthenticatie, betaalprovider of sportsbook-koppeling. Activeer geen echte stortingen of weddenschappen zonder passende Belgische vergunningen, contracten, beveiligingsmaatregelen en goedgekeurde partners. Laat de juridische en technische architectuur vooraf beoordelen.
