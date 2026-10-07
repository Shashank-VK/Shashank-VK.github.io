// Skills are limited to what appears in the repos (languages API + READMEs).
export const skillGroups: { label: string; items: string[] }[] = [
  { label: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL / PL/pgSQL", "HTML", "CSS"] },
  { label: "Web & APIs", items: ["Next.js", "React", "Node.js", "FastAPI", "Tailwind CSS", "Framer Motion"] },
  { label: "AI / ML", items: ["U-Net (Keras / TensorFlow)", "Streamlit", "Local LLM inference (Gemma)", "Jupyter"] },
  { label: "Data & Messaging", items: ["PostgreSQL", "Supabase", "Redis", "BullMQ"] },
  { label: "Security & Identity", items: ["SCIM 2.0", "HMAC / AES-GCM", "Row-level security", "Merkle audit trails"] },
  { label: "Tooling", items: ["Docker", "GitHub Actions", "Vercel", "Git"] },
];
