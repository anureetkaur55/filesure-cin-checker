export const SEGMENT_HELP = Object.freeze({
  listing: 'L or U: whether the company was listed when this CIN was issued.',
  industry: 'National Industrial Classification code for the main activity declared when the CIN was issued.',
  state: 'State, or Registrar of Companies office, under which the company is registered.',
  year: 'Year the company was incorporated.',
  type: 'Legal class of the company.',
  registration: 'Six-digit number allotted by the Registrar.',
  prefix: 'Letter series of the LLP number. It carries no state or year information.',
  number: 'Serial digits within the letter series.',
})

export const SAMPLE_INPUT = [
  'L17110MH1973PLC019786',
  'u72900ka2015ptc123456',
  'AAA-1234',
  'U62099DC2026PTC123456',
  'U72900XX2015PTC123456',
  'L17110MH1973PLC01978',
  'AAA1234',
  'L17110MH1973PLC019786',
].join('\n')

export const DISCLAIMER =
  'Structural validation only. It does not confirm that an entity is registered, active or compliant. Check the MCA master data for that.'
