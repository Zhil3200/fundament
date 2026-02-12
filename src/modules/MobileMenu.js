import {Utils} from "@/utils/utils";


export class MobileMenu {
  constructor() {
    this.burger = document.getElementById('burger');
    this.mobileMenu = document.getElementById('mobileMenu');
    this.overlay = document.querySelector('[data-overlay]');
    this.menuLinks = document.querySelectorAll('[data-menu-link]');
    this.actionButton = document.getElementById('actionButton');

    this.toggleBurger = this.toggleBurger.bind(this);
    this.openMenu = this.openMenu.bind(this);
    this.closeMenu = this.closeMenu.bind(this);

    if (this.burger) {this.init();}
  }

  init() {
    this.burger.addEventListener('click', this.toggleBurger);

    this.overlay.addEventListener('click', this.closeMenu);

    this.menuLinks.forEach(link => {
      link.addEventListener('click', this.closeMenu);
    });

    if (this.actionButton) {this.actionButton.addEventListener('click', this.closeMenu);}

  }

  toggleBurger() {
    if(this.burger.classList.contains('is-active')) {
      this.closeMenu()
    } else {
      this.openMenu()
    }
  }
  openMenu() {
    this.burger.classList.toggle('is-active')
    this.mobileMenu.classList.add('active');
    this.overlay.classList.add('active');
    Utils.lock();
  }

  closeMenu() {
    this.burger.classList.toggle('is-active')
    this.mobileMenu.classList.remove('active');
    this.overlay.classList.remove('active');
    Utils.unlock();
  }
}