import styles from './App.module.css';
import FormularioTarefa from './components/FormularioTarefa/FormularioTarefa';
import ListaTarefas from './components/ListaTarefas/ListaTarefas';

function App() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.titulo}>Cadastro de Tarefas</h1>
        <p className={styles.subtitulo}>CRUD com React, Redux Toolkit e CSS Modules</p>
      </header>

      <main className={styles.conteudo}>
        <FormularioTarefa />
        <ListaTarefas />
      </main>
    </div>
  );
}

export default App;