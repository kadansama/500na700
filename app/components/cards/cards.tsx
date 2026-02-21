import { Card } from "../card";
import styles from './styles.module.scss';
import Link from "next/link";
import { getCardsData } from "./data";

const Cards = async () => {
    const data = await getCardsData();

    return (
        <div className={styles.cards}>

            <h1 className={styles.cards__heading}>Новости</h1>
            <div className={styles.cards__wrapper}>
                {data.map((item) => (
                    <Link href={`/news/${item.id}`} key={item.id}>
                        <Card
                            id={item.id}
                            title={item.title}
                            image={item.image}
                            info={item.info}
                            date={item.date}
                        />
                    </Link>
                ))}
            </div>

        </div >
    );
};

export default Cards;