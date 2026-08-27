# Project Inventory

This document catalogs the complete project inventory for Sampath's portfolio. All details are derived from actual repositories.

---

## 1. Featured Project

### DocuLens AI
* **GitHub Repository:** [https://github.com/Sampath-12-alt/Doculens-ai](https://github.com/Sampath-12-alt/Doculens-ai)
* **Status:** Completed
* **Priority:** Featured Project
* **Portfolio Positioning:** An AI-powered document intelligence platform that combines hybrid retrieval, vector search, reranking, and multiple LLM providers to answer questions over uploaded documents with page-level citations.
* **Core Technical Areas:**
  * RAG (Retrieval-Augmented Generation)
  * Hybrid retrieval (Vector + Keyword search)
  * RRF (Reciprocal Rank Fusion) and Reranking
  * Multi-model LLM support
  * Document processing pipelines
  * Page-level citations
  * Usage tracking & billing analytics
  * Full-stack cloud architecture
* **Technology Stack:**
  * Frontend: Next.js, React, TypeScript, Tailwind CSS, Framer Motion
  * Database/Storage: PostgreSQL, Supabase, Supabase Storage
  * AI/ML Orchestration: LangGraph, Cohere, LlamaCloud
  * LLM Providers: OpenAI, Gemini, Anthropic

---

## 2. Major Projects

### Flight AI Agent
* **GitHub Repository:** [https://github.com/Sampath-12-alt/Flight-AI-Agent](https://github.com/Sampath-12-alt/Flight-AI-Agent)
* **Status:** Completed
* **Priority:** Major Project
* **Portfolio Positioning:** An agentic flight support system that combines LangGraph orchestration, RAG, LLM-based intent detection, flight search, policy retrieval, fee calculation, and booking workflows.
* **Core Technical Areas:**
  * LangGraph orchestration for multi-agent workflows
  * LLM-based intent detection and classification
  * Natural-language date and time interpretation
  * Flight search integration & comparison engine
  * Policy RAG for baggage and rescheduling guidelines
  * Booking workflows & fee calculation logic
  * Deterministic fallback guards for safety and reliability
* **Technology Stack:**
  * Backend: Python, FastAPI, SQLite
  * Frontend: Streamlit
  * Vector Database: ChromaDB
  * LLM Providers: Gemini

### Multimodal Phishing Detection
* **GitHub Repository:** [https://github.com/Sampath-12-alt/-Multimodal-Phishing-Detection-using-GenAI](https://github.com/Sampath-12-alt/-Multimodal-Phishing-Detection-using-GenAI)
* **Status:** Completed
* **Priority:** Major Project
* **Portfolio Positioning:** A multimodal cybersecurity pipeline that combines webpage HTML, OCR-extracted image text, and RoBERTa embeddings to classify phishing and legitimate websites.
* **Core Technical Areas:**
  * Multimodal data processing (Text + Visual page content)
  * Webpage HTML structural parsing & image extraction
  * OCR processing for image text extraction
  * Transformer embeddings (RoBERTa)
  * Hybrid classification modeling
  * Parallel data processing pipelines
* **Technology Stack:**
  * Language: Python
  * AI/ML Libraries: PyTorch, Hugging Face Transformers (RoBERTa), Pandas, Scikit-learn
  * Web Scraping / Vision: Playwright, EasyOCR

### Crop Connect
* **GitHub Repository:** [https://github.com/Sampath-12-alt/Crop_Connect](https://github.com/Sampath-12-alt/Crop_Connect)
* **Status:** Completed
* **Priority:** Major / Supporting Project
* **Portfolio Positioning:** A full-stack web application connecting farmers directly with buyers to facilitate location-based, transparent crop trade.
* **Core Technical Areas:**
  * Separate user type dashboard flows (Farmer vs. Buyer)
  * Location-Based matching using Mapbox GL JS API
  * Request management system (creating, accepting, and tracking trade requests)
  * Interactive map integration with customized status markers
  * Responsive custom layouts
  * Session-based user authentication & authorization
* **Technology Stack:**
  * Frontend: HTML, CSS, JavaScript, EJS
  * Backend: Node.js, Express.js
  * Database: MongoDB with Mongoose
  * Integrations: Mapbox GL JS API
  * Authentication: Express-session, Passport.js
  * Deployment: Render ([https://crop-connect-t0qz.onrender.com/](https://crop-connect-t0qz.onrender.com/))

---

## 3. Current Projects (Under Construction)

### CommentDM
* **GitHub Repository:** [https://github.com/Sampath-12-alt/CommentDM](https://github.com/Sampath-12-alt/CommentDM)
* **Status:** Currently Building
* **Priority:** Current Project
* **Portfolio Positioning:** An Instagram comment-to-DM automation platform currently under development, using Meta webhooks and API integrations to trigger configurable automated responses.
* **Core Technical Areas:**
  * Meta Graph API integrations
  * Webhook listener and payload parsing for real-time triggers
  * Keyword-triggered marketing automation flow
  * Per-reel customization rules
  * Automated direct messaging (DMs) and public replies
* **Technology Stack:**
  * Backend: NestJS
  * Frontend: Next.js
  * Infrastructure: Railway, Vercel

### Webhook Translator
* **GitHub Repository:** [https://github.com/Sampath-12-alt/webhook-translator](https://github.com/Sampath-12-alt/webhook-translator)
* **Status:** Currently Building
* **Priority:** Current Project
* **Portfolio Positioning:** An asynchronous webhook translation middleware currently under construction for receiving, transforming, and reliably delivering webhook payloads between systems.
* **Core Technical Areas:**
  * Webhook receiver endpoints
  * Route routing/rules configuration
  * Outbound request delivery queue
  * Payload transformation templates
  * Retry queues & backoff mechanisms
* **Technology Stack:**
  * Language/Framework: TODO
  * Databases/Middleware: Redis (Asynchronous queue processing)
  * Deployment: TODO

> [!NOTE]
> Since the GitHub repository is currently private or inaccessible, details marked with TODO represent unverified fields. These must be updated only upon confirmation.

---

## 4. Supporting Project

### Wanderlust
* **GitHub Repository:** [https://github.com/Sampath-12-alt/wanderlust](https://github.com/Sampath-12-alt/wanderlust)
* **Status:** Completed (Forked adaptation)
* **Priority:** Supporting Project
* **Portfolio Positioning:** A full-stack property listing web application demonstrating Node.js, Express, MongoDB, authentication, image uploads, and location-based features.
* **Core Technical Areas:**
  * Forked codebase implementation
  * Multi-schema listings with CRUD operations
  * Listing reviews & ratings system
  * Map-based location visualization
  * Cloud storage integration for image uploads
* **Technology Stack:**
  * Frontend: HTML, CSS, JavaScript, EJS
  * Backend: Node.js, Express.js
  * Database: MongoDB, Mongoose
  * Authentication: Passport.js (local-strategy)
  * Integrations: Cloudinary (Image storage), Google Maps API
