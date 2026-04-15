const XLSX = require('xlsx');

export function readExcel(filePath: string, sheetName: string) {
  const workbook = XLSX.readFile(filePath);

  const sheet = workbook.Sheets[sheetName];

  // ✅ FIX: Validate sheet
  if (!sheet) {
    throw new Error(`❌ Sheet "${sheetName}" not found in ${filePath}`);
  }

  return XLSX.utils.sheet_to_json(sheet);
}