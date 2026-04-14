import './App.css';

function App() {
  return (
    <div className="container">
      
      {/* Lado esquerdo */}
      <div className="left"></div>

      {/* Lado direito */}
      <div className="right">
        <div className="login-box">
          
          <div className="logo">iFood Entregador</div>

          <h2>Fazer login</h2>

          <form>
            <label>Login</label>
            <input type="text" placeholder="Digite seu login..." />

            <label>Senha</label>
            <input type="password" placeholder="Digite sua senha..." />

            <button type="submit">ENTRAR</button>
          </form>

          <a href="#">Esqueci minha senha!</a>

        </div>
      </div>

    </div>
  );
}

export default App;