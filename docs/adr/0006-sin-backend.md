# ADR-0006 · Sin backend propio

- **Estado:** aceptada
- **Fecha:** 2026-12

## Contexto

Se valoró añadir una API (`apps/api`) para un libro de visitas con moderación y para guardar los mensajes de contacto. Eso implica alojar un servidor y una base de datos, protegerlo contra spam y mantenerlo. Para un portfolio personal, ese coste no compensa: lo que se quiere es que un recruiter pueda contactar y que la web sea interactiva.

## Decisión

No hay backend propio ni está planificado. Cada necesidad se resuelve en el frontend o con un servicio gestionado:

| Necesidad                    | Solución                                                                                                                                                                                                                                            |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Formulario de contacto       | **Web3Forms**: el navegador envía el formulario a su API y llega al correo. La clave de acceso es pública por diseño (solo permite enviar al correo asociado). Se configura con `VITE_WEB3FORMS_KEY` o, si no existe, con `profile.contactFormKey`. |
| Libro de visitas             | **Eliminado**: necesitaba persistencia y moderación.                                                                                                                                                                                                |
| Personalización por empresa  | Parámetro de la URL `?para=Acme` / `?for=Acme`, guardado en `sessionStorage` (`lib/personalize.ts`).                                                                                                                                                |
| Interacción con el visitante | «Tu nombre en arcilla» y la terminal ⌘K: todo en el cliente, se comparte con un enlace (`?nombre=Ana#play`).                                                                                                                                        |
| Analítica                    | **Vercel Web Analytics**. `beforeSend` (`lib/analytics.ts`) elimina los nombres de los visitantes de la URL y convierte la empresa en la ruta `/para/<slug>`, para verla en el panel sin eventos personalizados (de pago).                          |

## Consecuencias

- ✅ Coste cero, nada que mantener ni que proteger: la web es estática y se despliega en Vercel.
- ✅ No se guardan datos personales propios; la analítica no recibe nombres.
- ⚠️ Dependencia de servicios externos gratuitos (Web3Forms, Vercel Analytics), con sus límites de uso.
- ⚠️ Los correos de Web3Forms pueden acabar en spam la primera vez: hay que marcar el remitente como seguro.
- ⚠️ Sin moderación posible, no hay contenido de visitantes visible para otros.
