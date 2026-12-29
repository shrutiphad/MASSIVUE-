import { ChevronLeft } from "lucide-react";

export default function BackLink({ onClick }) {
  return <button type="button" className="backlink" onClick={onClick}><ChevronLeft size={18} aria-hidden="true" />Back</button>;
}
