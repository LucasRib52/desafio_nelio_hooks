import { Link } from "react-router-dom";
import Button from "../../../components/Button";
import "./styles.css";

function HomeBody() {
  return (
    <>
      <div className="home-body mb30 mt30">
        <h1>Desafio Github API</h1>
        <p>DevSuperior - Escola de programação</p>
      </div>
      <div className="botao-iniciar">
        <Link to="search-github">
          <Button text="Começar" />
        </Link>
      </div>
    </>
  );
}

export default HomeBody;
