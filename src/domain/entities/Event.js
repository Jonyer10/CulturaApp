/**
 * Entidad Event - Capa de Dominio
 * Representa un evento cultural en el sistema
 */
export class Event {
  constructor(id, title, description, category, date, time, location, capacity, price, imageUrl = null) {
    this.id = id
    this.title = title
    this.description = description
    this.category = category
    this.date = date
    this.time = time
    this.location = location
    this.capacity = capacity
    this.availableTickets = capacity
    this.price = price
    this.imageUrl = imageUrl
    this.createdAt = new Date()
  }

  // Métodos de dominio
  isAvailable() {
    return this.availableTickets > 0 && new Date() <= new Date(this.date)
  }

  reserveTickets(quantity) {
    if (this.availableTickets >= quantity) {
      this.availableTickets -= quantity
      return true
    }
    return false
  }

  releaseTickets(quantity) {
    this.availableTickets = Math.min(this.capacity, this.availableTickets + quantity)
  }

  isPastEvent() {
    return new Date() > new Date(this.date)
  }

  getOccupancyPercentage() {
    return ((this.capacity - this.availableTickets) / this.capacity) * 100
  }
}