import { Building2, LoaderCircle } from "lucide-react";

export default function Loading() {
  return (
    <main className="route-loading" role="status" aria-live="polite">
      <div className="route-loading-mark">
        <Building2 size={28} strokeWidth={1.5} />
      </div>
      <LoaderCircle className="loading-spinner route-loading-spinner" size={22} />
      <p>Estamos preparando la información</p>
      <span>Un momento, por favor.</span>
    </main>
  );
}
