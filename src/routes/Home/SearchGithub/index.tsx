import { useState } from "react";
import type { GitHubUser } from "../../../models/githubUser";
import { BASE_URL } from "../../../utils/system";
import * as githubService from "../../../services/github-service";
import SearchGithubModal from "../../../components/SearchGithubModal";
import "./styles.css";

function SearchGithub() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState<GitHubUser>();
  const [error, setError] = useState(false);

  function handleSearch() {
    if (!username.trim()) return;

    setUser(undefined);
    setError(false);

    githubService
      .findByUsername(username.trim())
      .then((response) => {
        setUser(response.data);
      })
      .catch(() => {
        setError(true);
      });
  }

  return (
    <div>
      <SearchGithubModal
        username={username}
        onUsernameChange={setUsername}
        onSearch={handleSearch}
      />

      {error && (
        <h2 className="search-github-error container">Erro ao buscar usuário</h2>
      )}

      {user && (
        <section className="github-profile-card container mb30">
          <div className="github-profile-card__avatar">
            <img src={user.avatar_url} alt={`Avatar de ${user.name}`} />
          </div>
          <div className="github-profile-card__info">
            <h2>Informações</h2>
            <table>
              <tbody>
                <tr>
                  <td>Perfil:</td>
                  <td>
                    <a
                      href={`${BASE_URL}/${username}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {`${BASE_URL}/${username}`}
                    </a>
                  </td>
                </tr>
                <tr>
                  <td>Seguidores:</td>
                  <td>{user.followers}</td>
                </tr>
                <tr>
                  <td>Localidade:</td>
                  <td>{user.location ?? "Não informada"}</td>
                </tr>
                <tr>
                  <td>Nome:</td>
                  <td>{user.name ?? "Não informado"}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}

export default SearchGithub;
