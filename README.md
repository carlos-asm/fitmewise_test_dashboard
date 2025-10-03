# 🚀 Fitmewise Dashboard (Dockerized Next.js + DDD)

⚠️ **Requisito previo:** Debes tener instalado Docker y Make.
Puedes descargar Docker desde:
👉 https://www.docker.com/products/docker-desktop

Este proyecto contiene una aplicación Next.js estructurada con Domain-Driven Design (DDD), lista para ejecutarse en contenedores Docker.

---

🧰 **Tecnologías y versiones**
- Next.js: 15.x
- Node.js: 20.x
- NPM: 10.x
- Docker: latest
- Make: latest

🌐 **URL de desarrollo**
Una vez el contenedor esté en ejecución, accede a:

http://localhost:3000

---

⚙️ **Instalación y ejecución (Docker + Make)**

Clona el repositorio:
```bash
git clone https://github.com/carlos-asm/fitmewise_test_dashboard.git
cd fitmewise_test_dashboard
```

Construye y levanta el contenedor:
```bash
make init
```

Esto instalará dependencias, construirá la app y levantará el contenedor Docker en el puerto 3000.

---

### Alternativa: solo Docker
```bash
docker build -t fitmewise_test_dashboard .
docker run -p 3000:3000 fitmewise_test_dashboard
```

### Alternativa: solo desarrollo local
```bash
npm install
npm run dev
```

---

## 📦 Estructura del proyecto
- `src/domain`: Entidades y value objects
- `src/application`: Comandos y handlers
- `src/infrastructure`: Repositorios, mocks y persistencia
- `src/ui`: Componentes, hooks y contenedores

---


---

✍️ **Autor**
Desarrollado por Carlos Sandoval

---
