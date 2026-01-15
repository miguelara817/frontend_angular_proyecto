## Flujo de trabajo con GitFlow
### Inicializar
- Por defecto crea una rama develop
```
git flow init
```
### Crear (Feature)
- Creará una rama (feature/desc)
```
git flow feature start add-configuracion
```
- Si tienen modificaciones 
```
git add .
git commit -m "Actualizando cambios"
```
```
git flow feature finish add-configuracion
```