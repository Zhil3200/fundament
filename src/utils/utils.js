export class Utils {
  static lock() {
    document.body.classList.add('no-scroll');
  }

  static unlock() {
    document.body.classList.remove('no-scroll');
  }

  static getCurrentYear() {
    const element = document.getElementById('currentYear');
    const currentYear = new Date();
    if (element) element.innerText = currentYear.getFullYear().toString();
  }
}