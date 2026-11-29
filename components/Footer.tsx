import { site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-forest-dark py-8 text-white/80">
      <div className="container-x flex flex-wrap items-center justify-between gap-3 text-sm">
        <p>© {new Date().getFullYear()} {site.name}. सर्वाधिकार सुरक्षित।</p>
        <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-marigold">Facebook</a>
      </div>
    </footer>
  );
}
