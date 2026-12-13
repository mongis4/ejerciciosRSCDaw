export const tarifas = {
  normal: (minutos) => Math.ceil(minutos / 60) * 2, // tu cálculo
  residente: () => 1,
  nocturna: (minutos) => Math.min(8, Math.ceil(minutos / 60) * 1.5), // tu cálculo
};
