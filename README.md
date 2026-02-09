# Float Design: Diseño que se siente

> [!NOTE]
> Sistema de diseño elaborado por Teccora, **usando efectos y animaciones que hacen que se pueda sentir, esto es Float Design**.

El **funcionamiento de Float Design es muy fácil**, solo lo vinculas usando nuestro cdn, colocas las etiquetas vas a usar y automáticamente se les colocarán estilos, puedes personalizar más con atribrutos que usamos en algunos componentes como:

## General (Todos los elementos)

```html

weight="heavy" -> Úsalo cuando el elemento tenga un peso o cuando indique que al
presionar ese elemento va a pasar algo que no se pueda remediar, como en un
botón de eliminación.
```

## Botones

```html

variant="secondary" -> Usa nuestro modo GlassEffect: Simula que el botón en un
cristal. 

variant="danger" -> Indica Peligro, haciendo que el botón se tiña de
color rojo manteniedo el estilo cristal. 

data-size="icon" -> Se usa cuando solo
vas a colocar un icono, haciendo que se adapte sin modificar nada.

```

## Carta (Card)

```html

action="true" -> Indica que esa carta tendrá una acción, haciendo que tenga el
cursor pointer. 

url="https://example.com" -> Después de colocar action="true",
usa este atributo para indicar a que url dirigirse al presionar la card,
recuerda que la url se abrirá en otra pestaña.

```