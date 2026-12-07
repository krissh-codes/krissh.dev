import { useEffect, useState } from 'react';
import { BiStats } from 'react-icons/bi';
import { FiGithub } from 'react-icons/fi';
import { Reveal, SlideUp, useReveal } from '@animations';
import type { IGitHubStats } from '@common-types/IGitHubStats';
import { Button, ButtonGroup, type ButtonItem, M3Shape } from '@components';
import { useVisibilityObserver } from '@hooks';
import { Graph, StatsCard } from './components';
import classes from './statistics.module.scss';
import { getDescriptor, getStatsCalendarCountKey, StatsCalendar, type TStatsCalendar } from './utils';

async function fetchGitHubStats() {
    const response = await fetch('/api/github-stats');
    if (!response.ok) throw new Error('Failed to fetch GitHub stats');
    const json = await response.json();
    if (!json?.details) throw new Error('Invalid GitHub stats payload');
    return json.details;
}

const buttonItems: ButtonItem[] = [
    { id: 'past_year', label: 'Year' },
    { id: 'past_month', label: 'Month' },
    { id: 'past_week', label: 'Week' }
];

const EMPTY_STATS: IGitHubStats = {
    followers: { count: 0 },
    following: { count: 0 },
    contributions: {
        repositories: 0,
        past_year: {
            total: 0,
            monthly: new Array(12).fill(0),
            weekly: new Array(53).fill(0)
        },
        past_month: { total: 0, weekly: new Array(4).fill(0), daily: new Array(31).fill(0) },
        past_week: { total: 0, daily: new Array(7).fill(0) }
    }
};

export function Statistics() {
    const [stats, setStats] = useState<IGitHubStats>(EMPTY_STATS);
    const [prefetchedStats, setPrefetchedStats] = useState<IGitHubStats | null>(null);
    const [hasHydratedStats, setHasHydratedStats] = useState(false);
    const [selectedStatsCalendar, setSelectedStatsCalendar] = useState<TStatsCalendar>(StatsCalendar[0]);
    const [ref, isVisible] = useVisibilityObserver();
    const [cardsRef, isCardsRevealed] = useReveal<HTMLDivElement>({ threshold: 0.08 });

    const statsMapper = (value: number, idx: number, cal: TStatsCalendar) => ({
        contributions: value,
        name: `${getDescriptor(cal)} ${idx + 1}`
    });

    useEffect(() => {
        let isSubscribed = true;

        fetchGitHubStats()
            .then(nextStats => {
                if (!isSubscribed || !nextStats) return;
                setPrefetchedStats(nextStats);
            })
            .catch(() => {
                if (isSubscribed) setPrefetchedStats(EMPTY_STATS);
            });

        return () => {
            isSubscribed = false;
        };
    }, []);

    useEffect(() => {
        const isDirectStatisticsLoad = typeof window !== 'undefined' && window.location.hash === '#statistics';
        if ((!isVisible && !isDirectStatisticsLoad) || hasHydratedStats || !prefetchedStats) return;

        setStats(prefetchedStats);
        setHasHydratedStats(true);
    }, [hasHydratedStats, isVisible, prefetchedStats]);

    const changeSelectedStatsCalendar = (selectedButtonItem: ButtonItem) => {
        setSelectedStatsCalendar(selectedButtonItem.id as TStatsCalendar);
    };

    const statCards = [
        { data: stats.contributions.past_year.total, caption: 'contributions this year' },
        { data: stats.contributions.past_week.total, caption: 'contributions this week' },
        { data: stats.contributions.repositories, caption: 'contributed repositories' },
        { data: stats.followers.count, caption: 'followers' },
        { data: stats.following.count, caption: 'following' }
    ];

    return (
        <section id="statistics" className={classes.statistics} ref={ref}>
            <M3Shape variant="oval" className={`${classes.statistics__deco} ${classes.statistics__deco_left}`} reveal delay={100} />
            <M3Shape
                variant="scallop"
                className={`${classes.statistics__deco} ${classes.statistics__deco_right}`}
                spin
                reveal
                delay={180}
                easterEgg="Contribution squares go brrr (in purple, obviously)."
            />

            <div className={`section__container ${classes.statistics__container}`}>
                <SlideUp distance="2rem">
                    <header className="section__header-centered">
                        <p className="section__eyebrow">
                            <BiStats aria-hidden="true" />
                            <span>My GitHub Profile</span>
                        </p>
                        <h2>Statistics</h2>

                        <div className={classes.statistics__controls}>
                            <ButtonGroup buttonItems={buttonItems} onSelectedOptionChanged={changeSelectedStatsCalendar} />
                        </div>
                    </header>
                </SlideUp>

                <div className={classes.statistics__stage}>
                    <Reveal variant="fade" duration={700} className={`section__watermark ${classes.statistics__watermark}`} aria-hidden="true">
                        STATISTICS
                    </Reveal>

                    <SlideUp distance="2rem" delay={100} className={classes.statistics__graph}>
                        <Graph
                            data={stats.contributions[selectedStatsCalendar][getStatsCalendarCountKey(selectedStatsCalendar)]!.map((value, idx) =>
                                statsMapper(value, idx, selectedStatsCalendar)
                            )}
                        />
                    </SlideUp>
                </div>

                <div ref={cardsRef} className={classes.statistics__cards}>
                    {statCards.map((card, index) => (
                        <Reveal key={card.caption} variant="scale" scaleFrom={0.9} distance="1.6rem" duration={520} delay={index * 60} revealed={isCardsRevealed}>
                            <StatsCard data={card.data} caption={card.caption} />
                        </Reveal>
                    ))}
                </div>

                <SlideUp distance="1.6rem" delay={140} className={classes.statistics__cta}>
                    <Button link="/github" target="blank" tone="outline" specialIcon={<FiGithub />}>
                        GitHub Profile
                    </Button>
                </SlideUp>
            </div>
        </section>
    );
}
