import { useSelector } from 'react-redux';
import { selecionarTarefas } from '../../store/slices/tarefasSlice';
import ItemTarefa from '../ItemTarefa/ItemTarefa';
import styles from './ListaTarefas.module.css';

function ListaTarefas() {
  const tarefas = useSelector(selecionarTarefas);

  return (
    <section className={styles.secao}>
      <h2 className={styles.titulo}>
        Tarefas <span className={styles.contador}>{tarefas.length}</span>
      </h2>

      {tarefas.length === 0 ? (
        <p className={styles.vazio}>Nenhuma tarefa cadastrada ainda.</p>
      ) : (
        <ul className={styles.lista}>
          {tarefas.map((tarefa) => (
            <ItemTarefa key={tarefa.id} tarefa={tarefa} />
          ))}
        </ul>
      )}
    </section>
  );
}

export default ListaTarefas;