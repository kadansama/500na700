
import { Container } from '@/app/components/container';
import { NewsItem } from './data';
import styles from './styles.module.scss';

type NewsCardProps = {
    data: NewsItem;
}
export const NewsCard = ({ data }: NewsCardProps) => {
    return (
        <Container>
            <div className={styles.newsCard}>
                <img className={styles.newsCard__image} src={data.image} alt={data.title} />
                <div className={styles.newsCard__content}>
                    <div className={styles.newsCard__header}>
                        <h2 className={styles.newsCard__heading}>{data.heading}</h2>
                        <p className={styles.newsCard__date}>{data.date}</p>
                    </div>
                    <div className={styles.newsCard__body}>
                        <h3 className={styles.newsCard__title}>{data.title}</h3>
                        <div className={styles.newsCard__info}>
                            {data.info.split('\n\n').map((para, i) => (
                                <p key={i} className={styles.newsCard__paragraph}>{para}</p>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </Container>
    )

}

//  id: number;
//   title: string;
//   heading: string;
//   date: string;
//   info: string;
//   image: string;