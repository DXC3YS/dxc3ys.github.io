import Spinner from '../components/Spinner.js';

export default {
    components: { Spinner },
    template: `
        <main v-if="loading">
            <Spinner></Spinner>
        </main>
        <main v-else class="page-upcoming">
            <div style="grid-column: 2; padding-block: 2rem; display: flex; flex-direction: column; gap: 1.5rem;">
                <div>
                    <h1 class="type-headline-md">Upcoming Extremes</h1>
                    <p class="type-body" style="opacity: 0.75; margin-top: 0.35rem;">
                        Levels currently being verified or beaten by DVM members.
                    </p>
                </div>

                <p v-if="upcoming.length === 0" class="type-body" style="opacity: 0.7;">
                    No upcoming extremes listed yet.
                </p>

                <div v-else style="display: flex; flex-direction: column; gap: 1rem;">
                    <div
                        v-for="(level, i) in upcoming"
                        :key="i"
                        style="padding: 1.25rem; border-radius: 0.5rem; background-color: var(--color-background-hover); display: flex; justify-content: space-between; align-items: center; gap: 1.25rem;"
                    >
                        <div style="display: flex; align-items: center; gap: 1.25rem;">
                            <img
                                v-if="getThumb(level.showcase)"
                                :src="getThumb(level.showcase)"
                                :alt="level.name"
                                style="width: 140px; height: 79px; object-fit: cover; border-radius: 0.35rem; flex-shrink: 0;"
                            />
                            <div>
                                <h3 class="type-title-md" style="margin: 0;">
                                    {{ level.name }}
                                    <span v-if="level.estimatedRank" style="opacity: 0.65; font-size: 0.85em; font-weight: 500;">
                                        (Est. {{ level.estimatedRank }})
                                    </span>
                                </h3>
                                <p class="type-body" style="margin: 0.35rem 0 0; opacity: 0.85;">
                                    By <strong>{{ level.author }}</strong> &bull; Player: <strong>{{ level.verifier }}</strong> &bull; Best: <strong>{{ level.progress }}</strong>
                                </p>
                            </div>
                        </div>
                        <a
                            v-if="level.showcase"
                            :href="level.showcase"
                            target="_blank"
                            class="btn type-label-lg"
                            style="flex-shrink: 0;"
                        >
                            Watch Progress
                        </a>
                    </div>
                </div>
            </div>
        </main>
    `,
    data() {
        return {
            loading: true,
            upcoming: [],
        };
    },
    methods: {
        getThumb(url) {
            if (!url) return null;
            const id = url.includes('v=')
                ? url.split('v=').pop().slice(0, 11)
                : url.split('/').pop().slice(0, 11);
            const host = 'i.' + 'ytimg' + '.com';
            return 'https://' + host + '/vi/' + id + '/mqdefault.jpg';
        },
    },
    async mounted() {
        const res = await fetch('/data/_upcoming.json?t=' + Date.now());
        this.upcoming = await res.json();
        this.loading = false;
    },
};
