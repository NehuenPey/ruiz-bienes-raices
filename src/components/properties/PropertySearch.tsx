"use client";

import { useState } from "react";
import { Search, SlidersHorizontal, LoaderCircle } from "lucide-react";

export default function PropertySearch({ compact = false }: { compact?: boolean }) {
  const [isSearching, setIsSearching] = useState(false);

  return (
    <form
      action="/propiedades"
      method="get"
      className={compact ? "property-search-form compact" : "property-search-form"}
      onSubmit={() => setIsSearching(true)}
    >
      <label>
        <span>Operación</span>
        <select name="operacion" defaultValue="">
          <option value="">Comprar o alquilar</option>
          <option value="Venta">Comprar</option>
          <option value="Alquiler">Alquilar</option>
        </select>
      </label>
      <label>
        <span>Tipo de propiedad</span>
        <select name="tipo" defaultValue="">
          <option value="">Todos los tipos</option>
          <option>Casa</option>
          <option>Departamento</option>
          <option>Terreno</option>
          <option>Local</option>
          <option>Cochera</option>
          <option>Galpón</option>
        </select>
      </label>
      <label>
        <span>Ubicación</span>
        <input name="ubicacion" placeholder="Ej. Rosario, Funes..." />
      </label>
      <button
        className="button button-dark search-submit"
        type="submit"
        disabled={isSearching}
        aria-live="polite"
      >
        {isSearching ? (
          <>
            <LoaderCircle className="loading-spinner" size={17} />
            <span>Buscando...</span>
          </>
        ) : (
          <>
            <Search size={17} />
            <span>Buscar</span>
          </>
        )}
      </button>
      {!compact && (
        <div className="search-footnote">
          <SlidersHorizontal size={14} /> Podés combinar filtros para encontrar opciones más precisas.
        </div>
      )}
    </form>
  );
}
