module.exports = {
	apps: [{
		name: "nuxt-spb",
		exec_mode: "cluster",
		instances: "3",
		max_memory_restart: '3000M',
		watch: false,
		script: "./.output/server/index.mjs",
		args: "--port=3001",
		node_args: "--expose-gc",
		port: 3001,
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