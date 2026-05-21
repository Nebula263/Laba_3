import { useState } from "react";
import { api, isAuthenticated, setToken } from "../api";

export function useAdminAuth(onMessage) {
  const [authed, setAuthed] = useState(isAuthenticated());
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });
  const [submitting, setSubmitting] = useState(false);

  async function login(e) {
    e.preventDefault();
    setSubmitting(true);
    onMessage(null);
    try {
      const response = await api.login(loginForm.username, loginForm.password);
      if (!response.token) throw new Error("Сервер не вернул токен");
      if (response.role !== "admin") {
        throw new Error("Вы не администратор. Доступ запрещён.");
      }
      setToken(response.token, response.role);
      setAuthed(true);
    } catch (err) {
      onMessage({ type: "error", text: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  function logout() {
    setToken(null);
    setAuthed(false);
    onMessage(null);
  }

  return { authed, loginForm, setLoginForm, submitting, login, logout };
}
