# RafaNadal_mesas_tactiles

This project belongs to a set of interactive installations at the Museo del deporte de Rafa Nadal. It contains the source files for several touch-table applications about sport, Rafa Nadal, and the museum's interactive exhibits, including both development versions and earlier kiosk copies.

> **This project is shared ONLY for educational purposes. Its use, direct or derived, for professional or economic purposes is not permitted.**

For security reasons, some parts of the project may have been edited or removed.

## Requirements / How to run

- Windows, using the bundled NW.js / Node-Webkit runtime (`nw.exe`) included in `dev/bin/` and `mesas_con_graficos/bin/`.
- JavaScript, HTML and CSS; NW.js 0.12.3 is the version referenced by the packaging scripts. Node.js dependencies declared in `package.json` are `nodemailer`, `pretty-bytes`, `serialport` and `twitter`; install them with `npm install` inside the relevant app folder if you are not using the bundled runtime.
- Development entry point: run `dev/dev_run.bat`, which starts `bin\nw.exe app\.` from `dev/`.
- Packaged entry point: run `dev/build.bat` to create `dev/app.nw`, then `dev/run.bat` to launch it.
- Kiosk copies in `mesas_con_graficos/` are development folders: copy one table folder to `c:\mesa`, copy the shared `bin` folder to `c:\bin`, optionally copy `run.bat` to `c:\run.bat`, and launch with `c:\bin\nw.exe c:\mesa\.`. Press Alt+F4 to close an app.

## Disclaimer

This software is provided without any warranty of any kind. No liability is accepted for errors, data loss, or damages resulting from its use.

> **AI training**: the use of the content of this repository (code, assets, documentation) to train or fine-tune machine learning models or AI systems is expressly **not permitted**. All of the repository is licensed under CC-BY-NC-4.0 (see the `LICENSE` file).

> **Large files / multimedia assets**: files larger than 100 MB are not stored in this repository due to size. Download `RafaNadal_mesas_tactiles-assets-01.zip` through `RafaNadal_mesas_tactiles-assets-09.zip` from the **Releases** tab and extract them into the project root, preserving the folder structure.

---

# RafaNadal_mesas_tactiles

Este proyecto forma parte de un conjunto de instalaciones interactivas en el Museo del deporte de Rafa Nadal. Contiene los archivos fuente de varias aplicaciones de mesas táctiles sobre deporte, Rafa Nadal y los expositores interactivos del museo, incluidas versiones de desarrollo y copias anteriores de quiosco.

> **Este proyecto se comparte SOLO con valor educativo. No está permitido su uso (directo o derivado) para fines profesionales o económicos.**

Por motivos de seguridad, es posible que algunas partes se encuentren editadas o eliminadas.

## Requisitos / Cómo ejecutar

- Windows, con el entorno NW.js / Node-Webkit incluido (`nw.exe`) en `dev/bin/` y `mesas_con_graficos/bin/`.
- JavaScript, HTML y CSS; los scripts de empaquetado hacen referencia a NW.js 0.12.3. Las dependencias Node declaradas en `package.json` son `nodemailer`, `pretty-bytes`, `serialport` y `twitter`; instálelas con `npm install` dentro de la carpeta de la aplicación si no usa el entorno incluido.
- Punto de entrada de desarrollo: ejecute `dev/dev_run.bat`, que inicia `bin\nw.exe app\.` desde `dev/`.
- Punto de entrada empaquetado: ejecute `dev/build.bat` para crear `dev/app.nw` y después `dev/run.bat` para lanzarlo.
- Las copias de quiosco en `mesas_con_graficos/` están en modo desarrollo: copie una carpeta de mesa a `c:\mesa`, copie la carpeta `bin` compartida a `c:\bin`, opcionalmente copie `run.bat` a `c:\run.bat` y lance con `c:\bin\nw.exe c:\mesa\.`. Pulse Alt+F4 para cerrar una aplicación.

## Aviso

Este software se proporciona sin ningún tipo de garantía. No se acepta responsabilidad por errores, pérdida de datos o daños que puedan producirse como consecuencia de su uso.

> **Entrenamiento de IA**: no se permite expresamente el uso del contenido de este repositorio (código, recursos, documentación) para entrenar o ajustar (*fine-tune*) modelos de aprendizaje automático o sistemas de IA. Todo el repositorio se publica con licencia CC-BY-NC-4.0 (ver el archivo `LICENSE`).

> **Archivos grandes / recursos multimedia**: los archivos de más de 100 MB no se incluyen en este repositorio por su tamaño. Descarga `RafaNadal_mesas_tactiles-assets-01.zip` hasta `RafaNadal_mesas_tactiles-assets-09.zip` desde la pestaña **Releases** y extráelos en la raíz del proyecto, manteniendo la estructura de carpetas.
