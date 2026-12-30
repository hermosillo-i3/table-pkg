# Table-PKG

Componente clave para la representación de información en formato de Tabla simple o Tabla tipo arbol.

## Como linkear componente para trabajo local

Si estas trabajando localmente y necesitas hacer actualizaciones al componente de Tabla vas a necesitar 'linkear' el componente a tu proyecto. Esto se necesita para evitar tener que publicar una nueva version de la tabla y que tengas que actualizar tus dependencias en tu proyecto.

Para linkear, únicamente es necesario realizar lo siguiente:
1. Do "yarn link" root folder of this repository.
2. Do the follow command in the app: "yarn link @hermosillo-i3/table-pkg"

A partir de ahora, se pueden realizar cambios en los componentes de la carpeta src dentro de la aplicacion sin necesidad de ejecutar run build-ws o run build.

## Scroll infinito

Para cablear el Table con carga al llegar al final (hook, props opt-in, cursor en servidor y sort), ver [docs/infinite-scroll-table.md](docs/infinite-scroll-table.md).

## Publicar versión beta

Para publicar una versión beta, se debe ejecutar el siguiente comando:
```bash
npm run publish-beta
```

Esta acción aumentará la minor version del paquete automáticamente agregando el sufijo beta y un identificador, quedará algo como: `{version}-beta.{id}`.

Ejemplo de versión: 1.18.32 -> 1.18.33-beta.0
