# 📸 Guía de Manejo de Imágenes - CulturaApp

## 🗂️ Estructura de Carpetas Creada

### 📁 `public/images/` - Imágenes Estáticas (recomendado para CulturaApp)

```
public/
└── images/
    ├── events/      # 🎭 Imágenes de eventos culturales
    ├── avatars/     # 👤 Avatares de usuarios
    ├── logos/       # 🏛️ Logos de instituciones
    ├── banners/     # 🖼️ Banners promocionales
    └── categories/  # 🎨 Iconos de categorías
```

### 📁 `src/assets/images/` - Imágenes del Bundle

```
src/assets/
└── images/
    ├── icons/       # ⭐ Iconos personalizados
    ├── backgrounds/ # 🌅 Fondos y texturas
    ├── ui/          # 🎯 Elementos de interfaz
    └── placeholders/# 📷 Imágenes placeholder
```

## 🎯 Cuándo Usar Cada Opción

### Usa `public/images/` para:

- ✅ **Imágenes de eventos** (fotos reales de conciertos, obras, etc.)
- ✅ **Avatares de usuarios** (fotos de perfil)
- ✅ **Logos institucionales** (teatros, museos, fundaciones)
- ✅ **Imágenes dinámicas** (cargadas desde API/localStorage)
- ✅ **Contenido que cambia frecuentemente**

### Usa `src/assets/images/` para:

- ✅ **Iconos de la aplicación** (elementos de UI fijos)
- ✅ **Fondos decorativos** (texturas, gradientes)
- ✅ **Placeholders** (imágenes por defecto)
- ✅ **Elementos estáticos del diseño**

## 💻 Ejemplos de Uso en CulturaApp

### 1. Imagen de Evento (Opción A - Public)

```jsx
// En componente de evento
export default function EventCard({ event }) {
  return (
    <div className="card">
      <img
        src={`/images/events/${event.imageUrl}`}
        alt={event.title}
        className="card-img-top"
        onError={(e) => {
          e.target.src = "/images/placeholders/event-default.jpg";
        }}
      />
      <div className="card-body">
        <h5>{event.title}</h5>
      </div>
    </div>
  );
}
```

### 2. Avatar de Usuario (Opción A - Public)

```jsx
// En dashboard o perfil
export default function UserAvatar({ user }) {
  return (
    <img
      src={
        user.avatar
          ? `/images/avatars/${user.avatar}`
          : "/images/avatars/default.png"
      }
      alt={user.name}
      className="rounded-circle"
      style={{ width: "40px", height: "40px" }}
    />
  );
}
```

### 3. Icono de UI (Opción B - Assets)

```jsx
// Importar desde assets
import placeholderImg from "../assets/images/placeholders/event-placeholder.svg";

export default function EventPlaceholder() {
  return (
    <img
      src={placeholderImg}
      alt="Evento próximamente"
      className="placeholder-image"
    />
  );
}
```

### 4. Background de Página (Opción B - Assets)

```jsx
// CSS Modules o styled-components
import backgroundImg from "../assets/images/backgrounds/cultura-pattern.png";

const heroStyle = {
  backgroundImage: `url(${backgroundImg})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
};

export default function HeroSection() {
  return (
    <section className="hero" style={heroStyle}>
      <h1>Bienvenido a CulturaApp</h1>
    </section>
  );
}
```

## 🔧 Configuración en Entidades

### Event.js - Preparado para imágenes

```javascript
export class Event {
  constructor(
    id,
    title,
    description,
    category,
    date,
    time,
    location,
    capacity,
    price,
    imageUrl = null
  ) {
    // ... otros campos
    this.imageUrl = imageUrl || "default-event.jpg"; // 👈 Imagen por defecto
  }

  getImagePath() {
    return `/images/events/${this.imageUrl}`;
  }
}
```

### User.js - Con avatar

```javascript
export class User {
  constructor(id, email, name, phone, preferences = [], avatar = null) {
    // ... otros campos
    this.avatar = avatar || "default-avatar.png"; // 👈 Avatar por defecto
  }

  getAvatarPath() {
    return `/images/avatars/${this.avatar}`;
  }
}
```

## 🎨 Recomendaciones para CulturaApp

### **Para eventos culturales, usa `public/images/events/`:**

- `concierto-1.jpg`
- `obra-teatro-2.jpg`
- `exposicion-arte-3.jpg`
- `taller-pintura-4.jpg`

### **Formatos recomendados:**

- **Eventos**: JPG/JPEG (400x300px o 800x600px)
- **Avatares**: PNG/JPG (100x100px, cuadradas)
- **Iconos**: SVG o PNG (24x24px, 32x32px)
- **Banners**: JPG (1200x400px)

### **Nomenclatura:**

- `evento-{id}-{nombre}.jpg`
- `avatar-{userId}.png`
- `categoria-{nombre}.svg`
- `banner-{evento}.jpg`

¡La estructura ya está lista! Solo coloca tus imágenes en las carpetas correspondientes y úsalas según los ejemplos.
