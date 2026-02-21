import Link from "next/link"
import { Container } from "../container"
import { FormBtn } from "../formBtn"
import styles from './styles.module.scss'




export const Header = () => {
    return (
        <header className={styles.header}>
            <Container>
                <div className={styles.header__inner}>
                    <Link className={styles.header__logo} href="/">
                        <img src="/images/Logo.svg" alt="Logo"/>
                      
                    </Link>
                    <FormBtn/>
                </div>
            </Container>
        </header>
    )
}