import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  adicionarTarefa,
  atualizarTarefa,
  cancelarEdicao,
  selecionarTarefaEmEdicao,
} from '../../store/slices/tarefasSlice';
import styles from './FormularioTarefa.module.css';

function FormularioTarefa() {
  const dispatch = useDispatch();
  const tarefaEmEdicao = useSelector(selecionarTarefaEmEdicao);

  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');

  // Quando clicar em "Editar", preenche o formulário com os dados da tarefa
  useEffect(() => {
    if (tarefaEmEdicao) {
      setTitulo(tarefaEmEdicao.titulo);
      setDescricao(tarefaEmEdicao.descricao);
    } else {
      setTitulo('');
      setDescricao('');
    }
  }, [tarefaEmEdicao]);

  function handleSubmit(event) {
    event.preventDefault();

    const tituloLimpo = titulo.trim();
    const descricaoLimpa = descricao.trim();
    if (!tituloLimpo) return;

    if (tarefaEmEdicao) {
      dispatch(
        atualizarTarefa({
          id: tarefaEmEdicao.id,
          titulo: tituloLimpo,
          descricao: descricaoLimpa,
        })
      );
    } else {
      dispatch(adicionarTarefa(tituloLimpo, descricaoLimpa));
    }

    setTitulo('');
    setDescricao('');
  }

  function handleCancelar() {
    dispatch(cancelarEdicao());
  }

  return (
    <form className={styles.formulario} onSubmit={handleSubmit}>
      <h2 className={styles.titulo}>
        {tarefaEmEdicao ? 'Editar tarefa' : 'Nova tarefa'}
      </h2>

      <div className={styles.campo}>
        <label htmlFor="titulo" className={styles.label}>
          Título
        </label>
        <input
          id="titulo"
          type="text"
          className={styles.input}
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Ex.: Estudar Redux Toolkit"
          required
        />
      </div>

      <div className={styles.campo}>
        <label htmlFor="descricao" className={styles.label}>
          Descrição
        </label>
        <textarea
          id="descricao"
          className={styles.textarea}
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          placeholder="Detalhes da tarefa (opcional)"
          rows={3}
        />
      </div>

      <div className={styles.acoes}>
        <button type="submit" className={styles.botaoPrimario}>
          {tarefaEmEdicao ? 'Salvar alterações' : 'Adicionar'}
        </button>
        {tarefaEmEdicao && (
          <button
            type="button"
            className={styles.botaoSecundario}
            onClick={handleCancelar}
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

export default FormularioTarefa;