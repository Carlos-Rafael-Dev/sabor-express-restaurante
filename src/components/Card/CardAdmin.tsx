type CardAdminProps = {
  id: string;
  imagem: string;
  nome: string;
  descricao: string;
  preco: number;
  categoria: string;
  onEditar?: () => void;
};

export function CardAdmin({
  imagem,
  nome,
  descricao,
  preco,
  categoria,
  onEditar,
}: CardAdminProps) {
  const precoFormatado = `R$ ${preco.toFixed(2).replace(".", ",")}`;

  return (
    <article className="card-admin">
      <div className="card-admin__media">
        <img src={imagem} alt={nome} className="card-admin-img" />
        <span className="badge-categoria">{categoria}</span>
      </div>

      <div className="card-admin-body">
        <div className="card-admin__topo">
          <h3 title={nome}>{nome}</h3>
          <strong className="card-admin__preco">{precoFormatado}</strong>
        </div>

        <p className="card-admin__descricao" title={descricao}>
          {descricao}
        </p>

        {onEditar && (
          <div className="card-admin-footer">
            <button
              type="button"
              className="btn-editar"
              onClick={onEditar}
              aria-label={`Editar ${nome}`}
              title="Editar item"
            >
              Editar
            </button>
          </div>
        )}
      </div>
    </article>
  );
}