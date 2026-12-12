# 🍔 Burger House – Express Bestellung

Eine interaktive und responsive Webanwendung zur digitalen Bestellung von Speisen. Das Projekt ermöglicht es Nutzern, Gerichte aus verschiedenen Kategorien auszuwählen, diese im Warenkorb zu verwalten und eine Bestellung abzuschließen.

🌐 **Live-Demo:** [Burger House – Express Bestellung](https://denis-maier.developerakademie.net/bestellapp/index.html)

📁 **GitHub Repository:** [DeRusOfficial / Bestellapp](https://github.com/DeRusOfficial/Bestellapp)

---

## 📋 Projektbeschreibung

Burger House ist eine browserbasierte Bestellapp für ein fiktives Restaurant, das verschiedene Speisen aus den Kategorien Burger, Pizza und Salat anbietet.

Die Anwendung bildet einen digitalen Bestellprozess ab und ermöglicht eine intuitive Verwaltung der ausgewählten Produkte.

Besonderer Wert wurde auf eine übersichtliche Gestaltung, eine strukturierte Code-Organisation und eine benutzerfreundliche Bedienung gelegt.

## ✨ Features

- **Dynamische Speisekarte:** Darstellung verschiedener Speisen, unterteilt in Burger, Pizza und Salat.
- **Produktauswahl:** Speisen können ausgewählt und dem Warenkorb hinzugefügt werden.
- **Interaktiver Warenkorb:** Produkte können hinzugefügt, in ihrer Anzahl angepasst oder vollständig entfernt werden.
- **Automatische Preisberechnung:** Dynamische Berechnung von Zwischensumme, Lieferkosten und Gesamtbetrag.
- **Local Storage:** Speicherung des aktuellen Warenkorbzustands im Browser, sodass die Auswahl auch nach einem Neuladen der Seite erhalten bleibt.
- **Bestellbestätigung:** Visuelle Bestätigung nach Abschluss des Bestellvorgangs über einen Dialog.
- **Responsive Design:** Anpassung der Benutzeroberfläche an Desktop-, Tablet- und Smartphone-Bildschirme.

## 🛠️ Technologien

| Technologie | Verwendung |
|---|---|
| HTML5 | Semantischer Aufbau und Strukturierung der Webseite |
| CSS3 | Gestaltung, Layout und responsive Darstellung |
| JavaScript | Dynamische Inhalte, Warenkorb- und Bestelllogik |
| Local Storage | Persistente Speicherung der Speisenauswahl im Browser |

Zusätzlich kommen CSS Custom Properties (CSS-Variablen), Flexbox und Media Queries zum Einsatz.

## 📂 Projektstruktur

Das Projekt ist in verschiedene Verzeichnisse aufgeteilt, um eine übersichtliche Trennung zwischen Ressourcen, JavaScript-Funktionalitäten und CSS-Komponenten zu ermöglichen.

```text
Bestellapp/
│
├── assets/
│   ├── fonts/
│   ├── icons/
│   └── img/
│
├── js/
│   ├── mealsDatabase.js
│   ├── templates.js
│   ├── functional.js
│   └── dialog.js
│
├── styles/
│   ├── variables/
│   │   └── _variables.css
│   │
│   ├── header/
│   │   └── _header.css
│   │
│   ├── main/
│   │   └── _main.css
│   │
│   ├── footer/
│   │   └── _footer.css
│   │
│   ├── dialog/
│   │   └── _dialog.css
│   │
│   └── menu/
│       └── _menu.css
│
├── .gitignore
├── index.html
├── script.js
└── styles.css
```

### Erläuterung der Verzeichnisse

**assets/**

Enthält die statischen Ressourcen der Anwendung:
- `fonts/` – Eingebundene Schriftarten.
- `icons/` – Icons und grafische Elemente.
- `img/` – Bilder für Restaurant, Speisekarte und Produkte.

**js/**

Enthält die JavaScript-Dateien, die für die Funktionalität der Anwendung verantwortlich sind:
- `mealsDatabase.js` – Zentrale Datenstruktur mit Speisekategorien und den dazugehörigen Produkten.
- `templates.js` – HTML-Templates zur dynamischen Darstellung von Kategorien, Speisen, Warenkorbpositionen und Preisübersichten.
- `functional.js` – Funktionen zur Verwaltung des Warenkorbs, Mengenanpassung, Preisberechnung und Bestellabwicklung.
- `dialog.js` – Steuerung des Bestätigungsdialogs.

**styles/**

Enthält die modular aufgebauten CSS-Dateien:
- `variables/` – Zentrale Definition der Farbvariablen.
- `header/` – Gestaltung des Headers.
- `main/` – Gestaltung des Hauptbereichs, der Speisekarte und des Warenkorbs.
- `footer/` – Gestaltung des Footers.
- `dialog/` – Gestaltung des Bestätigungsdialogs.
- `menu/` – Gestaltung der Navigation.

**index.html**

Definiert die HTML-Grundstruktur und bindet die benötigten CSS- und JavaScript-Dateien ein.

**script.js**

Enthält die Initialisierung der Anwendung und grundlegende Funktionen zum Laden und Darstellen der Inhalte.

**styles.css**

Enthält übergreifende Gestaltungselemente und responsive Anpassungen für unterschiedliche Bildschirmgrößen.

## 🧩 Technische Umsetzung

### 1. BEM – Block Element Modifier

Für die Benennung der CSS-Klassen wird das BEM-Modell (Block Element Modifier) verwendet.

BEM ermöglicht eine strukturierte und nachvollziehbare Organisation der CSS-Klassen und unterstützt die modulare Gestaltung einzelner Komponenten.

Die Namenskonvention besteht aus drei Bestandteilen:

- **Block:** Eine eigenständige Komponente, beispielsweise `header`, `basket` oder `footer`.
- **Element:** Ein Bestandteil eines Blocks, der durch zwei Unterstriche (`__`) gekennzeichnet wird.
- **Modifier:** Eine Variante oder ein Zustand eines Blocks beziehungsweise Elements, gekennzeichnet durch zwei Bindestriche (`--`).

#### Beispiele aus dem Projekt

**Header:**

```css
.header { }
.header__logo { }
.header__hamburger { }
.header__hamburger_line { }
```

**Warenkorb:**

```css
.basket { }
.basket__header { }
.basket__content { }
.basket__content_positions { }
.basket__content_button { }
```

**Footer:**

```css
.footer { }
.footer__nav { }
.footer__nav_link { }
```

**Dialog:**

```css
.dialog { }
.dialog__btn { }
.dialog__icon { }
.dialog__header { }
.dialog__text { }
```

Die Beispiele zeigen, wie die einzelnen Elemente anhand ihrer Klassennamen den jeweiligen Komponenten zugeordnet werden.

#### Vorteile der BEM-Methode

- **Übersichtlichkeit:** Eindeutige Zuordnung von CSS-Regeln zu den jeweiligen Komponenten.
- **Wartbarkeit:** Änderungen können gezielt an einzelnen Elementen vorgenommen werden.
- **Wiederverwendbarkeit:** Komponenten lassen sich unabhängig voneinander gestalten.
- **Vermeidung von Namenskonflikten:** Eine einheitliche Namenskonvention reduziert Überschneidungen zwischen CSS-Klassen.
- **Skalierbarkeit:** Die CSS-Struktur bleibt auch bei Erweiterungen nachvollziehbar.

Ergänzend werden allgemeine Utility-Klassen wie `visible`, `not-visible` und `height-128` verwendet, um wiederkehrende Gestaltungs- und Zustandsregeln zentral abzubilden.

### 2. Modulare CSS-Architektur

Die CSS-Dateien sind nach Funktionsbereichen und Komponenten aufgeteilt.

Statt sämtliche Gestaltungsregeln in einer einzigen Datei zu verwalten, werden die einzelnen Bereiche separat definiert.

Die zentrale HTML-Datei bindet die benötigten Stylesheets ein.

Ein weiterer Bestandteil ist die Verwendung von CSS Custom Properties zur zentralen Verwaltung von Farben.

Beispiel aus `_variables.css`:

```css
:root {
    --main-color: #E76C1F;
    --secondary-color: #FDEADC;
    --details-color: #FFFFFF;
    --font-color: #363534;
    --basket-color: #363534;
}
```

Dadurch können zentrale Designwerte angepasst werden, ohne einzelne CSS-Regeln manuell ändern zu müssen.

### 3. JavaScript und dynamische Inhalte

Die Anwendung nutzt JavaScript, um Inhalte dynamisch zu erzeugen und Benutzerinteraktionen zu verarbeiten.

Die Speisekarte wird anhand einer zentralen Datenstruktur aufgebaut.

Die HTML-Templates in `templates.js` erzeugen die Darstellung der Kategorien, Speisen und Warenkorbpositionen.

Die funktionalen Abläufe werden in `functional.js` verarbeitet.

Hierzu gehören insbesondere:
- Hinzufügen und Entfernen von Produkten.
- Anpassung der Produktmengen.
- Dynamische Aktualisierung des Warenkorbs.
- Berechnung der Bestellkosten.
- Aktualisierung der Bestellübersicht.

### 4. Speicherung mit Local Storage

Zur Speicherung der Speisenauswahl wird die Browser-Technologie `localStorage` verwendet.

Die Produktdaten werden mithilfe von `JSON.stringify()` gespeichert und beim erneuten Aufruf mit `JSON.parse()` ausgelesen.

Dadurch bleibt der aktuelle Warenkorbzustand auch nach einem Neuladen der Webseite erhalten.

### 5. Responsive Webdesign

Die Anwendung ist für unterschiedliche Bildschirmgrößen optimiert.

Mithilfe von CSS Media Queries werden Layout, Abstände und Komponenten abhängig von der verfügbaren Bildschirmbreite angepasst.

Dabei werden unter anderem folgende Bereiche berücksichtigt:
- Header und Navigation.
- Darstellung der Speisen.
- Positionierung und Darstellung des Warenkorbs.
- Footer und Dialogfenster.

## 🚀 Installation und lokale Ausführung

Um das Projekt lokal auszuführen, sind folgende Schritte erforderlich:

1. Repository klonen:

```bash
git clone https://github.com/DeRusOfficial/Bestellapp.git
```

2. In das Projektverzeichnis wechseln:

```bash
cd Bestellapp
```

3. Die `index.html` im Browser öffnen.

Alternativ kann ein lokaler Entwicklungsserver verwendet werden.

Es sind keine zusätzlichen Paketinstallationen erforderlich.

## 🎯 Projektziele und Lernerfahrungen

Im Rahmen dieses Projekts wurden insbesondere folgende Kenntnisse praktisch angewendet und vertieft:

- Strukturierung semantischer HTML5-Elemente.
- Gestaltung responsiver Benutzeroberflächen mit CSS3.
- Anwendung des BEM-Modells zur strukturierten CSS-Klassennamensgebung.
- Aufbau einer modularen CSS-Architektur.
- Verwendung von CSS Custom Properties.
- Dynamische HTML-Erzeugung mit JavaScript-Templates.
- DOM-Manipulation und Event-Handling.
- Verwaltung komplexer Datenstrukturen.
- Speicherung und Abruf von Daten über Local Storage.
- Umsetzung interaktiver Benutzeroberflächen.

## 👨‍💻 Autor

**DeRusOfficial**

GitHub: [@DeRusOfficial](https://github.com/DeRusOfficial)