
# Sistema de Gestão de Termos (Sem BD) — Next.js + Vercel Blob

**Stack:** Next.js (App Router) • Tailwind CSS • UI simples (tipo shadcn) • Vercel Blob (PDF + JSON) • Login básico

## ✨ Funcionalidades
- Login básico (Utilizador **Admin**, senha **SenhaSuperSecreta!!**)
- CRUD de termos (entrega/devolução)
- Upload real de PDF para Vercel Blob
- Armazenamento de dados em **JSON** no Vercel Blob (sem base de dados)
- Listagem, pesquisa, edição, eliminação
- Visualização do PDF no navegador

## 🚀 Deploy rápido
1. **Fork/Clone** este repositório no GitHub
2. No **Vercel**, crie um novo projeto a partir do seu repo
3. Em **Settings → Environment Variables**, adicione:
   - `BLOB_READ_WRITE_TOKEN` = (obtenha em Vercel → Storage → Blob → Create Token)
4. Faça **Deploy**

> Dica: para desenvolvimento local, crie um ficheiro `.env.local` na raiz:
>
> ```env
> BLOB_READ_WRITE_TOKEN=SEU_TOKEN
> NEXT_PUBLIC_BASE_URL=http://localhost:3000
> ```

## 🔒 Login
- Utilizador: `Admin`
- Senha: `SenhaSuperSecreta!!`

## 📦 Endpoints principais
- `POST /api/auth/login` → cria cookie de sessão
- `POST /api/auth/logout` → termina sessão
- `GET /api/termos` → lista termos
- `POST /api/termos` → cria termo (aceita **multipart/form-data** com `file`)
- `GET /api/termos/:id` → detalhe
- `PUT /api/termos/:id` → atualiza (aceita **multipart/form-data** com `file`)
- `DELETE /api/termos/:id` → apaga (remove JSON e PDF)

## ⚙️ Scripts
```bash
npm install
npm run dev
npm run build && npm start
```

---
_Gerado em 2026-02-17T13:39:26.519577_
