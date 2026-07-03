# 🕹️ Rumb Lab

**Rumb Lab** és un laboratori interactiu dissenyat per entrenar els reflexos professionals dels candidats i optimitzar el seu currículum. La dinàmica del joc consisteix a classificar targetes ràpidament per detectar clixés buits ("fum corporatiu") que s'han d'evitar i identificar fites d'alt impacte o habilitats tècniques que faciliten la indexació del perfil en els sistemes de filtratge ATS.

---

## 🚀 Com començar en local

### Requisits previs
- Tenir instal·lat **[Node.js](https://nodejs.org/)** (versió 18 o superior recomanada).

### Com arrencar el joc
Dins de la carpeta del projecte, pots triar una d'aquestes dues opcions:

1. **Fent doble clic** al fitxer executable `run.bat` (només per a Windows).
2. **Mitjançant consola/terminal**:
   ```bash
   # Engega el servidor estàtic en local
   node server.js
   ```
   Un cop engegat, obre el navegador a [http://localhost:8080](http://localhost:8080).

---

## 📊 Gestió de la Base de Dades (Excel a JS)

La base de dades amb les targetes i els micro-aprenentatges (feedbacks) es gestiona en un full de càlcul de Microsoft Excel per a una edició visual i col·laborativa més senzilla.

- **Arxiu de dades editable**: [www/bd/Rumb Lab.xlsx](file:///z:/Projectes%20Antigravity/Rumb%20Lab/www/bd/Rumb%20Lab.xlsx) (conté pestanyes per a cada idioma `CAT`, `ES`, `EN` i categories).
- **Arxiu de dades de l'App**: [www/data.js](file:///z:/Projectes%20Antigravity/Rumb%20Lab/www/data.js) (llegit directament pel joc al navegador).

### Com compilar la base de dades si fas canvis a l'Excel:
Perquè els canvis de l'arxiu `.xlsx` es reflecteixin a l'aplicació, has d'executar l'script de compilació:

```bash
# 1. Instal·la les dependències de compilació (només la primera vegada)
npm install

# 2. Executa la compilació de la base de dades
npm run build-db
```
*Aquest script llegeix l'Excel, normalitza les columnes de les diferents llengües i categories, i genera automàticament el fitxer `www/data.js`.*

---

## 🛠️ Arquitectura i Estructura del Projecte

El projecte ha estat dissenyat per ser extremadament lleuger, net i fàcil de desplegar com a aplicació estàtica (sense dependències complexes de framework en producció):

```text
├── www/
│   ├── bd/
│   │   └── Rumb Lab.xlsx    # Full de càlcul de gestió de targetes/dades
│   ├── css/
│   │   └── style.css        # Disseny visual del joc
│   ├── img/                 # Logotips i recursos gràfics
│   ├── js/
│   │   └── game.js          # Lògica del joc en Vanilla JS (estat, swipes, timer)
│   ├── data.js              # Base de dades compilada en format JSON/JS
│   └── index.html           # Estructura HTML i punt d'entrada del joc
├── compile_db.js            # Script compilador (Excel -> JS)
├── package.json             # Dependències de desenvolupament i scripts de npm
├── run.bat                  # Script ràpid d'execució en local per a Windows
├── server.js                # Servidor estàtic de Node.js (sense dependències)
└── README.md                # Documentació del projecte
```

### Detalls importants per a desenvolupadors:
- **Sin dependències en producció**: El frontend del joc s'executa 100% amb Vanilla JS, HTML5 i CSS3 natius. Això fa que sigui ideal per a allotjar-lo directament a GitHub Pages, Vercel, Firebase Hosting o incrustar-lo fàcilment dins d'una APK/WebView.
- **Multilingüe**: El joc suporta Català (`cat`), Castellà (`es`) i Anglès (`en`). El canvi d'idioma es fa traduint dinàmicament els nodes que tenen l'atribut `data-i18n` basant-se en els diccionaris definits al fitxer `js/game.js`.
- **Estructura de targetes a l'Excel**:
  - Cada pestanya del full de càlcul utilitza el format `(IDIOMA) Categoria` (Ex: `(CAT) Transversal`, `(ES) Tecnologia, oficina digita`).
  - La columna `Type`/`Tipo`/`Tipus` s'ha de marcar amb les icones `✗ Avoid` / `✗ Evitar` o `✓ Include` / `✓ Incloure` perquè el compilador assigni el valor correcte de classificació (`0` o `1`).
