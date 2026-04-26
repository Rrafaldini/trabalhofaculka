# Conectando Neurodiversidade (MVP Faculdade)

Plataforma MVP para conectar dois lados:

- Equipe clínica: descreve perfis de candidatos autistas com foco em habilidades e sensibilidades.
- Empresas: filtram perfis por características para ampliar contratações com aderência real.

## Objetivo do trabalho

Demonstrar como a descrição profissional clínica pode apoiar o recrutamento inclusivo, reduzindo barreiras para pessoas no espectro autista no mercado de trabalho.

## Funcionalidades implementadas

- Login por perfil (`clinica` e `empresa`).
- Painel clínico para publicar perfis anonimizados.
- Painel empresarial para filtrar candidatos por:
	- palavra-chave,
	- ponto forte desejado,
	- sensibilidade a evitar.
- Dados persistidos localmente (via `localStorage`) para demonstração rápida do MVP.

## Credenciais de demonstração

- Clínica:
	- Email: `clinica@mvp.local`
	- Senha: `clinica123`
- Empresa:
	- Email: `empresa@mvp.local`
	- Senha: `empresa123`

## Rodando localmente

```bash
npm install
npm run dev
```

Abra `http://localhost:3000` no navegador.

## Deploy na Vercel

1. Suba este repositorio no GitHub.
2. Acesse [vercel.com](https://vercel.com) e clique em `Add New Project`.
3. Importe o repositorio.
4. Mantenha as configurações padrão de projeto Next.js.
5. Clique em `Deploy`.

Pronto: a plataforma fica online com URL pública da Vercel.

## Próximos passos sugeridos para evolução

- Substituir `localStorage` por banco real (Supabase ou Firebase).
- Autenticação segura com perfis separados por organização.
- Módulo de vagas, matching automático e trilha de acompanhamento clínico.
