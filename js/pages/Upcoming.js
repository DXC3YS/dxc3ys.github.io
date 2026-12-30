import Spinner from '../components/Spinner.js';

export default {
    components: { Spinner },
    template: `
        <main v-if="loading">
            <Spinner></Spinner>
        </main>
        <main v-else class="page-upcoming" style="padding: 2rem; max-width: 960px; margin: 0 auto; overflow-y: auto;">
            <div style="margin-bottom: 1.5rem;">
                <h1 class="type-headline-md">Upcoming Demons</h1>
                <p class="type-body" style="opacity: 0.75; margin-top: 0.25rem;">
                    Levels currently being verified or beaten by DVM members.
                </p>
            </div>
            <div style="display: flex; flex-direction: column; gap: 1rem;">
                <div
                    v-for="(level, i) in upcoming"
                    :key="i"
                    style="padding: 1.25rem 1.5rem; border-radius: 0.5rem; background: var(--color-background-hover); display: flex; justify-content: space-between; align-items: center; gap: 1rem;"
                >
                    <div>
                        <h3 class="type-title-md" style="margin: 0;">
                            {{ level.name }}
                            <span v-if="level.estimatedRank" class="type-label-md" style="opacity: 0.65;">
                                (Est. {{ level.estimatedRank }})
                            </span>
                        </h3>
                        <p class="type-body" style="margin: 0.35rem 0 0; opacity: 0.85;">
                            By <strong>{{ level.author }}</strong> &bull; Player: <strong>{{ level.verifier }}</strong> ({{ level.progress }})
                        </p>
                    </div>
                    <a
                        v-if="level.showcase"
                        :href="level.showcase"
                        target="_blank"
                        class="btn type-label-lg"
                    >
                        Watch Progress
                    </a>
                </div>
            </div>
        </main>
    `,
    data: () => ({
        loading: true,
        upcoming: [],
    }),
    async mounted() {
        const res = await fetch('/data/_upcoming.json');
        this.upcoming = await res.json();
        this.loading = false;
    },
};
