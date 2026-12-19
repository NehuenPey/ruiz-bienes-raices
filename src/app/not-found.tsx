import Link from "next/link";
import { ArrowLeft, House } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
export default function NotFound(){return <><Navbar/><main className="not-found container"><House size={34}/><span className="eyebrow">404 · PÁGINA NO ENCONTRADA</span><h1>Este lugar no aparece en el mapa.</h1><p>Puede que la dirección haya cambiado o que la página ya no esté disponible.</p><Link className="button button-dark" href="/"><ArrowLeft size={17}/> Volver al inicio</Link></main><Footer/></>}
