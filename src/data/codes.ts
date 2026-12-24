// Compiled from public company-registration guides, not an official MCA master list.
export const STATES: Record<string, string> = Object.fromEntries(
  ('AN:Andaman and Nicobar Islands,AP:Andhra Pradesh,AR:Arunachal Pradesh,AS:Assam,BR:Bihar,CH:Chandigarh,CT:Chhattisgarh,CG:Chhattisgarh,DD:Daman and Diu,DL:Delhi,DN:Dadra and Nagar Haveli,GA:Goa,GJ:Gujarat,HP:Himachal Pradesh,HR:Haryana,JH:Jharkhand,JK:Jammu and Kashmir,KA:Karnataka,KL:Kerala,LA:Ladakh,LD:Lakshadweep,MH:Maharashtra,ML:Meghalaya,MN:Manipur,MP:Madhya Pradesh,MZ:Mizoram,NL:Nagaland,OR:Odisha,OD:Odisha,PB:Punjab,PY:Puducherry,RJ:Rajasthan,SK:Sikkim,TG:Telangana,TS:Telangana,TN:Tamil Nadu,TR:Tripura,UP:Uttar Pradesh,UR:Uttarakhand,UT:Uttarakhand,UK:Uttarakhand,WB:West Bengal')
    .split(',').map(p => p.split(':')))

export const CLASSES: Record<string, string> = {
  PLC: 'Public limited company', PTC: 'Private limited company', OPC: 'One Person Company',
  NPL: 'Not-for-profit (Section 8) company', FTC: 'Subsidiary of a foreign company (private)',
  FLC: 'Financial lease company (public)', GOI: 'Government of India company',
  SGC: 'State government company', GAP: 'General association (public)', GAT: 'General association (private)',
  ULL: 'Public company with unlimited liability', ULT: 'Private company with unlimited liability'
}
