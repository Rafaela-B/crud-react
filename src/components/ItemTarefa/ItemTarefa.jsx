import { useDispatch, useSelector } from 'react-redux';
import {
  excluirTarefa,
  iniciarEdicao,
  selecionarTarefaEmEdicao,
} from '../../store/slices/tarefasSlice';
import styles from './ItemTarefa.module.css';

function ItemTarefa({ tarefa }) {
  const dispatch = useDispatch();
  const tarefaEmEdicao = useSelector(selecionarTarefaEmEdicao);
  const estaEditando = tarefaEmEdicao?.id === tarefa.id;

  const classeItem = estaEditando
    ? `${styles.item} ${styles.editando}`
    : styles.item;

  return (
    <li className={classeItem}>
      <div className={styles.texto}>
        <strong className={styles.titulo}>{tarefa.titulo}</strong>
        {tarefa.descricao && (
          <p className={styles.descricao}>{tarefa.descricao}</p>
        )}
      </div>

      <div className={styles.acoes}>
        <button
          type="button"
          className={styles.botaoEditar}
          onClick={() => dispatch(iniciarEdicao(tarefa))}
        >
          Editar
        </button>
        <button
          type="button"
          className={styles.botaoExcluir}
          onClick={() => dispatch(excluirTarefa(tarefa.id))}
        >
          Excluir
        </button>
      </div>
    </li>
  );
}

export default ItemTarefa;