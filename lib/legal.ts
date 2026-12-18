// Estos campos se publican en las páginas legales. Usar solo datos del titular confirmados.
export const LEGAL = {
  brand: 'VNR.IAsolutions',
  ownerName: process.env.VNR_LEGAL_OWNER_NAME?.trim() || '',
  taxId: process.env.VNR_LEGAL_TAX_ID?.trim() || '',
  address: process.env.VNR_LEGAL_ADDRESS?.trim() || '',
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
