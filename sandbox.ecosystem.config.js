module.exports = {
	apps: [{
		name: "nuxt-sandbox",
		exec_mode: "cluster",
		instances: "1",
		max_memory_restart: '1000M',
		watch: false,
		script: "./.output/server/index.mjs",
		args: "--port=3003",
		node_args: "--expose-gc",
		port: 3003,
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