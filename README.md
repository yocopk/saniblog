# SaniBlog

Un mini blog project costruito con **Next.js 16** e **Sanity CMS** per dimostrare l'utilizzo di un headless CMS moderno.

## 🚀 Features

- ✅ Homepage con lista di blog posts
- ✅ Pagina dettaglio per ogni post
- ✅ Immagini ottimizzate con Next.js Image
- ✅ Gestione autori e categorie
- ✅ Rich text editor con Portable Text
- ✅ Sanity Studio integrato
- ✅ Design responsive con Tailwind CSS
- ✅ Dark mode

## 📋 Prerequisiti

- Node.js 18+ installato
- Un account Sanity (gratuito)

## 🛠️ Setup

1. **Installa le dipendenze:**

   ```bash
   npm install
   ```

2. **Configura Sanity:**

   Il progetto è già configurato con Sanity. Assicurati che il file `sanity/env.ts` contenga i tuoi dati:
   - `projectId`: il tuo Sanity project ID
   - `dataset`: il nome del tuo dataset (default: "production")

3. **Avvia il progetto in sviluppo:**

   ```bash
   npm run dev
   ```

4. **Accedi a Sanity Studio:**

   Vai su [http://localhost:3000/studio](http://localhost:3000/studio) per accedere al CMS e iniziare a creare contenuti.

## 📝 Struttura del Progetto

```
saniblog/
├── app/
│   ├── components/
│   │   ├── PostCard.tsx          # Card per anteprima post
│   │   └── PortableTextComponents.tsx  # Stili per rich text
│   ├── posts/
│   │   └── [slug]/
│   │       └── page.tsx          # Pagina dettaglio post
│   ├── studio/                   # Sanity Studio
│   ├── layout.tsx                # Layout principale
│   └── page.tsx                  # Homepage
├── sanity/
│   ├── schemaTypes/              # Schema Sanity
│   │   ├── postType.ts           # Schema per i post
│   │   ├── authorType.ts         # Schema per gli autori
│   │   ├── categoryType.ts       # Schema per le categorie
│   │   └── blockContentType.ts   # Schema per rich text
│   └── lib/
│       ├── client.ts             # Client Sanity
│       └── image.ts              # Helper per immagini
└── sanity.config.ts              # Configurazione Sanity
```

## 🎨 Utilizzo

### Creare il primo post

1. Vai su `/studio`
2. Accedi con il tuo account Sanity
3. Crea un autore in "Author"
4. Crea una o più categorie in "Category"
5. Crea un post in "Post" compilando:
   - Titolo
   - Slug (generato automaticamente)
   - Autore
   - Immagine principale
   - Categorie
   - Data di pubblicazione
   - Contenuto

### Visualizzare i post

- Homepage (`/`): mostra tutti i post in una griglia
- Dettaglio post (`/posts/[slug]`): mostra il contenuto completo di un post

## 🔧 Tecnologie Utilizzate

- **Next.js 16**: Framework React con App Router
- **Sanity CMS**: Headless CMS per gestire i contenuti
- **TypeScript**: Type safety
- **Tailwind CSS**: Styling
- **next-sanity**: Integrazione Sanity per Next.js
- **Portable Text**: Rich text editor di Sanity

## 📚 Schema Sanity

Il progetto include 4 schemi principali:

1. **Post**: articoli del blog con titolo, slug, immagine, autore, categorie e contenuto
2. **Author**: autori con nome, immagine e biografia
3. **Category**: categorie per organizzare i post
4. **Block Content**: schema per il rich text editor

## 🌟 Caratteristiche Dimostrate

- **Fetching dei dati da Sanity**: utilizzo di query GROQ per recuperare post con relazioni
- **Image optimization**: gestione immagini con `next-sanity` e `next/image`
- **Routing dinamico**: pagine generate dinamicamente dai post
- **Portable Text**: rendering di contenuti rich text
- **Real-time preview**: possibilità di vedere le modifiche in tempo reale (configurabile)

## 📖 Risorse Utili

- [Documentazione Next.js](https://nextjs.org/docs)
- [Documentazione Sanity](https://www.sanity.io/docs)
- [GROQ Query Language](https://www.sanity.io/docs/groq)
- [Portable Text](https://www.sanity.io/docs/portable-text)

## 🚀 Deploy

Per il deploy in produzione:

1. **Build del progetto:**

   ```bash
   npm run build
   ```

2. **Deploy su Vercel** (consigliato):
   - Collega il repository GitHub
   - Vercel rileverà automaticamente Next.js
   - Aggiungi le variabili d'ambiente necessarie

## 📝 Note

Questo è un progetto dimostrativo per mostrare l'integrazione tra Next.js e Sanity CMS. È perfetto come punto di partenza per un blog o un sito con contenuti gestiti tramite CMS.
