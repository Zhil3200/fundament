import './Header.scss'
import clsx from 'clsx'
import Logo from '@/components/Logo'
import Button from '@/components/Button'
import BurgerButton from '@/components/BurgerButton'
import Soc1als from "@/components/Soc1als";
import MobileMenu from "@/components/MobileMenu";
import {
  CUSTOM_MENU,
  DEFAULT_MENU,
  INFO
} from "@/constants/Сonstants";
import Icon from '@/components/Icon'

export default (props) => {
  const {
    url,
    customMenu,
  } = props

  const menuItems = customMenu ? CUSTOM_MENU.menuItems : DEFAULT_MENU.menuItems
  const mobileMenuItems = customMenu ? CUSTOM_MENU.mobileMenuItem : DEFAULT_MENU.mobileMenuItem

  return (
    <header
      className="header"
      data-js-overlay-menu=""
    >

      <div className="header__inner container">
        <Logo
          className="header__logo"
          loading="eager"
        />
        <nav className="header__menu hidden-mobile">
          <ul className="header__menu-list">
            {menuItems.map(({label, href}, index) => (
              <li
                className="header__menu-item"
                key={index}
              >
                <a
                  className={clsx(
                    'header__menu-link',
                    href === url && 'is-active'
                  )}
                  href={href}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header__actions hidden-mobile">
          <Soc1als className="header__soc1als" />
          <Button
            className="button header__button"
            extraAttrs={{
              'data-modal-open': 'requestModal',
            }}
          >
            <span>Заказать замер</span>
            <Icon name="ruler-pen" hasFill />
          </Button>
        </div>
        <MobileMenu menuItems={mobileMenuItems} />
        <BurgerButton
          className="header__burger-button visible-tablet"
          extraAttrs={{
            'data-js-overlay-menu-burger-button': '',
          }}
        />
      </div>
    </header>
  )
}
