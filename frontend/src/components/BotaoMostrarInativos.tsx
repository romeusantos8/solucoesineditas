// Botão que alterna a lista entre os ativos (vista por defeito) e os inativos.
// Usado no cabeçalho das páginas com um campo "ativo" (funcionários, obras).

interface BotaoMostrarInativosProps {
  mostrandoInativos: boolean;
  onAlternar: () => void;
}

export default function BotaoMostrarInativos({
  mostrandoInativos,
  onAlternar,
}: BotaoMostrarInativosProps) {
  return (
    <button className="btn-secundario" onClick={onAlternar}>
      {mostrandoInativos ? "Ver ativos" : "Ver inativos"}
    </button>
  );
}
