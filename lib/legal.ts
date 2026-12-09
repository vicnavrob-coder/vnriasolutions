// Datos del titular para las páginas legales. Los campos vacíos no se muestran:
// rellena nombre legal, identificación fiscal y domicilio para cumplir la LSSI.
export const LEGAL = {
  brand: 'VNR IA Solutions',
  ownerName: '',
  taxId: '',
  address: '',
  email: 'VNR.IAsolutions@gmail.com',
  website: 'https://vnriasolutions.com',
  updated: '9 de diciembre de 2026',
};

// Países a los que se envían productos físicos (UE: IVA e IOSS de CJ)
export const SHIPPING_COUNTRIES = [
  'ES', 'PT', 'FR', 'DE', 'IT', 'NL', 'BE', 'LU', 'AT', 'IE',
  'SE', 'DK', 'FI', 'GR', 'MT', 'CY',
  'PL', 'CZ', 'HU', 'RO', 'BG', 'SK', 'SI', 'HR', 'EE', 'LV', 'LT',
] as const;
