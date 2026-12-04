import styles from './MatchPage.module.scss'
import { Outlet, useParams } from 'react-router-dom';
import SegmentedControl from "@shared/ui/segmentedControl";

import Calendar from "@shared/assets/icons/calendar.svg?react"
import Location from "@shared/assets/icons/location.svg?react"
import UrFUIK from "@shared/assets/images/UrFUIK.png"
import PolytechnicIK from "@shared/assets/images/PolytechnicIK.png"

import { 
    MATCH_ROUTE
} from "@shared/const/router-path";

const mockTeamsData = [
    {
        id: "urfui",
        name: "УрФУ",
        logo: UrFUIK,
        coach: "Смирнов Н. А.",
        startingLineup: [
            { id: 1, num: 4, name: "Петров Дмитрий" },
            { id: 2, num: 68, name: "Вагапов Данил" },
            { id: 3, num: 1, name: "Смирнов Михаил" },
            { id: 4, num: 6, name: "Мамаев Никита" },
            { id: 5, num: 56, name: "Коробкин Матвей" },
            { id: 6, num: 45, name: "Дмитриев Савелий" },
            { id: 7, num: 11, name: "Логвинов Арсений" },
            { id: 8, num: 2, name: "Смольников Илья" },
            { id: 9, num: 18, name: "Скоробогатов Владимир" },
            { id: 10, num: 90, name: "Колесников Артур" },
            { id: 11, num: 89, name: "Подшипников Артем" },
        ],
        bench: [
            { id: 12, num: 76, name: "Сувениров Николай" },
            { id: 13, num: 22, name: "Сурков Сергей" },
            { id: 14, num: 33, name: "Петров Дмитрий" },
        ]
    },
    {
        id: 2,
        name: "Политех",
        logo: PolytechnicIK,
        coach: "Смирнов Н. А.",
        startingLineup: [
            { id: 15, num: 4, name: "Петров Дмитрий" },
            { id: 16, num: 68, name: "Вагапов Данил" },
            { id: 17, num: 1, name: "Смирнов Михаил" },
            { id: 18, num: 6, name: "Мамаев Никита" },
            { id: 19, num: 56, name: "Коробкин Матвей" },
            { id: 20, num: 45, name: "Дмитриев Савелий" },
            { id: 21, num: 11, name: "Логвинов Арсений" },
            { id: 22, num: 2, name: "Смольников Илья" },
            { id: 23, num: 18, name: "Скоробогатов Владимир" },
            { id: 24, num: 90, name: "Колесников Артур" },
            { id: 25, num: 89, name: "Подшипников Артем" },
        ],
        bench: [
            { id: 26, num: 76, name: "Сувениров Николай" },
            { id: 27, num: 22, name: "Сурков Сергей" },
            { id: 28, num: 33, name: "Петров Дмитрий" },
        ]
    }
];

const MatchPage = () => {
  const { id } = useParams();
  const routes = [
    { path: `${MATCH_ROUTE.path}/${id}/${MATCH_ROUTE.children.EVENT}`, label: 'События' },
    { path: `${MATCH_ROUTE.path}/${id}/${MATCH_ROUTE.children.PROTOCOL}`, label: 'Протокол' }
];

  return (
    <div className={styles.matchPage}>
      <h1 className={styles.title}>Студентческая лига, группа А | 1 тур</h1>
      <div className={styles.groupInform}>
        <div className={styles.groupDate}>
          <Calendar className={styles.iconDate} />
          <span className={styles.date}>1 октября 2026</span>
          <span className={styles.time}>| 19:00</span>
        </div>
        <div className={styles.groupLocation}>
          <Location className={styles.iconLocation} />
          <span className={styles.location}>Манеж Уралмаш</span>
        </div>
      </div>
      <div className={styles.result}>
        <div className={styles.team}>
          <img 
              className={styles.logoTeam}
              src={UrFUIK}
              alt="Логотип клуба"
          />
          <span className={styles.nameTeam}>УрФУ</span>
        </div>
        <div className={styles.score}>
          <span className={styles.textScore}>2 : 1</span>
        </div>
        <div className={styles.team}>
          <img 
              className={styles.logoTeam}
              src={PolytechnicIK}
              alt="Логотип клуба"
          />
          <span className={styles.nameTeam}>Политех</span>
        </div>
      </div>
      <SegmentedControl className={styles.segmentedControl} routes={routes} />
      <Outlet context={{ teams: mockTeamsData, matchId: id }} /> 
    </div>
  )
}

export default MatchPage;
4