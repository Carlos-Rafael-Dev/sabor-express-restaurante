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
  return (
    <div className="card-admin">
      <img src={imagem} alt={nome} className="card-admin-img" />

      <div className="card-admin-body">
        <span className="badge-categoria">{categoria}</span>

        <h3>{nome}</h3>
        <p>{descricao}</p>

        <div className="card-admin-footer">
          <strong>R$ {preco.toFixed(2)}</strong>

          <button className="btn-editar" onClick={onEditar}>
            Editar
          </button>
        </div>
      </div>
    </div>
  );
}