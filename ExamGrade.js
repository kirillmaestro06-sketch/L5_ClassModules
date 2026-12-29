import Grade from './Grade.js';

export default class ExamGrade extends Grade {
  #isRetake;
  #isDeleted = false;

  // Приватный метод #markAsPassed() из родительского класса отсутствует в дочернем
  constructor(value = 0, subject = 'Без предмета', isPassed = false, isRetake = false) {
    super(value, subject, isPassed);
    this.isRetake = isRetake;
  }

  #ensureAlive() {
    if (this.#isDeleted) {
      throw new Error('Экземпляр класса удалён и недоступен');
    }
  }

  get isRetake() {
    this.#ensureAlive();
    return this.#isRetake;
  }

  set isRetake(newIsRetake) {
    this.#ensureAlive();
    if (typeof newIsRetake !== 'boolean') {
      throw new TypeError('Признак пересдачи (isRetake) должен быть логическим значением (boolean)');
    }
    this.#isRetake = newIsRetake;
  }

  show() {
    this.#ensureAlive();
    console.log(
      `Экзаменационная оценка:\n` +
      `  value (балл): ${this.value}\n` +
      `  subject (предмет): ${this.subject}\n` +
      `  isPassed (зачтено): ${this.isPassed}\n` +
      `  isRetake (пересдача): ${this.#isRetake}`
    );
  }

  delete() {
    this.#ensureAlive();
    this.#isRetake = undefined;
    this.#isDeleted = true;
    super.delete();
  }

  copy() {
    this.#ensureAlive();
    return super.copy();
  }

  static clone(instance) {
    if (!(instance instanceof ExamGrade)) {
      throw new TypeError('Ожидается экземпляр класса ExamGrade');
    }
    return new ExamGrade(instance.value, instance.subject, instance.isPassed, instance.isRetake);
  }
}
