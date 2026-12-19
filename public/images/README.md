# Imágenes pendientes para Ruiz Bienes Raíces

La interfaz ya está preparada para incorporar fotografías. No se usan imágenes de stock como si fueran publicaciones reales.

## Archivos de identidad
- `public/images/hero/hero-principal.webp`: fotografía horizontal principal de una propiedad real de la cartera.
- `public/images/branding/equipo.webp`: fotografía del equipo, oficina o corredor (si se desea mostrar).

## Fotografías de propiedades
Cada publicación utiliza el campo `images` en `src/data/properties.ts`. Cargar rutas públicas, por ejemplo:
`images: ["/images/properties/departamento-san-juan-2800-01.webp", "/images/properties/departamento-san-juan-2800-02.webp"]`

Se recomiendan imágenes WebP, horizontales, optimizadas y con autorización del titular. Para la tarjeta se utiliza la primera; la ficha muestra hasta tres.

## Antes de publicar
Confirmar precios, disponibilidad, superficies, direcciones, datos profesionales, teléfonos y correo con Ruiz Bienes Raíces. Los registros actuales son datos de trabajo que deben validarse.
