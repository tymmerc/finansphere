# FinanSphere v2 – Intelligent Personal Finance Assistant

Suite complète réunissant budget intelligent type Airtable, IA locale, connexion Trade Republic, et automatisations n8n.

## Architecture
```
frontend (Vite/React/Tailwind)
   ↕ REST/JSON
backend (Node/Express/TypeScript)
   ↕ gRPC-lite/HTTP
ai-service (FastAPI + numpy/sklearn)
   ↕
PostgreSQL (Railway)  ←→  n8n (cron/webhook/Discord/Calendar)
```

- **Frontend** : React + Tailwind + Recharts + Framer Motion (thème sombre/violet, cartes arrondies 2xl).
- **Backend** : Express TS, validation Zod, services budgétaires, score financier, webhooks n8n, Trade Republic.
- **AI Service** : FastAPI (allocate_budget, behavior_analysis, projections, emotion_tracker).
- **Automations n8n** : synchronisation Trade Republic, push allocations IA, résumés Discord, synchro calendrier.
- **Base de données** : PostgreSQL (Railway) ou Airtable (remplacer `query()` si besoin direc API).

## Démarrage rapide

### 1. Backend API
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
Expose sur `http://localhost:4000` (Vite proxie `/api` → backend).

Principaux endpoints :
- `GET /budget` – table Airtable-like.
- `POST /budget/allocate` – délègue à FinanAI.
- `GET /investments` + `/insights` – positions Trade Republic.
- `GET /finance/score` / `POST /finance/forecast|behavior|journal`.
- `POST /goals` – Smart Goals.
- `POST /webhooks/n8n` – réception des automatisations (secret `x-n8n-secret`).

### 2. AI microservice
```bash
cd ai-service
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
Expose `/allocate`, `/behavior`, `/projections`, `/emotion`.

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```
Interface Dashboard/Budget/Investments/News/Goals + formulaire d’allocation IA.

### 4. Base de données
- **Mode PostgreSQL (prod cible)** :
  ```
  export DATABASE_URL=postgresql://postgres:postgres@localhost:5432/finansphere
  psql $DATABASE_URL -f database/schema.sql
  ```
- **Mode MySQL (fallback local/VM)** :
  ```
  export DATABASE_URL=mysql://finan:finanpass@localhost:3306/finansphere
  export DB_CLIENT=mysql
  mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS finansphere CHARACTER SET utf8mb4;"
  mysql -u root -p finansphere < database/schema.mysql.sql
  ```
  Pense à installer la dépendance `mysql2` (déjà listée dans `package.json`) puis `npm install` dans `backend/`.

### 5. Automatisations n8n
Importer les fichiers JSON (`n8n/*.json`). Variables nécessaires :
- `N8N_SECRET` pour sécuriser les webhooks.
- `DISCORD_CHANNEL`, `GOOGLE_OAUTH2` selon connectors.

## FinanAI modules
- `allocate_budget.py` : pondération revenus vs objectifs, calcul savings rate.
- `behavior_analysis.py` : variance dépenses vs prévision, profil Conservateur/Équilibré/Agressif, % investissement recommandé.
- `projections.py` : régression linéaire + contributions pour horizon 6/12/24 mois.
- `emotion_tracker.py` : TextBlob pour relier humeur ↔ dépenses (stress index).

## Sécurité & déploiement
- **Backend** Railway (Docker or Node build). Configure secrets : `DATABASE_URL`, `AI_SERVICE_URL`, `N8N_WEBHOOK_SECRET`, `TRADEREPUBLIC_API_KEY`.
- **Frontend** Vercel (Vars : `VITE_API_URL`).
- **AI service** FastAPI sur VPS ou modal (pas d’OpenAI requis, modèle local). Si extension, remplacez TextBlob par modèle embarqué.
- **n8n** : VPS / Docker, webhooks publics appelant `/webhooks/n8n`.

## Étapes suivantes
1. Brancher vraie API Trade Republic ou simuler via n8n + CSV.
2. Étendre base de données (versions multi utilisateurs, audit log).
3. Ajouter authentification (Clerk/Auth0) + RBAC.
4. Couvrir par tests unitaires (Jest pour backend, Vitest pour frontend, pytest pour AI).
