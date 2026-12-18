import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  itens: [],
  tarefaEmEdicao: null, // guarda a tarefa que está sendo editada (ou null)
};

const tarefasSlice = createSlice({
  name: 'tarefas',
  initialState,
  reducers: {
    // CREATE
    adicionarTarefa: {
      reducer(state, action) {
        state.itens.push(action.payload);
      },
      prepare(titulo, descricao) {
        return {
          payload: {
            id: nanoid(),
            titulo,
            descricao,
            criadaEm: new Date().toISOString(),
          },
        };
      },
    },

    // UPDATE
    atualizarTarefa(state, action) {
      const { id, titulo, descricao } = action.payload;
      const tarefa = state.itens.find((t) => t.id === id);
      if (tarefa) {
        tarefa.titulo = titulo;
        tarefa.descricao = descricao;
      }
      state.tarefaEmEdicao = null;
    },

    // DELETE
    excluirTarefa(state, action) {
      const id = action.payload;
      state.itens = state.itens.filter((t) => t.id !== id);
      if (state.tarefaEmEdicao && state.tarefaEmEdicao.id === id) {
        state.tarefaEmEdicao = null;
      }
    },

    // Controle do modo de edição
    iniciarEdicao(state, action) {
      state.tarefaEmEdicao = action.payload;
    },
    cancelarEdicao(state) {
      state.tarefaEmEdicao = null;
    },
  },
});

export const {
  adicionarTarefa,
  atualizarTarefa,
  excluirTarefa,
  iniciarEdicao,
  cancelarEdicao,
} = tarefasSlice.actions;

// READ (selectors, usados com useSelector)
export const selecionarTarefas = (state) => state.tarefas.itens;
export const selecionarTarefaEmEdicao = (state) => state.tarefas.tarefaEmEdicao;

export default tarefasSlice.reducer;