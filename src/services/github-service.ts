import axios from "axios";
import { BASE_URL } from "../utils/system";
import type { GitHubUser } from "../models/githubUser";

export function findByUsername(username: string) {
  return axios.get<GitHubUser>(`${BASE_URL}/${username}`);
}
