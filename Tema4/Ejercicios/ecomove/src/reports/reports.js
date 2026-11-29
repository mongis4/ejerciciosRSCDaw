const redondear2 = (n) => Number(n.toFixed(2));

// 🔧 Arrow con llaves sin return → devolvía undefined. Sin llaves, el return es implícito.
export const totalRevenue = (history) =>
  redondear2(history.reduce((acc, h) => acc + h.price, 0));

export const revenueByType = (history) => {
  const totales = history.reduce((acc, h) => {
    acc[h.type] = (acc[h.type] ?? 0) + h.price;
    return acc; // en reduce, SIEMPRE devolver el acumulador
  }, {});
  // Redondear cada total: Object.entries → map → Object.fromEntries
  return Object.fromEntries(
    Object.entries(totales).map(([tipo, total]) => [tipo, redondear2(total)])
  );
};

export const topUsers = (history, n) => {
  // Map usuario → total gastado
  const porUsuario = history.reduce((mapa, h) => {
    mapa.set(h.user, (mapa.get(h.user) ?? 0) + h.price);
    return mapa;
  }, new Map());

  return [...porUsuario]
    .map(([user, total]) => ({ user, total: redondear2(total) }))
    .sort((a, b) => b.total - a.total)
    .slice(0, n);
};
