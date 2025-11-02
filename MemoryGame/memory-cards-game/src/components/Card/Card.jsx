import React from 'react';
import styles from './Card.module.css';

const Card = ({ face, isFlipped, isMatched, onClick }) => {

    const cardClasses = `
    ${styles.card} 
    ${isFlipped ? styles.flipped : ''} 
    ${isMatched ? styles.matched : ''}
  `;

    return (
        <div className={styles['card-container']} onClick={isMatched || isFlipped ? null : onClick}>
            <div className={cardClasses}>
                <div className={`${styles['card-face']} ${styles['card-front']}`}>{face}</div>
                <div className={`${styles['card-face']} ${styles['card-back']}`}>?</div>
            </div>
        </div>
    );
};

export default Card;