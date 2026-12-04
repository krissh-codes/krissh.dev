import { useEffect, useState } from 'react';
import { BiStats } from 'react-icons/bi';
import { FiGithub } from 'react-icons/fi';
import { SlideUp } from '@animations';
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

    return (
        <section id="statistics" className={classes.statistics} ref={ref}>
            <div className={`section__container ${classes.statistics__container}`}>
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

                <SlideUp triggerOnce>
                    <div className={classes.statistics__stage}>
                        <div className={`section__watermark ${classes.statistics__watermark}`} aria-hidden="true">
                            STATISTICS
                        </div>

                        <M3Shape variant="oval" className={`${classes.statistics__deco} ${classes.statistics__deco_left}`} />
                        <M3Shape variant="scallop" className={`${classes.statistics__deco} ${classes.statistics__deco_right}`} spin />

                        <div className={classes.statistics__graph}>
                            <Graph
                                data={stats.contributions[selectedStatsCalendar][getStatsCalendarCountKey(selectedStatsCalendar)]!.map((value, idx) =>
                                    statsMapper(value, idx, selectedStatsCalendar)
                                )}
                            />
                        </div>
                    </div>

                    <div className={classes.statistics__cards}>
                        <StatsCard data={stats.contributions.past_year.total} caption="contributions this year" />
                        <StatsCard data={stats.contributions.past_week.total} caption="contributions this week" />
                        <StatsCard data={stats.contributions.repositories} caption="contributed repositories" />
                        <StatsCard data={stats.followers.count} caption="followers" />
                        <StatsCard data={stats.following.count} caption="following" />
                    </div>
                </SlideUp>

                <div className={classes.statistics__cta}>
                    <Button link="/github" target="blank" tone="outline" specialIcon={<FiGithub />}>
                        GitHub Profile
                    </Button>
                </div>
            </div>
        </section>
    );
}
