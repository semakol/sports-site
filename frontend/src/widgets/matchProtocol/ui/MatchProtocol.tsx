import styles from './MatchProtocol.module.scss'
import { useOutletContext } from 'react-router-dom';

interface Player {
    id: number;
    num: number;
    name: string;
}

interface Team {
    id: string | number; 
    name: string;
    logo: string;
    coach: string;
    startingLineup: Player[];
    bench: Player[];
}

interface MatchContextType {
    teams: Team[];
    matchId: string | undefined;
}

const MatchProtocol = () => {
    const { teams } = useOutletContext<MatchContextType>();
    return (
        <div className={styles.matchProtocol}>
            {teams.map(team => (
                <div className={styles.team} key={team.id}>
                    <div className={styles.teamHeader}>
                        <img
                            className={styles.logoTeam}
                            src={team.logo}
                            alt="Логотип клуба" 
                        />
                        <h2 className={styles.nameTeam}>{team.name}</h2>
                        <span className={styles.coach}>Главный тренер: {team.coach}</span>
                    </div>
                    <div className={styles.deviderHorizontal}></div>
                    <div className={styles.structure}>
                        <div className={styles.starting}>
                            <h3 className={styles.structureTitle}>Стартовый состав</h3>
                            {team.startingLineup.map(player => (
                                <div className={styles.player} key={player.id}>
                                    <span className={styles.num}>{player.num}</span>
                                    <span className={styles.name}>{player.name}</span>
                                </div>
                            ))}
                        </div>
                        <div className={styles.deviderVertical}></div>
                        <div className={styles.bench}>
                            <h3 className={styles.structureTitle}>Запасной состав</h3>
                            {team.bench.map(player => (
                                <div className={styles.player} key={player.id}>
                                    <span className={styles.num}>{player.num}</span>
                                    <span className={styles.name}>{player.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default MatchProtocol;