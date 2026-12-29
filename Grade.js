export default class Grade {
  #value;
  #subject;
  #isPassed;

  constructor(value = 0, subject = 'Без предмета', isPassed = false) {
    this.value = value;
    this.subject = subject;
    this.isPassed = isPassed;
  }

  #markAsPassed() {
    this.#isPassed = true;
  }

  get value() {
    return this.#value;
  }

  set value(newValue) {
    if (typeof newValue !== 'number' || Number.isNaN(newValue) || newValue < 0 || newValue > 100) {
      throw new RangeError('Оценка должна быть числом от 0 до 100');
    }
    this.#value = newValue;
  }

  get subject() {
    return this.#subject;
  }

  set subject(newSubject) {
    if (typeof newSubject !== 'string' || !newSubject.trim()) {
      throw new TypeError('Предмет должен быть непустой строкой');
    }
    this.#subject = newSubject.trim();
  }

  get isPassed() {
    return this.#isPassed;
  }

  set isPassed(newIsPassed) {
    if (typeof newIsPassed !== 'boolean') {
      throw new TypeError('isPassed должно быть boolean');
    }
    this.#isPassed = newIsPassed;
  }

  show() {
    console.log(
      `Оценка: ${this.#value}, предмет: ${this.#subject}, зачтено: ${this.#isPassed ? 'да' : 'нет'}`
    );
  }

  delete() {
    this.#value = null;
    this.#subject = null;
    this.#isPassed = null;
    for (const key of Object.keys(this)) {
      delete this[key];
    }
    Object.setPrototypeOf(this, null);
    Object.freeze(this);
  }

  copy() {
    return this;
  }

  static clone(instance) {
    if (!(instance instanceof Grade)) {
      throw new TypeError('Нужен экземпляр Grade');
    }
    return new Grade(instance.value, instance.subject, instance.isPassed);
  }
}
