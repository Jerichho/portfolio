export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  title: string;
  context: string;
  summary: string;
  stack: string[];
  githubUrl: string;
  images: ProjectImage[];
  sections: { title: string; paragraphs?: string[]; steps?: string[] }[];
}

export const featuredProjects: Project[] = [
  {
    slug: "enterprise-knowledge-management-platform",
    title: "Enterprise Knowledge Management Platform",
    context: "Backend engineering & test automation",
    summary: "Ask a question across uploaded documents and trace the answer to a specific passage. I built the ingestion pipeline, retrieval API, and React interface that connect those two steps.",
    stack: ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL", "pgvector", "SQLAlchemy", "Alembic"],
    githubUrl: "https://github.com/Jerichho/Enterprise-Knowledge-Management-Platform-",
    images: [
      { src: "/rag-answer.png", width: 1280, height: 1243, alt: "The assistant displays a sample PTO question, an answer, and the passage cited from page one of a policy.", caption: "A cited passage sits beside its answer. This screen uses offline test data." },
      { src: "/rag-ingestion.png", width: 1280, height: 977, alt: "Admin upload form with fields for title, department, category, and a PDF, DOCX, or TXT file.", caption: "The admin upload form before ingestion begins, shown with sample metadata." },
    ],
    sections: [
      { title: "The problem", paragraphs: ["A policy question can have a short answer buried in a long document. I wanted readers to be able to inspect the evidence themselves. The interface pairs answers with source excerpts and can decline a question when the retrieved material is insufficient."] },
      { title: "Architecture", paragraphs: ["The React and TypeScript client calls 25 FastAPI endpoints. SQLAlchemy maps nine database models to PostgreSQL, with 11 Alembic migrations. JWT authentication distinguishes admin and employee roles and restricts conversations to their owners."] },
      { title: "From document to answer", steps: [
        "An admin uploads a PDF, DOCX, or TXT file. A background job tracks processing stages and records each ingestion attempt.",
        "The pipeline extracts and cleans the text, splits it into overlapping passages, then embeds and indexes those passages.",
        "The API embeds the question and retrieves nearby passages with pgvector cosine similarity and an HNSW index.",
        "An evidence check determines whether to return an insufficient-context response or generate an answer with structured citations. The question, answer, and citations are saved to the conversation.",
      ] },
      { title: "Engineering decisions", paragraphs: ["Moving ingestion out of the upload request lets an admin monitor progress and inspect failed attempts. Audit logs, admin analytics, and separate embedding, retrieval, and model latency measurements help locate slow or failed stages.", "Storage and model providers are replaceable. Local storage supports development, with an optional Azure Blob adapter. Fake providers make offline demos repeatable. Together.ai adapters support live embeddings and generation."] },
      { title: "Testing", paragraphs: ["The reviewed version passed 100 backend tests and 53 frontend tests. That total excludes Playwright end-to-end tests. Backend tests use SQLite fixtures. Frontend tests cover workflows such as upload validation, rendering citations, and displaying an insufficient-evidence response.", "Docker defines the application services. GitHub Actions CI runs tests, linting, type checks, migration checks, and builds. The reviewed version had one formatting-check failure."] },
      { title: "Engineering notes", paragraphs: ["SQLite fixtures leave a gap in coverage of PostgreSQL and the pgvector index. The screenshots use deterministic test data to show interface behavior. Live answer quality would need a separate evaluation.", "Conversations retain earlier messages for the reader. Each model request uses the current question and retrieved passages. Azure deployment scaffolding is documented, while a running Azure deployment remains unverified."] },
    ],
  },
  {
    slug: "bluevox",
    title: "BlueVox / AI Oral Exam Grader",
    context: "Lead Developer, Senior Capstone",
    summary: "A DePaul capstone prototype for instructor-led exams. Teachers review and publish questions. Enrolled students submit written responses and receive rubric-based grades and feedback.",
    stack: ["Python", "FastAPI", "Jinja2", "JavaScript", "SQLAlchemy", "SQLite", "Pydantic", "Together.ai", "bcrypt"],
    githubUrl: "https://github.com/Jerichho/capstone-1-9",
    images: [
      { src: "/bluevox-dashboard.png", width: 1200, height: 840, alt: "BlueVox instructor dashboard with course, exam, student, notification, and analytics controls.", caption: "The instructor dashboard in the DePaul capstone prototype." },
    ],
    sections: [
      { title: "The capstone", paragraphs: ["Our team built an academic prototype that brings question preparation, exam delivery, and grading into one workflow. My role was Lead Developer, Senior Capstone. I led development of the teacher-facing dashboard."] },
      { title: "Taking an exam", steps: [
        "Instructors register courses, manage enrollment, and generate draft questions by topic and difficulty.",
        "Instructors edit questions and publish the exam. Enrolled students use their dashboard to open the timed exam, consult reference attachments, and submit written responses.",
        "The grading service evaluates answers against a rubric. The application stores responses, scores, feedback, and final grade calculations. Notifications and grade disputes support follow-up.",
      ] },
      { title: "Inside the application", paragraphs: ["FastAPI routes handle web requests, exam services coordinate the workflow, and repositories persist records through SQLAlchemy and SQLite. Jinja2 and JavaScript power the instructor and student dashboards.", "Prompt templates guide Together.ai-hosted Llama models during question generation and grading. The code defaults to Llama 3.1 8B. Pydantic schemas validate structured responses, and a thread executor handles synchronous provider calls so the async request handler can yield while it waits."] },
    ],
  },
];
