import Link from "next/link";
import styles from "./styles.module.scss";

export type CardProps = {
    id: number;
    title: string;
    image: string;
    info: string;
    date: string;
};

export const Card: React.FC<CardProps> = ({ id, title, image, info, date }) => {
    return (
        <div className={styles.card} key={id}>
                <div className={styles.card__wrapper}>
                    <img src={image} alt={title} className={styles.card__image} />
                    <div className={styles.card__content}>
                        <h3 className={styles.card__title}>{title}</h3>
                        <p className={styles.card__info}>{info}</p>
                    </div>

                    <span className={styles.card__date}>{date}</span>
                </div>
        </div>
    );
};

