module.exports = {
	apps: [{
		name: "nuxt-stage",
		exec_mode: "cluster",
		instances: "3",
		max_memory_restart: '2000M',
		watch: false,
		script: "./.output/server/index.mjs",
		args: "--port=3002",
		node_args: "--expose-gc",
		port: 3002,
		env: {
			NODE_ENV: "production",
		},
		env_test: {
		  	NODE_ENV: "test",
		},
		env_staging: {
		  	NODE_ENV: "staging",
		},
		env_development: {
			NODE_ENV: "development",
		}
	}],
};