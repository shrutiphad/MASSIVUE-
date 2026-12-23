import "../v13.css";
import "./courses.css";
import { NUM } from "../../lib/site";
import Catalogue from "./Catalogue";
export const metadata = { title: "All courses | MASSIVUE Academy", description: `Search MASSIVUE Academy's ${NUM.courses} AI and sustainability micro-credentials by role, subject and pathway.` };
export default function Page() { return <Catalogue />; }
