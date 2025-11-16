/**
 * Entidad User - Capa de Dominio
 * Representa un usuario del sistema CulturaApp
 */
export class User {
  constructor(id, email, name, phone, preferences = [], avatar = null) {
    this.id = id
    this.email = email
    this.name = name
    this.phone = phone
    this.preferences = preferences
    this.avatar = avatar || 'default-avatar.svg'
    this.createdAt = new Date()
  }

  // Métodos de dominio
  static validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  static validatePhone(phone) {
    const phoneRegex = /^[+]?[\d\s-()]{10,}$/
    return phoneRegex.test(phone)
  }

  addPreference(preference) {
    if (!this.preferences.includes(preference)) {
      this.preferences.push(preference)
    }
  }

  removePreference(preference) {
    this.preferences = this.preferences.filter(p => p !== preference)
  }

  // Método para obtener la ruta completa del avatar
  getAvatarPath() {
    return `/images/avatars/${this.avatar}`
  }

  // Método para obtener URL de avatar con fallback
  getAvatarUrl() {
    return this.avatar ? `/images/avatars/${this.avatar}` : '/images/avatars/default-avatar.svg'
  }
}