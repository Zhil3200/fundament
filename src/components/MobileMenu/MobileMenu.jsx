import './MobileMenu.scss'
import clsx from 'clsx'
import Soc1als from "@/components/Soc1als";

const MobileMenu = (props) => {
  const {
    className,
    menuItems,
  } = props

  return (
    <>
      <div className="overlay" data-overlay=""></div>
      <div
        className={clsx(className, 'mobile-menu visible-mobile')}
        id="mobileMenu"
      >
        <nav className="mobile-menu__nav">
          <ul className="mobile-menu__list">
            {menuItems.map(({label, href}, index) => (
              <li
                className="mobile-menu__item"
                key={index}
              >
                <a
                  className={clsx('mobile-menu__link')}
                  href={href}
                  data-menu-link=''
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mobile-menu__actions">
          <button
            id="actionButton"
            className="button button--accent"
            type="button"
            data-modal-open="requestModal"
          >
            Заказать звонок
          </button>
          <div className="h4">Написать в мессенджер:</div>
          <Soc1als
            isText
            className="soc1als--modal"
          />
        </div>
      </div>
    </>
  )
}

export default MobileMenu