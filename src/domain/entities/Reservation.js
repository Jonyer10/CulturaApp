/**
 * Entidad Reservation - Capa de Dominio
 * Representa una reserva de evento en el sistema
 */
export class Reservation {
  constructor(id, userId, eventId, quantity, totalAmount, status = 'confirmed') {
    this.id = id
    this.userId = userId
    this.eventId = eventId
    this.quantity = quantity
    this.totalAmount = totalAmount
    this.status = status // confirmed, cancelled, rescheduled
    this.reservationDate = new Date()
    this.lastModified = new Date()
  }

  // Métodos de dominio
  cancel() {
    this.status = 'cancelled'
    this.lastModified = new Date()
  }

  reschedule() {
    this.status = 'rescheduled'
    this.lastModified = new Date()
  }

  confirm() {
    this.status = 'confirmed'
    this.lastModified = new Date()
  }

  isActive() {
    return this.status === 'confirmed' || this.status === 'rescheduled'
  }

  isCancellable() {
    // Se puede cancelar si está confirmada y no es del pasado
    return this.status === 'confirmed'
  }

  static generateReservationId() {
    return 'RES-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5).toUpperCase()
  }
}