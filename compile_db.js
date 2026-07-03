const fs = require('fs');
const XLSX = require('xlsx');

const workbook = XLSX.readFile('www/bd/Rumb Lab.xlsx');

const langMap = {
  'CAT': 'cat',
  'ES': 'es',
  'EN': 'en'
};

const categoryMap = {
  'transversal': 'transversal',
  'comptabilitat, finances i': 'comptabilitat',
  'comptabilitat, finances i ': 'comptabilitat',
  'tecnologia, oficina digita': 'tecnologia',
  'tecnologia, oficina digit': 'tecnologia',
  'vendes, màrqueting, logíst': 'vendes',
  'vendes, màrqueting, logís': 'vendes',
  'gestió i prevenció e risco': 'riscos',
  'gestió i prevenció e risc': 'riscos',
  'productivitat, eficiència ': 'productivitat',
  'productivitat, eficiència': 'productivitat',
  'bones pràctiques cerca de ': 'cerca',
  'bones pràctiques cerca de': 'cerca'
};

const rumbData = {
  cat: {},
  es: {},
  en: {}
};

for (const sheetName of workbook.SheetNames) {
  // Parse language and category from sheet name, e.g. "(CAT) Transversal"
  const match = sheetName.match(/^\((CAT|ES|EN)\)\s*(.*)$/i);
  if (!match) {
    console.log(`Skipping sheet: ${sheetName}`);
    continue;
  }

  const langCode = match[1].toUpperCase();
  const langKey = langMap[langCode];
  const rawCat = match[2].trim().toLowerCase();
  const catKey = categoryMap[rawCat] || rawCat;

  const sheet = workbook.Sheets[sheetName];
  const rows = XLSX.utils.sheet_to_json(sheet);

  const items = [];

  for (const row of rows) {
    // Find concept column
    const concept = row['Concept (Card)'] || row['Concept'] || row['Concepto (Tarjeta)'] || row['Concepto'] || row['Concepte (Targeta)'] || row['Concepte'];
    // Find type column
    const typeVal = row['Type'] || row['Tipo'] || row['Tipus'];
    // Find feedback column
    const feedback = row['Motive / Feedback for the game'] || row['Motivo / Feedback para el juego'] || row['Motiu / Feedback per al joc'];

    if (!concept) continue;

    // Normalize typeVal (1 = Include, 0 = Avoid)
    let isInclude = 0;
    if (typeVal) {
      const typeStr = typeVal.toString().toLowerCase();
      if (typeStr.includes('incl') || typeStr.includes('✓')) {
        isInclude = 1;
      }
    }

    // Clean up quotes around concept if any
    let cleanConcept = concept.toString().trim();
    if (cleanConcept.startsWith('"') && cleanConcept.endsWith('"')) {
      cleanConcept = cleanConcept.substring(1, cleanConcept.length - 1).trim();
    }

    items.push({
      c: cleanConcept,
      i: isInclude,
      f: feedback ? feedback.toString().trim() : ''
    });
  }

  if (!rumbData[langKey]) {
    rumbData[langKey] = {};
  }
  rumbData[langKey][catKey] = items;
}

// Generate the JS file content
const jsContent = `window.RUMB_DATA = ${JSON.stringify(rumbData, null, 2)};\n`;
fs.writeFileSync('www/data.js', jsContent, 'utf-8');
console.log('Successfully compiled Excel to www/data.js');
