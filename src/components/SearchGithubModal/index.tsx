import { FormEvent } from "react";
import Button from "../Button";
import "./styles.css";

type Props = {
  username: string;
  onUsernameChange: (value: string) => void;
  onSearch: () => void;
};

function SearchGithubModal({ username, onUsernameChange, onSearch }: Props) {
  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onSearch();
  }

  return (
    <section className="container mt30 mb30">
      <form className="search-github-modal" onSubmit={handleSubmit}>
        <h1>Encontre um perfil Github</h1>
        <input
          type="text"
          placeholder="Usuario Github"
          value={username}
          onChange={(e) => onUsernameChange(e.target.value)}
        />
        <Button text="Encontrar" type="submit" />
      </form>
    </section>
  );
}

export default SearchGithubModal;
