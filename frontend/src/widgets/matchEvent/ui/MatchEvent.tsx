import styles from './MatchEvent.module.scss'

import Flag from "@shared/assets/icons/flag.svg?react"
import SportsSoccer from "@shared/assets/icons/sports_soccer.svg?react"
import YellowCard from "@shared/assets/icons/yellowCard.svg?react"
import RedCard from "@shared/assets/icons/redCard.svg?react"
import ArrowReload from "@shared/assets/icons/arrowReload.svg?react"

const mockEvents = [
    {
        id: 1,
        half: 1,
        time: 13,
        type: 'goal',
        side: 'right',
        player: 'Петров Дмитрий',
        description: 'Без ассиста',
        score: '0:1'
    },
    {
        id: 2,
        half: 1,
        time: 28,
        type: 'goal',
        side: 'left',
        player: 'Петров Дмитрий',
        description: 'Ассист: Вагапов Данил',
        score: '1:1'
    },
    {
        id: 3,
        half: 1,
        time: 44,
        type: 'yellowCard',
        side: 'left',
        player: 'Логвинов Арсений',
        description: 'Желтая карточка',
    },
    {
        id: 4,
        half: 1,
        time: 50,
        type: 'redCard',
        side: 'left',
        player: 'Мамаев Никита',
        description: 'Красная карточка',
    },
    {
        id: 5,
        half: 2,
        time: 79,
        type: 'substitution',
        side: 'left',
        player: 'Мамаев Никита',
        description: 'Вышел: Сурков Сергей 22',
    },
    {
        id: 6,
        half: 2,
        time: 81,
        type: 'goal',
        side: 'left',
        player: 'Смирнов Денис',
        description: 'Ассист: Петров Дмитрий',
        score: '2:1'
    }
];

const mockBestPlayers = [
    {
        id: 1,
        name: 'Петров Дмитрий',
        team: 'УрФУ',
    },
    {
        id: 2,
        name: 'Смирнов Денис',
        team: 'УрФУ',
    },
    {
        id: 3,
        name: 'Петров Дмитрий',
        team: 'Политех',
    }
];

const MatchEvent = () => {
    return (
        <div className={styles.matchEvent}>
            <div className={styles.matchTimeline}>
                <div className={styles.titleGroup}>
                    <Flag className={styles.titleIcon} />
                    <h2 className={styles.title}>События матча</h2>
                </div>
                <div className={styles.timelineContainer}>
                    <span className={styles.timelineStatusText}>Начало матча</span>
                    <div className={styles.half}>
                        <span className={styles.halfTitle}>Первый тайм</span>
                        {mockEvents.filter(e => e.half === 1).map(event => (
                            <div className={styles.eventRow} key={event.id}>
                                <div className={`${styles.eventSide} ${styles.left}`}>
                                    {event.side === 'left' && (
                                        <div className={`${styles.eventCard} ${styles.left}`}>
                                            <div className={styles.eventInfo}>
                                                <span className={styles.playerName}>{event.player}</span>
                                                {event.description && <span className={styles.desc}>{event.description}</span>}
                                            </div>
                                            <div className={styles.eventIcon}>
                                                {event.type === 'goal' && <SportsSoccer />}
                                                {event.type === 'yellowCard' && <YellowCard />}
                                                {event.type === 'redCard' && <RedCard />}
                                                {event.type === 'substitution' && <ArrowReload />}
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <div className={styles.eventCenter}>
                                    <span className={styles.timeBadge}>{event.time}'</span>
                                </div>
                                <div className={`${styles.eventSide} ${styles.right}`}>
                                    {event.side === 'right' && (
                                        
                                        <div className={styles.eventCard}>
                                            <div className={styles.eventIcon}>
                                                {event.type === 'goal' && <SportsSoccer />}
                                                {event.type === 'yellowCard' && <YellowCard />}
                                                {event.type === 'redCard' && <RedCard />}
                                                {event.type === 'substitution' && <ArrowReload />}
                                            </div>
                                            <div className={styles.eventInfo}>
                                                <span className={styles.playerName}>{event.player}</span>
                                                {event.description && <span className={styles.desc}>{event.description}</span>}
                                            </div>
                                        </div>
                                    )}
                                    {event.type === 'goal' && <span className={styles.scoreBadge}>{event.score}</span>}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className={styles.halfDivider} />
                    <div className={styles.half}>
                        <span className={styles.halfTitle}>Второй тайм</span>
                        {mockEvents.filter(e => e.half === 2).map(event => (
                            <div className={styles.eventRow} key={event.id}>
                                <div className={`${styles.eventSide} ${styles.left}`}>
                                    {event.side === 'left' && (
                                        <div className={`${styles.eventCard} ${styles.left}`}>
                                            <div className={styles.eventInfo}>
                                                <span className={styles.playerName}>{event.player}</span>
                                                {event.description && <span className={styles.desc}>{event.description}</span>}
                                            </div>
                                            <div className={styles.eventIcon}>
                                                {event.type === 'goal' && <SportsSoccer />}
                                                {event.type === 'yellowCard' && <YellowCard />}
                                                {event.type === 'redCard' && <RedCard />}
                                                {event.type === 'substitution' && <ArrowReload />}
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <div className={styles.eventCenter}>
                                    <span className={styles.timeBadge}>{event.time}'</span>
                                    <div className={styles.timelineLine} />
                                </div>
                                <div className={`${styles.eventSide} ${styles.right}`}>
                                    {event.side === 'right' && (
                                        
                                        <div className={styles.eventCard}>
                                            <div className={styles.eventIcon}>
                                                {event.type === 'goal' && <SportsSoccer />}
                                                {event.type === 'yellowCard' && <YellowCard />}
                                                {event.type === 'redCard' && <RedCard />}
                                                {event.type === 'substitution' && <ArrowReload />}
                                            </div>
                                            <div className={styles.eventInfo}>
                                                <span className={styles.playerName}>{event.player}</span>
                                                {event.description && <span className={styles.desc}>{event.description}</span>}
                                            </div>
                                        </div>
                                    )}
                                    {event.type === 'goal' && <span className={styles.scoreBadge}>{event.score}</span>}
                                </div>
                            </div>
                        ))}
                    </div>
                    <span className={styles.timelineStatusText}>Конец матча</span>
                </div>
            </div>
            <div className={styles.bestPlayers}>
                <div className={styles.titleGroup}>
                    <Flag className={styles.titleIcon} />
                    <h2 className={styles.title}>Лучшие игроки</h2>
                </div>
                <ul className={styles.playersList}>
                    {mockBestPlayers.map((player) => (
                        <li className={styles.bestPlayerCard} key={player.id}>
                            <div className={styles.avatar}></div>
                            <div className={styles.info}>
                                <span className={styles.name}>{player.name}</span>
                                <span className={styles.team}>{player.team}</span>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default MatchEvent;