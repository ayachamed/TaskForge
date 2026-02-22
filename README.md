# Task Forge - Plateforme de Gestion Scrum

Task Forge est une application web moderne de type "Productivity App" conçue pour aider les équipes à gérer leurs sprints et leurs tickets selon la méthodologie Scrum. Ce projet a été réalisé dans le cadre de la validation technique du Bootcamp React & Advanced JavaScript (Glowing Day).

## 🚀 Fonctionnalités

- **Authentification complète** : Connexion et inscription (via Clerk ou Backend local).
- **Tableau de Bord Scrum** : Visualisation des tickets par colonnes (À faire, En cours, Terminé).
- **Gestion des Tickets** : Création, modification, consultation détaillée et suppression.
- **Calendrier des Tâches** : Vue mensuelle pour suivre les échéances.
- **Profil Utilisateur** : Gestion des informations personnelles.
- **Mode Sombre/Clair** : Interface adaptable aux préférences de l'utilisateur.

## 🛠️ Stack Technique

- **Frontend** : React.js (v18+), Vite.
- **Routage** : React Router (v6).
- **Stylisation** : Tailwind CSS (Inline Utility Classes).
- **Gestion d'État** : Context API (Auth, Data, Theme).
- **Hooks Personnalisés** : `useTickets`, `useFetch`, `useAuth`, `useData`.
- **API & Mocking** : Axios, JSON-Server.
- **Icônes** : Lucide-React.
- **Gestion des Dates** : date-fns.

## 📂 Architecture du Projet

Le projet suit une structure modulaire stricte pour garantir la lisibilité et la maintenance du code :

- `/src/components` : Composants UI réutilisables et mise en page (Layout).
- `/src/pages` : Composants de page principaux (Dashboard, Calendar, etc.).
- `/src/context` : Gestion des états globaux via l'API Context.
- `/src/hooks` : Logique métier encapsulée dans des hooks personnalisés.
- `/src/services` : Configuration de l'API (Axios).
- `/src/assets` : Ressources statiques (Logo).

## ⚡ Optimisations de Performance

- **useMemo** : Utilisé pour filtrer et dériver les listes de tickets par statut sans re-calculs inutiles.
- **useCallback** : Utilisé pour stabiliser les fonctions de rappel (handlers) et éviter les re-rendus de composants enfants.

## 🏁 Installation

1. Cloner le dépôt.
2. Installer les dépendances : `npm install`.
3. Lancer le serveur de données : `npm run server`.
4. Lancer l'application : `npm run dev`.

---
*Réalisé pour le Glowing Day - Technical Validation*
