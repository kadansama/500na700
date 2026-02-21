import { Container } from "../container"
import  styles from './styles.module.scss'
export const Footer = () => {
    return (
        <footer className={styles.footer}>
           <Container>
                <div className={styles.footer__inner}>
                    <img className={styles.footer__logo} src="/images/whiteLogo.svg" alt="Logo"/>
                    <h2 className={styles.footer__title}>Креативное агентство 500na700</h2>
                </div>
           </Container>
        </footer>
    )
}