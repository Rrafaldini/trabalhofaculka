"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

type Role = "clinic" | "company";

type CandidateProfile = {
  id: string;
  alias: string;
  ageRange: string;
  supportLevel: string;
  strengths: string[];
  sensitivities: string[];
  preferredEnvironment: string;
  notes: string;
  updatedAt: string;
};

const APP_STORAGE_KEY = "autism-work-bridge-profiles";
const SESSION_STORAGE_KEY = "autism-work-bridge-session";

const roleLabels: Record<Role, string> = {
  clinic: "Equipe Clínica",
  company: "Empresa",
};

const users = {
  clinic: { email: "clinica@mvp.local", password: "clinica123" },
  company: { email: "empresa@mvp.local", password: "empresa123" },
};

const strengthOptions = [
  "Hiperfoco",
  "Concentração",
  "Organização",
  "Agilidade",
  "Memória detalhada",
  "Raciocínio lógico",
  "Criatividade",
  "Interesse em tecnologia",
];

const sensitivityOptions = [
  "Luz branca",
  "Barulho intenso",
  "Multidão",
  "Cores vibrantes",
  "Mudanças de rotina",
  "Ambiente sem pausas",
];

const mockProfiles: CandidateProfile[] = [
  {
    id: "p1",
    alias: "Candidato A",
    ageRange: "18-25",
    supportLevel: "Nível 1",
    strengths: ["Hiperfoco", "Interesse em tecnologia", "Raciocínio lógico"],
    sensitivities: ["Barulho intenso", "Multidão"],
    preferredEnvironment: "Espaço silencioso, rotina clara e comunicação direta.",
    notes:
      "Excelente desempenho em tarefas repetitivas e análise de padrões. Interesse em jogos digitais.",
    updatedAt: new Date().toISOString(),
  },
  {
    id: "p2",
    alias: "Candidato B",
    ageRange: "26-35",
    supportLevel: "Nível 2",
    strengths: ["Organização", "Memória detalhada", "Concentração"],
    sensitivities: ["Luz branca", "Mudanças de rotina"],
    preferredEnvironment: "Iluminação indireta e tarefas com planejamento semanal.",
    notes: "Boa adaptação para backoffice, qualidade e controle de processos.",
    updatedAt: new Date().toISOString(),
  },
];

function toggleInList(list: string[], value: string) {
  if (list.includes(value)) {
    return list.filter((item) => item !== value);
  }
  return [...list, value];
}

export default function Home() {
  const [activeRole, setActiveRole] = useState<Role>("clinic");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [loggedRole, setLoggedRole] = useState<Role | null>(() => {
    if (typeof window === "undefined") {
      return null;
    }

    const savedSession = localStorage.getItem(SESSION_STORAGE_KEY);
    if (savedSession === "clinic" || savedSession === "company") {
      return savedSession;
    }
    return null;
  });

  const [profiles, setProfiles] = useState<CandidateProfile[]>(() => {
    if (typeof window === "undefined") {
      return mockProfiles;
    }

    const savedProfiles = localStorage.getItem(APP_STORAGE_KEY);
    if (!savedProfiles) {
      return mockProfiles;
    }

    try {
      return JSON.parse(savedProfiles) as CandidateProfile[];
    } catch {
      return mockProfiles;
    }
  });

  const [alias, setAlias] = useState("");
  const [ageRange, setAgeRange] = useState("");
  const [supportLevel, setSupportLevel] = useState("Nível 1");
  const [selectedStrengths, setSelectedStrengths] = useState<string[]>([]);
  const [selectedSensitivities, setSelectedSensitivities] = useState<string[]>([]);
  const [extraStrength, setExtraStrength] = useState("");
  const [preferredEnvironment, setPreferredEnvironment] = useState("");
  const [notes, setNotes] = useState("");

  const [companySearch, setCompanySearch] = useState("");
  const [companyStrength, setCompanyStrength] = useState("");
  const [companySensitivityAvoid, setCompanySensitivityAvoid] = useState("");

  useEffect(() => {
    if (profiles.length > 0) {
      localStorage.setItem(APP_STORAGE_KEY, JSON.stringify(profiles));
    }
  }, [profiles]);

  function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const current = users[activeRole];

    if (email === current.email && password === current.password) {
      setLoggedRole(activeRole);
      localStorage.setItem(SESSION_STORAGE_KEY, activeRole);
      setAuthError("");
      setEmail("");
      setPassword("");
      return;
    }

    setAuthError("Credenciais inválidas para o perfil selecionado.");
  }

  function handleLogout() {
    setLoggedRole(null);
    localStorage.removeItem(SESSION_STORAGE_KEY);
    setAuthError("");
  }

  function handleClinicSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const mergedStrengths = extraStrength.trim()
      ? [...selectedStrengths, extraStrength.trim()]
      : selectedStrengths;

    const newProfile: CandidateProfile = {
      id: crypto.randomUUID(),
      alias: alias.trim(),
      ageRange: ageRange.trim(),
      supportLevel,
      strengths: mergedStrengths,
      sensitivities: selectedSensitivities,
      preferredEnvironment: preferredEnvironment.trim(),
      notes: notes.trim(),
      updatedAt: new Date().toISOString(),
    };

    setProfiles((previous) => [newProfile, ...previous]);

    setAlias("");
    setAgeRange("");
    setSupportLevel("Nível 1");
    setSelectedStrengths([]);
    setSelectedSensitivities([]);
    setExtraStrength("");
    setPreferredEnvironment("");
    setNotes("");
  }

  const filteredProfiles = useMemo(() => {
    return profiles.filter((profile) => {
      const bySearch =
        companySearch.trim().length === 0 ||
        profile.notes.toLowerCase().includes(companySearch.toLowerCase()) ||
        profile.strengths.some((item) =>
          item.toLowerCase().includes(companySearch.toLowerCase()),
        ) ||
        profile.alias.toLowerCase().includes(companySearch.toLowerCase());

      const byStrength =
        companyStrength.length === 0 || profile.strengths.includes(companyStrength);

      const bySensitivity =
        companySensitivityAvoid.length === 0 ||
        !profile.sensitivities.includes(companySensitivityAvoid);

      return bySearch && byStrength && bySensitivity;
    });
  }, [profiles, companySearch, companyStrength, companySensitivityAvoid]);

  return (
    <div className="page-shell">
      <div className="background-orb orb-a" aria-hidden="true" />
      <div className="background-orb orb-b" aria-hidden="true" />
      <main className="layout">
        <header className="hero fade-in-up">
          <p className="hero-badge">MVP Faculdade • Inclusão Produtiva</p>
          <h1>Conectando Neurodiversidade</h1>
          <p>
            Plataforma para conectar descrições clínicas de talentos autistas
            com demandas reais de contratação das empresas.
          </p>
        </header>

        {!loggedRole && (
          <section className="card fade-in-up" style={{ animationDelay: "0.12s" }}>
            <div className="role-switch">
              <button
                type="button"
                onClick={() => setActiveRole("clinic")}
                data-active={activeRole === "clinic"}
              >
                Acesso Clínica
              </button>
              <button
                type="button"
                onClick={() => setActiveRole("company")}
                data-active={activeRole === "company"}
              >
                Acesso Empresa
              </button>
            </div>

            <form className="grid-form" onSubmit={handleLogin}>
              <h2>Login {roleLabels[activeRole]}</h2>
              <p className="helper-text">
                Use as credenciais de demonstração: {users[activeRole].email} /{" "}
                {users[activeRole].password}
              </p>

              <label>
                Email
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Digite seu e-mail"
                />
              </label>

              <label>
                Senha
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Digite sua senha"
                />
              </label>

              {authError && <p className="error-text">{authError}</p>}

              <button className="primary-button" type="submit">
                Entrar
              </button>
            </form>
          </section>
        )}

        {loggedRole === "clinic" && (
          <section className="stack fade-in-up" style={{ animationDelay: "0.12s" }}>
            <div className="card card-header-row">
              <h2>Painel Clínico</h2>
              <button className="ghost-button" onClick={handleLogout}>
                Sair
              </button>
            </div>

            <form className="card grid-form" onSubmit={handleClinicSubmit}>
              <h3>Publicar Perfil de Candidato</h3>

              <label>
                Identificação anônima
                <input
                  required
                  value={alias}
                  onChange={(event) => setAlias(event.target.value)}
                  placeholder="Ex: Candidato C"
                />
              </label>

              <label>
                Faixa etária
                <input
                  required
                  value={ageRange}
                  onChange={(event) => setAgeRange(event.target.value)}
                  placeholder="Ex: 18-25"
                />
              </label>

              <label>
                Nível de suporte
                <select
                  value={supportLevel}
                  onChange={(event) => setSupportLevel(event.target.value)}
                >
                  <option>Nível 1</option>
                  <option>Nível 2</option>
                  <option>Nível 3</option>
                </select>
              </label>

              <div>
                <p className="field-title">Pontos fortes observados</p>
                <div className="chips-wrap">
                  {strengthOptions.map((option) => (
                    <button
                      key={option}
                      type="button"
                      className="chip"
                      data-selected={selectedStrengths.includes(option)}
                      onClick={() =>
                        setSelectedStrengths((previous) =>
                          toggleInList(previous, option),
                        )
                      }
                    >
                      {option}
                    </button>
                  ))}
                </div>
                <input
                  value={extraStrength}
                  onChange={(event) => setExtraStrength(event.target.value)}
                  placeholder="Adicionar outra característica"
                />
              </div>

              <div>
                <p className="field-title">Sensibilidades mapeadas</p>
                <div className="chips-wrap">
                  {sensitivityOptions.map((option) => (
                    <button
                      key={option}
                      type="button"
                      className="chip"
                      data-selected={selectedSensitivities.includes(option)}
                      onClick={() =>
                        setSelectedSensitivities((previous) =>
                          toggleInList(previous, option),
                        )
                      }
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <label>
                Ambiente recomendado
                <textarea
                  required
                  value={preferredEnvironment}
                  onChange={(event) => setPreferredEnvironment(event.target.value)}
                  placeholder="Ex: ambiente silencioso, luz indireta e tarefas previsíveis"
                />
              </label>

              <label>
                Observações clínicas profissionais
                <textarea
                  required
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="Descreva pontos de desenvolvimento e possibilidades de atuação"
                />
              </label>

              <button className="primary-button" type="submit">
                Publicar perfil
              </button>
            </form>

            <div className="card">
              <h3>Perfis publicados ({profiles.length})</h3>
              <p className="helper-text">
                Esses dados ficam salvos localmente para demonstração do MVP.
              </p>
            </div>
          </section>
        )}

        {loggedRole === "company" && (
          <section className="stack fade-in-up" style={{ animationDelay: "0.12s" }}>
            <div className="card card-header-row">
              <h2>Painel Empresa</h2>
              <button className="ghost-button" onClick={handleLogout}>
                Sair
              </button>
            </div>

            <div className="card grid-form">
              <h3>Buscar candidatos por aderência de perfil</h3>

              <label>
                Buscar por palavra-chave
                <input
                  value={companySearch}
                  onChange={(event) => setCompanySearch(event.target.value)}
                  placeholder="Ex: jogos, organização, tecnologia"
                />
              </label>

              <label>
                Força principal desejada
                <select
                  value={companyStrength}
                  onChange={(event) => setCompanyStrength(event.target.value)}
                >
                  <option value="">Qualquer</option>
                  {strengthOptions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Evitar sensibilidade crítica
                <select
                  value={companySensitivityAvoid}
                  onChange={(event) => setCompanySensitivityAvoid(event.target.value)}
                >
                  <option value="">Nenhuma</option>
                  {sensitivityOptions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="results-grid">
              {filteredProfiles.map((profile) => (
                <article className="card candidate-card" key={profile.id}>
                  <p className="helper-text">Atualizado: {new Date(profile.updatedAt).toLocaleString("pt-BR")}</p>
                  <h4>{profile.alias}</h4>
                  <p>
                    <strong>Faixa etária:</strong> {profile.ageRange} | <strong>{" "}
                    Suporte:</strong> {profile.supportLevel}
                  </p>
                  <p>
                    <strong>Pontos fortes:</strong> {profile.strengths.join(", ")}
                  </p>
                  <p>
                    <strong>Sensibilidades:</strong> {profile.sensitivities.join(", ")}
                  </p>
                  <p>
                    <strong>Ambiente recomendado:</strong> {profile.preferredEnvironment}
                  </p>
                  <p>
                    <strong>Resumo clínico:</strong> {profile.notes}
                  </p>
                </article>
              ))}
            </div>

            {filteredProfiles.length === 0 && (
              <div className="card">
                <p>Nenhum perfil encontrado com os filtros atuais.</p>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
