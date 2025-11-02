import React, { useMemo } from "react";

export default function RankingTable({ stores = [], actions = [], points = {} }) {
  // Calcula o ranking com memoização
  const ranking = useMemo(() => {
    if (!Array.isArray(stores) || !Array.isArray(actions) || !points) return [];

    // Calcula pontos totais por loja
    const rankingData = stores.map((store) => {
      const storeActions = actions.filter((a) => a?.storeId === store?.id);
      const totalPoints =
        storeActions.reduce((sum, a) => sum + (a?.points || 0), 0) +
        (points[store?.id] || 0);
      return { ...store, totalPoints };
    });

    // Ordena por pontos decrescente
    rankingData.sort((a, b) => (b.totalPoints || 0) - (a.totalPoints || 0));

    // Calcula posição considerando empates
    let lastPoints = null;
    let lastPosition = 0;
    rankingData.forEach((store, index) => {
      if (store.totalPoints === lastPoints) {
        store.position = lastPosition; // mesmo posto em caso de empate
      } else {
        store.position = index + 1;
        lastPosition = store.position;
        lastPoints = store.totalPoints;
      }
    });

    return rankingData;
  }, [stores, actions, points]);

  return (
    <div className="card">
      <h2>Ranking Final</h2>
      <table>
        <thead>
          <tr>
            <th>Posição</th>
            <th>Loja</th>
            <th>Pontuação Total</th>
          </tr>
        </thead>
        <tbody>
          {ranking.map((store) => (
            <tr key={store?.id}>
              <td>{store.position}</td>
              <td>{store?.name || "Sem nome"}</td>
              <td>{store?.totalPoints || 0}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
