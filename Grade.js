export default class Grade {
  #value;
  #subject;
  #isPassed;
  #isDeleted = false;

  constructor(value = 0, subject = 'Без предмета', isPassed = false) {
    this.value = value;
    this.subject = subject;
    this.isPassed = isPassed;
  }

  #ensureAlive() {
    if (this.#isDeleted) {
      throw new Error('Экземпляр класса удалён и недоступен');
    }
  }

  // Условно-приватный метод: помечает оценку как зачтённую
  #markAsPassed() {
    this.#ensureAlive();
    this.#isPassed = true;
  }

  get value() {
    this.#ensureAlive();
    return this.#value;
  }

  set value(newValue) {
    this.#ensureAlive();
    if (typeof newValue !== 'number' || !Number.isFinite(newValue) || newValue < 0 || newValue > 100) {
      throw new RangeError('Оценка (value) должна быть числом от 0 до 100');
    }
    this.#value = newValue;
  }

  get subject() {
    this.#ensureAlive();
    return this.#subject;
  }

  set subject(newSubject) {
    this.#ensureAlive();
    if (typeof newSubject !== 'string' || newSubject.trim().length === 0) {
      throw new TypeError('Предмет (subject) должен быть непустой строкой');
    }
    this.#subject = newSubject.trim();
  }

  get isPassed() {
    this.#ensureAlive();
    return this.#isPassed;
  }

  set isPassed(newIsPassed) {
    this.#ensureAlive();
    if (typeof newIsPassed !== 'boolean') {
      throw new TypeError('Статус зачёта (isPassed) должен быть логическим значением (boolean)');
    }
    this.#isPassed = newIsPassed;
  }

  show() {
    this.#ensureAlive();
    console.log(
      `Оценка:\n` +
      `  value (балл): ${this.#value}\n` +
      `  subject (предмет): ${this.#subject}\n` +
      `  isPassed (зачтено): ${this.#isPassed}`
    );
  }

  delete() {
    this.#ensureAlive();
    this.#value = undefined;
    this.#subject = undefined;
    this.#isPassed = undefined;
    this.#isDeleted = true;

    for (const key of Object.keys(this)) {
      delete this[key];
    }
    Object.freeze(this);
  }

  copy() {
    this.#ensureAlive();
    return this;
  }

  static clone(instance) {
    if (!(instance instanceof Grade)) {
      throw new TypeError('Ожидается экземпляр класса Grade');
    }
    return new Grade(instance.value, instance.subject, instance.isPassed);
  }
}
