export interface CareerEntry {
  title: string;
  organization: string;
  logo?: string;
  dateRange: string;
  project?: string;
  description?: string[];
  bullets?: string[];
  bulletPrefix?: string;
}

export const careerEntries: CareerEntry[] = [
  {
    title: "Data & AI Intern",
    organization: "Levon Studio",
    dateRange: "February 2025 - July 2025",
    project:
      "Recommendation system and event-driven pipelines for Leyra, a multilingual flashcard-based learning app",
    description: [
      "Designed and built a content-based recommendation engine and an event-driven TTS pipeline for Leyra, deployed entirely on a serverless Google Cloud Platform architecture.",
    ],
    bullets: [
      "Built a daily recommendation workflow (scheduled Cloud Function) that queries BigQuery for users active in the past 24 hours, reads their language preferences and learning history from Firestore, encodes user profiles and content with Sentence-BERT (SBERT), and ranks topics and learnlists by cosine similarity. The top results are saved to each user's home_content in Firestore for the mobile app to display.",
      "Handled new users with no history through random fallback recommendations, and started work on a popularity-based strategy to replace them.",
      "Built a modular Text-to-Speech pipeline (Coqui XTTS v2) with a batch mode for existing flashcards and a real-time Pub/Sub flow for new ones, generating audio for ~95% of existing flashcards across 7 languages, with new cards processed in 1-3 minutes on average.",
      "Solved recurring Cloud Function timeouts on large learnlists by distributing the work through Pub/Sub instead of a single HTTP-triggered function, with worker-level batching, lazy model loading and 8 GiB of memory for CPU inference.",
      "Designed the TTS wrapper to be provider-agnostic, so ElevenLabs or Amazon Polly could later be swapped in without changing the surrounding pipeline.",
      "Resolved IAM permission issues across BigQuery, Firestore, Pub/Sub and Cloud Functions by configuring dedicated service accounts and precise role assignments (pubsub.editor, datastore.user, cloudfunctions.invoker).",
      "Worked in Scrum with daily stand-ups.",
      "Built with Python, Google Cloud Functions, Cloud Scheduler, BigQuery, Firestore, Cloud Storage, Pub/Sub, SBERT and Coqui TTS.",
    ],
  },
  {
    title: "Data Engineering Intern",
    organization: "Banque Nationale de Mauritanie (BNM)",
    dateRange: "July 2024 - September 2024",
    project: "BNM Data Platform: banking data warehouse",
    description: [
      "A self-hosted data platform for a fictional bank inspired by the Mauritanian market. It answers three business questions: loan portfolio risk, branch performance against targets, and digital adoption. Real banking data is confidential, so I simulated a realistic bank: 10,000 customers, 31 branches and 2.1M transactions.",
    ],
    bullets: [
      "Ingestion: incremental replication with Airbyte from SQL Server (simulated core banking) and MySQL (simulated mobile app) into PostgreSQL, through read-only accounts.",
      "Modeling: layered dbt project (staging, intermediate, SCD2 snapshot, star schema with 6 dimensions and 4 fact tables), including cleaning of inconsistent data entry and identification of duplicate customers by national ID number.",
      "Credit risk: days past due, classification and provisions for each loan at every month-end, with business marts for NPL and PAR30/90, branch performance and digital adoption.",
      "Machine learning: LightGBM model that flags loans at risk before the first missed payment (ROC-AUC 0.90 on simulated data, time-based validation), with a cost-based decision rule, SHAP explanations and MLflow tracking.",
      "Data quality and security: 52 automated tests, including 3 reconciliations with the source systems; personal data isolated in a restricted schema with PostgreSQL roles.",
      "Orchestration and BI: nightly Airflow pipeline, including loan scoring, and 3 Metabase dashboards (Risk, Finance, Digital) created as code.",
      "Stack: Python, SQL, SQL Server, MySQL, Airbyte, PostgreSQL, dbt, Airflow, LightGBM, SHAP, MLflow, Metabase, Docker",
    ],
  },
  {
    title: "Data Science Intern",
    organization:
      "Agence Nationale de la Statistique et de l'Analyse Démographique et Économique (ANSADE)",
    dateRange: "June 2022 - July 2022",
    project:
      "Statistical analysis of Mauritania's trade balance (2006-2021) across three presidential terms",
    description: [
      "Analyzed the evolution of Mauritania's imports, exports, and trade balance from 2006 to 2021 for the Department of Economic Studies and Outlook (DEEC), comparing performance across three presidential terms and presenting findings to non-technical stakeholders.",
    ],
    bullets: [
      "Ran descriptive statistics, PCA, and time-series visualizations in Stata and R to characterize the structure and evolution of the trade balance over 15 years.",
      "Ran hypothesis tests (t-tests) comparing the mean trade balance and the variance of imports/exports across presidential regimes, finding no statistically significant difference between the compared periods.",
      "Found that Mauritania's trade balance was structurally in deficit across all three regimes (with brief surpluses in 2006, 2008, 2011, and 2020), driven mainly by growing equipment imports (28% of imports), food products (27%), and petroleum products (22%), while exports were dominated by iron ore, fish, and (outside the most recent regime) crude oil.",
      "Identified a sharp one-year export drop from 80.7 billion to 17.6 billion MRU between 2013 and 2014, and the strongest export growth under the most recent regime studied, rising from 103.2 billion MRU in 2019 to 116.6 billion MRU in 2021.",
      "Delivered policy recommendations to government stakeholders aimed at reducing import dependency and increasing value-added exports to move the trade balance toward surplus.",
      "Built with Stata and R.",
    ],
  },
];
