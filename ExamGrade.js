import Grade from './Grade.js';

export default class ExamGrade extends Grade {
  #isRetake;

  constructor(value = 0, subject = 'Без предмета', isPassed = false, isRetake = false) {
    super(value, subject, isPassed);
    this.isRetake = isRetake;
  }

  get isRetake() {
    return this.#isRetake;
  }

  set isRetake(newIsRetake) {
    if (typeof newIsRetake !== 'boolean') {
      throw new TypeError('isRetake должно быть boolean');
    }
    this.#isRetake = newIsRetake;
  }

  show() {
    console.log(
      `Экзаменационная оценка: ${this.value}, предмет: ${this.subject}, зачтено: ${this.isPassed ? 'да' : 'нет'}, пересдача: ${this.#isRetake ? 'да' : 'нет'}`
    );
  }

  delete() {
    this.#isRetake = null;
    super.delete();
  }

  copy() {
    return this;
  }

  static clone(instance) {
    if (!(instance instanceof ExamGrade)) {
      throw new TypeError('Нужен экземпляр ExamGrade');
    }
    return new ExamGrade(instance.value, instance.subject, instance.isPassed, instance.isRetake);
  }
}
